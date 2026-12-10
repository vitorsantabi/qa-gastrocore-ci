import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - smoke tests públicos', () => {
  test('disponibiliza a página inicial', async ({ page }) => {
    const response = await page.goto('/');
    expect(response, 'A navegação deve retornar uma resposta HTTP').not.toBeNull();
    expect(response!.status()).toBe(200);
  });

  test('identifica o produto no título da página', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/GastroCore/i);
  });

  test('renderiza conteúdo na página inicial', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('body')).not.toBeEmpty();
  });
});
