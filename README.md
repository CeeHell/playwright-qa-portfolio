# Playwright QA Portfolio

A Playwright test suite built to demonstrate practical QA automation, written by a manual QA
specialist moving into automation. Every test runs against a live public site on three browsers.

**66 tests · Chromium, Firefox, WebKit · TypeScript · Page Object Model · CI on every push**

---

## What it covers

### End-to-end purchase flow

Log in, add an item, complete checkout, and assert the order actually completed — with an
assertion at each meaningful step rather than only at the end.

### Negative testing

A locked-out account is refused with a clear message. Checking that an application correctly
*refuses* something is the half most suites skip.

### Data-driven form validation

Six validation cases across the login and checkout forms, written as two tests plus two lists of
data. Adding a seventh case is one line, not a new test.

### Localization testing ⭐

This is the part I care most about, because it is what I did professionally for nearly four years
across twelve or more languages.

Three checks, run across English, French, German and Japanese:

**1. The page declares the right language.** The `lang` attribute drives screen readers,
hyphenation and font selection. A page translated into French that still declares `lang="en"` is a
real accessibility defect, and no visual inspection catches it.

**2. Localized titles render in the correct script.** Including Japanese, because non-Latin scripts
are where naive assertions fall over.

**3. Text is not visually clipped.** This is the one that matters. Text can be perfectly correct in
the DOM and still be cut off on screen because German ran 40% longer than English. A text assertion
passes; the user sees `Bundesrepublik Deutschla...`. The helper compares `scrollWidth` against
`clientWidth` to detect content wider than its container:

```typescript
async function isVisuallyTruncated(locator: Locator): Promise<boolean> {
  return await locator.evaluate((el) => el.scrollWidth > el.clientWidth + 1);
}
```

Text overflow and truncation is the single most common localization defect. Automating the check
is the difference between catching it and hoping someone notices.

---

## Running it

```bash
npm install
npx playwright install
npx playwright test
npx playwright show-report
```

Run with traces for debugging:

```bash
npx playwright test --trace on
```

---

## Structure

```
pages/          Page Objects — all selectors live here, never in the specs
  LoginPage.ts
  InventoryPage.ts
  CheckoutPage.ts
  WikipediaPage.ts
tests/
  login.spec.ts         end-to-end purchase + negative login
  validation.spec.ts    data-driven form validation
  localization.spec.ts  language, script and truncation checks
.github/workflows/      runs the full suite on every push
```

Selectors are isolated in Page Objects so a markup change is a one-line fix in one file rather
than an edit across every spec. The specs read as plain English.

---

## What this is, and what it isn't

This is a portfolio project. It is **not** production automation experience.

What it does show: I can design test cases, structure a maintainable suite, write meaningful
assertions, test negative paths, drive data-driven cases, run cross-browser, and wire up CI.

What I bring alongside it is nearly four years of hands-on manual QA — building a testing function
from nothing, weekly release validation from staging to production, and localization testing across
twelve or more languages, which is where the ideas in the localization suite came from.

---

**Charles Edward Hall** — QA Analyst, Montréal · bilingual English/French