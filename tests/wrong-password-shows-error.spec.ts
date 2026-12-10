import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

test('test', async ({ page }) => {
  // await page.goto('https://www.saucedemo.com/');
  // await page.locator('[data-test="username"]').click();
  // await page.locator('[data-test="username"]').fill('standard_user');
  // await page.locator('[data-test="password"]').click();
  // await page.locator('[data-test="password"]').fill('secret sauce');
  // await page.locator('[data-test="login-button"]').click();
  // await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');
  await expect(loginPage.error).toContainText('do not match');
});