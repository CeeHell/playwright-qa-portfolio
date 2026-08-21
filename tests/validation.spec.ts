import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Login form validation', () => {
  const cases = [
    { name: 'no username and no password', user: '', pass: '', error: 'Username is required' },
    { name: 'a username but no password', user: 'standard_user', pass: '', error: 'Password is required' },
    { name: 'a wrong password', user: 'standard_user', pass: 'not_the_password', error: 'do not match' },
  ];

  for (const c of cases) {
    test(`rejects ${c.name}`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();
      await login.login(c.user, c.pass);
      await expect(login.errorMessage).toContainText(c.error);
    });
  }
});

test.describe('Checkout form validation', () => {
  const cases = [
    { name: 'first name is missing', first: '', last: 'Hall', postal: 'H3S1H3', error: 'First Name is required' },
    { name: 'last name is missing', first: 'Charles', last: '', postal: 'H3S1H3', error: 'Last Name is required' },
    { name: 'postal code is missing', first: 'Charles', last: 'Hall', postal: '', error: 'Postal Code is required' },
  ];

  for (const c of cases) {
    test(`blocks checkout when ${c.name}`, async ({ page }) => {
      const login = new LoginPage(page);
      const inventory = new InventoryPage(page);
      const checkout = new CheckoutPage(page);

      await login.goto();
      await login.login('standard_user', 'secret_sauce');
      await inventory.addToCart('sauce-labs-backpack');
      await inventory.openCart();
      await checkout.startCheckout();
      await checkout.submitDetails(c.first, c.last, c.postal);

      await expect(checkout.errorMessage).toContainText(c.error);
    });
  }
});