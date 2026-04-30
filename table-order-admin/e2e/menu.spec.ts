import { test, expect } from '@playwright/test';

test.describe('메뉴 관리', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('login-store-code').locator('input').fill('STORE001');
    await page.getByTestId('login-username').locator('input').fill('admin');
    await page.getByTestId('login-password').locator('input').fill('admin');
    await page.getByTestId('login-submit-button').click();
    await page.getByTestId('sidebar-menus').click();
    await expect(page.getByTestId('menu-manage-page')).toBeVisible();
  });

  test('카테고리와 메뉴 목록이 표시된다', async ({ page }) => {
    await expect(page.getByTestId('category-panel')).toBeVisible();
    await expect(page.getByTestId('menu-list')).toBeVisible();
  });

  test('메뉴 추가 다이얼로그가 열린다', async ({ page }) => {
    await page.getByTestId('menu-add-button').click();
    await expect(page.getByTestId('menu-form-dialog')).toBeVisible();
  });
});
