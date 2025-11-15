// @ts-nocheck
import { test, expect } from '@playwright/test';

const baseUrl = 'https://buggy.justtestit.org/';
const username = 'mamfer@gmail.com';
const password = 'Test@up9';

test('Actualizar perfil exitosamente', async ({ page }) => {
  await page.goto(baseUrl);

  // LOGIN
  await page.click('text=Login');
  await page.fill('input[name="login"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');

  // PERFIL
  await page.click('a[href="/profile"]');

  await page.fill('#firstName', 'Mamfer');
  await page.fill('#lastName', 'Zamora');
  await page.fill('#address', 'Zona 10 Guatemala');
  await page.fill('#phone', '44552200');

  // hobby es un <select>, usamos selectOption
  await page.selectOption('#hobby', { index: 1 }); // cualquier opción distinta a la actual

  // OJO: PARA NO ROMPER LOS DEMÁS TESTS NO CAMBIAMOS LA CONTRASEÑA AQUÍ

  await page.click('button[type="submit"]');

  const result = page.locator('.result').first();
  await expect(result).toContainText('The profile has been saved');
});
