import { test, expect, Locator } from '@playwright/test';
import { WikipediaPage } from '../pages/WikipediaPage';

/**
 * Detects text that is visually clipped by its container.
 * scrollWidth is the full width the content wants; clientWidth is what is shown.
 * When content is wider than its box, the text is being cut off on screen even
 * though it is present in the DOM — so a text assertion would pass while a real
 * user sees "Bundesrepublik Deutschla...". This is the single most common
 * localization defect and the reason text assertions alone are not enough.
 */
async function isVisuallyTruncated(locator: Locator): Promise<boolean> {
  return await locator.evaluate((el) => el.scrollWidth > el.clientWidth + 1);
}

const locales = [
  { locale: 'en', slug: 'Canada', title: 'Canada' },
  { locale: 'fr', slug: 'Canada', title: 'Canada' },
  { locale: 'de', slug: 'Kanada', title: 'Kanada' },
  { locale: 'ja', slug: 'カナダ', title: 'カナダ' },
];

test.describe('Localization', () => {
  for (const l of locales) {
    test(`[${l.locale}] declares the correct language to the browser`, async ({ page }) => {
      const wiki = new WikipediaPage(page);
      await wiki.gotoArticle(l.locale, l.slug);

      // The lang attribute drives screen readers, hyphenation and font selection.
      // A page translated into French but still declaring lang="en" is a real
      // accessibility defect that no visual check would catch.
      expect(await wiki.declaredLanguage()).toBe(l.locale);
    });

    test(`[${l.locale}] renders the localized title in the correct script`, async ({ page }) => {
      const wiki = new WikipediaPage(page);
      await wiki.gotoArticle(l.locale, l.slug);

      await expect(wiki.heading).toHaveText(l.title);
    });

    test(`[${l.locale}] does not clip the title`, async ({ page }) => {
      const wiki = new WikipediaPage(page);
      await wiki.gotoArticle(l.locale, l.slug);

      await expect(wiki.heading).toBeVisible();
      expect(await isVisuallyTruncated(wiki.heading)).toBe(false);
    });
  }
});