import { Page, Locator } from '@playwright/test';

export class WikipediaPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('#firstHeading');
  }

  async gotoArticle(locale: string, slug: string) {
    await this.page.goto(`https://${locale}.wikipedia.org/wiki/${slug}`);
  }

  async declaredLanguage(): Promise<string | null> {
    return await this.page.locator('html').getAttribute('lang');
  }
}