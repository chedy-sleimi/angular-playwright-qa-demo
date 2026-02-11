import { test, expect } from '@playwright/test';

test('Test de succès du formulaire Neolians', async ({ page }) => {
  // 1. Ouvrir l'application Angular
  // (Assure-toi que ton "ng serve" tourne toujours !)
  await page.goto('http://localhost:4200/');

  // 2. Remplir le champ Nom
  await page.getByTestId('username-input').fill('Chedy Sleimi');

  // 3. Remplir le champ Email
  await page.getByTestId('email-input').fill('chedy@kpmg.tn');

  // 4. Cliquer sur le bouton Valider
  await page.getByTestId('submit-button').click();

  // 5. Assertion : On vérifie que le message de succès est apparu
  const successMsg = page.getByTestId('success-message');
  await expect(successMsg).toBeVisible();
  await expect(successMsg).toHaveText('✅ Inscription enregistrée avec succès !');
});
test('devrait bloquer la validation si les champs sont vides', async ({ page }) => {
  // 1. Aller sur l'appli
  await page.goto('http://localhost:4200/');

  // 2. Cliquer sur Valider sans rien remplir
  await page.getByTestId('submit-button').click();

  // 3. VÉRIFICATION (Assertion Négative)
  // On vérifie que le message de succès n'est PAS visible
  const successMessage = page.getByTestId('success-message');
  await expect(successMessage).not.toBeVisible();
});
test('devrait bloquer la validation si l\'email n\'a pas de @', async ({ page }) => {
  await page.goto('http://localhost:4200/');

  // 1. Remplir un nom correct
  await page.getByTestId('username-input').fill('Chedy');

  // 2. Remplir un email SANS @
  await page.getByTestId('email-input').fill('chedy-test.com');

  // 3. Cliquer sur Valider
  await page.getByTestId('submit-button').click();

  // 4. VÉRIFICATION
  // Le formulaire ne doit pas s'envoyer, donc le message ne doit pas être là
  const successMessage = page.getByTestId('success-message');
  await expect(successMessage).not.toBeVisible();
});