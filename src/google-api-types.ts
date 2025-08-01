export interface PageSpeedResponse {
  captchaResult: string;
  kind: string;
  id: string;
  loadingExperience: { initial_url: string };
  lighthouseResult: {
    requestedUrl: string;
    finalUrl: string;
    mainDocumentUrl: string;
    finalDisplayedUrl: string;
    lighthouseVersion: string;
    userAgent: string;
    fetchTime: string;
    environment: {
      networkUserAgent: string;
      hostUserAgent: string;
      benchmarkIndex: number;
    };
    runWarnings: string[];
    configSettings: {
      emulatedFormFactor: string;
      formFactor: string;
      locale: string;
      onlyCategories: string[];
      channel: string;
    };
    audits: Record<string, AuditResult>;
    categories: {
      performance: CategoryResult;
      accessibility?: CategoryResult;
      ['best-practices']?: CategoryResult;
      seo?: CategoryResult;
    };
    categoryGroups: Record<string, CategoryGroup>;
    timing: { total: number };
    i18n: { rendererFormattedStrings: Record<string, string> };
    stackPacks: Array<{
      id: string;
      title: string;
      iconDataURL: string;
      descriptions: Record<string, string>;
    }>;
    entities: Array<Record<string, any>>;
    fullPageScreenshot: {
      nodes: Record<string, any>;
      screenshot: Record<string, any>;
    };
  };
  analysisUTCTimestamp: string;
}

export interface AuditResult {
  id: string;
  title: string;
  description?: string;
  score?: number | null;
  displayValue?: string;
  numericValue?: number;
  details?: any;
}

export interface CategoryResult {
  id: string;
  title: string;
  score: number;
  auditRefs: Array<{ id: string; weight: number; group?: string }>;
}

export interface CategoryGroup {
  title: string;
  description?: string;
}
