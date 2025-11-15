// @ts-nocheck
import { test, expect } from '@playwright/test';

const baseUrl = 'https://buggy.justtestit.org/';
const username = 'mamfer@gmail.com';
const password = 'Test@up9';

test('Validar campo obligatorio nombre', async ({ page }) => {
  await page.goto(baseUrl);

  // LOGIN
  await page.click('text=Login');
  await page.fill('input[name="login"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');

  // PERFIL
  await page.click('a[href="/profile"]');

  // Dejamos First Name vacío
  await page.fill('#firstName', '');

  // Obtenemos el botón Save
  const saveButton = page.locator('button[type="submit"]');

  //  Validamos que el botón esté deshabilitado cuando falta el nombre
  await expect(saveButton).toBeDisabled();

  //  Y que seguimos en la página de perfil
  await expect(page).toHaveURL(/.*profile.*/);
});
