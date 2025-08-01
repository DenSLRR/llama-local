import { Injectable, OnModuleInit } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { PageSpeedResponse } from './google-api-types';
import { extractPageSpeedMetrics } from './utils/get-google-metrics';
import Groq from 'groq-sdk';
import { PROMPTS } from './utils/prompts';

@Injectable()
export class AppService implements OnModuleInit {
  private readonly googleKey: string;
  private readonly client: Groq;

  constructor(
    private readonly http: HttpService,
    private configService: ConfigService,
  ) {
    this.googleKey = configService.get<string>('GOOGLE_KEY');
    this.client = new Groq({ apiKey: configService.get<string>('AI_KEY') });
  }

  async getHTMLCode(url: string) {
    console.log(url);
    const response = await firstValueFrom(
      this.http.get(url, { responseType: 'text' }),
    );
    return response.data;
  }

  async sendMessage(text: string) {
    const url = 'http://localhost:11434/api/chat';

    const req = {
      model: 'llama3',
      temperature: 0.2,
      messages: [
        {
          role: 'system',
          content: 'Ты эксперт по SEO. Всегда отвечай ТОЛЬКО на русском языке.',
        },
        {
          role: 'user',
          content: text,
        },
      ],
      stream: false,
    };

    const response = await firstValueFrom(
      this.http.post(url, req, {
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    return response.data;
  }

  async checkSpeed(url: string) {
    const apiUrl =
      'https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed';

    const response = await firstValueFrom(
      this.http.get<PageSpeedResponse>(apiUrl, {
        params: {
          url,
          key: this.googleKey,
          strategy: 'desktop',
        },
      }),
    );

    const data = extractPageSpeedMetrics(response.data);
    console.log(data);
    return data;
  }

  async checkMeta(url: string) {
    const response = await this.client.chat.completions.create({
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      messages: [
        {
          role: 'system',
          content: PROMPTS.SEO_CHECK,
        },
        { role: 'user', content: url },
      ],
    });

    const content = response.choices[0].message.content;

    try {
      const data = JSON.parse(content ?? '{}');
      console.log(data);
      return data;
    } catch (err) {
      throw new Error('Невалидный JSON от модели: ' + content);
    }
  }

  async checkOptimization(url: string) {
    const response = await this.client.chat.completions.create({
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      messages: [
        {
          role: 'system',
          content: PROMPTS.OPTIMIZATION,
        },
        { role: 'user', content: url },
      ],
    });

    const content = response.choices[0].message.content
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .replace(/^[^{\[]*/, '')
      .replace(/[^}\]]*$/, '')
      .trim();

    try {
      const data = JSON.parse(content ?? '{}');
      console.log(data);
      return data;
    } catch (err) {
      throw new Error('Not JSON' + content);
    }
  }

  async onModuleInit() {
    await this.checkSpeed('https://prime-pc.md/');
    await this.checkMeta('https://prime-pc.md/');
    await this.checkOptimization('https://prime-pc.md/');
  }
}
