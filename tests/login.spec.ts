import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('valid login', async ({ page }) => {
  // await page.goto('https://www.saucedemo.com');
  // await page.getByPlaceholder('Username').fill('standard_user');
  // await page.getByPlaceholder('Password').fill('secret_sauce');
  // await page.getByRole('button', { name: 'Login' }).click();
  // await expect(page).toHaveURL(/inventory\.html/);
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
});

