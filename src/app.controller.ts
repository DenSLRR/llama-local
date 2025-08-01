import { Body, Controller, Get, Post, Query, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly http: HttpService,
  ) {}

  //   @Get('fetch')
  //   async getHTMLCode(@Query() url: { url: string }) {
  //     const html = await this.appService.getHTMLCode(url.url)
  //
  //     const prompt = `
  // Ты — эксперт по SEO и веб-оптимизации.
  // Отвечай ТОЛЬКО на русском языке, структурированно, с пунктами и рекомендациями.
  // Проанализируй HTML-код страницы ниже и оцени её по SEO, оптимизации и удобству. Дай конкретные рекомендации.
  // Если твой ответ не на русском — перепиши его на русском.
  // Вот HTML страницы:
  // """
  // ${html}
  // """
  // `
  //
  //
  //
  //     return await this.appService.sendMessage(prompt);
  //
  //   }
  //
  //
  //   @Post('/chat')
  //   async sendMessage(@Body() body: any) {
  //       return await this.appService.sendMessage(body.text)
  //   }
}
