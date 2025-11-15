// @ts-nocheck
import { test, expect } from '@playwright/test';

const baseUrl = 'https://buggy.justtestit.org/';
const username = 'mamfer@gmail.com';
const password = 'Test@up9';

test('Validar contraseña corta', async ({ page }) => {
  await page.goto(baseUrl);

  // LOGIN
  await page.click('text=Login');
  await page.fill('input[name="login"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');

  // PERFIL
  await page.click('a[href="/profile"]');

  // Contraseña demasiado corta
  await page.fill('#currentPassword', password);
  await page.fill('#newPassword', 'Abc12!');
  await page.fill('#newPasswordConfirmation', 'Abc12!');

  await page.click('button[type="submit"]');

  const result = page.locator('.result').first();

  // Solo validamos que se muestre un error de contraseña (Exception)
  await expect(result).toBeVisible();
  await expect(result).toContainText('Exception');
});
