import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('a customer can log in, add an item, and complete checkout', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  await expect(inventory.product('Sauce Labs Backpack')).toBeVisible();
  await inventory.addToCart('sauce-labs-backpack');
  await inventory.openCart();

  await checkout.fillDetails('Charles', 'Hall', 'H3S1H3');
  await checkout.finish();

  await expect(checkout.confirmation).toBeVisible();
});

test('a locked out user is refused with a clear message', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login('locked_out_user', 'secret_sauce');

  await expect(login.errorMessage).toContainText('locked out');
});