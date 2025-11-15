// @ts-nocheck
import { test, expect } from '@playwright/test';

const baseUrl = 'https://buggy.justtestit.org/';
const username = 'mamfer@gmail.com';
const password = 'Test@up9';

test('Actualizar solo teléfono y hobby', async ({ page }) => {
  await page.goto(baseUrl);

  // LOGIN
  await page.click('text=Login');
  await page.fill('input[name="login"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');

  // PERFIL
  await page.click('a[href="/profile"]');

  // Actualizar teléfono y hobby
  await page.fill('#phone', '55667788');
  await page.selectOption('#hobby', { index: 2 }); // otra opción cualquiera

  await page.click('button[type="submit"]');

  const result = page.locator('.result').first();
  await expect(result).toContainText('The profile has been saved');
});
