// @ts-nocheck
import { test, expect } from '@playwright/test';

const baseUrl = 'https://buggy.justtestit.org/';
const username = 'mamfer@gmail.com';
const password = 'Test@up9';

test('Validar contraseña sin requisitos de complejidad', async ({ page }) => {
  await page.goto(baseUrl);

  // LOGIN
  await page.click('text=Login');
  await page.fill('input[name="login"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');

  // PERFIL
  await page.click('a[href="/profile"]');

  // Contraseña de 10 letras minúsculas sin número ni carácter especial
  await page.fill('#currentPassword', password);
  await page.fill('#newPassword', 'abcdefghij');
  await page.fill('#newPasswordConfirmation', 'abcdefghij');

  await page.click('button[type="submit"]');

  const result = page.locator('.result').first();

  // Solo validamos que el sistema muestre algún error de contraseña
  await expect(result).toBeVisible();
  await expect(result).toContainText('Exception'); // Puede ser InvalidPasswordException o LimitExceededException
});
