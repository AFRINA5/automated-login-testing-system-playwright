const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');

test.describe('Automated Login Testing System', () => {

  test('TC-01: Valid login test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin@test.com', '123456');

    await expect(page.locator(loginPage.messageText)).toHaveText('Login successful');
  });

  test('TC-02: Invalid password test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin@test.com', 'wrongpass');

    await expect(page.locator(loginPage.messageText)).toHaveText('Invalid email or password');
  });

  test('TC-03: Empty email test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', '123456');

    await expect(page.locator(loginPage.messageText)).toHaveText('Email is required');
  });

  test('TC-04: Empty password test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin@test.com', '');

    await expect(page.locator(loginPage.messageText)).toHaveText('Password is required');
  });

  test('TC-05: Empty fields test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', '');

    await expect(page.locator(loginPage.messageText)).toHaveText('Email and password are required');
  });

});