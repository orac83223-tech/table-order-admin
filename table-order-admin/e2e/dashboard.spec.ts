import { test, expect } from '@playwright/test';

test.describe('대시보드', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('login-store-code').locator('input').fill('STORE001');
    await page.getByTestId('login-username').locator('input').fill('admin');
    await page.getByTestId('login-password').locator('input').fill('admin');
    await page.getByTestId('login-submit-button').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
  });

  test('테이블 카드가 표시된다', async ({ page }) => {
    await expect(page.getByTestId('table-grid')).toBeVisible();
    await expect(page.getByTestId('table-card-1')).toBeVisible();
  });

  test('테이블 카드 클릭 시 주문 상세 모달이 열린다', async ({ page }) => {
    await page.getByTestId('table-card-1').click();
    await expect(page.getByTestId('order-detail-modal')).toBeVisible();
  });

  test('테이블 필터링이 동작한다', async ({ page }) => {
    await page.getByTestId('table-filter-input').locator('input').fill('1');
    await expect(page.getByTestId('table-card-1')).toBeVisible();
  });
});
