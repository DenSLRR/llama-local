import { PageSpeedResponse } from '../google-api-types';

export function extractPageSpeedMetrics(data: PageSpeedResponse) {
  const categories = data.lighthouseResult.categories;
  const audits = data.lighthouseResult.audits;

  return {
    loadSpeed: audits['speed-index']?.numericValue
      ? (audits['speed-index'].numericValue / 1000).toFixed(2) + 's'
      : null,
    firstContentfulPaint: audits['first-contentful-paint']?.numericValue
      ? (audits['first-contentful-paint'].numericValue / 1000).toFixed(2) + 's'
      : null,
    performance: categories.performance?.score
      ? categories.performance.score * 100
      : null,
  };
}
