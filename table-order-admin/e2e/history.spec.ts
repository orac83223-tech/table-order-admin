import { test, expect } from '@playwright/test';

test.describe('과거 주문 내역', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('login-store-code').locator('input').fill('STORE001');
    await page.getByTestId('login-username').locator('input').fill('admin');
    await page.getByTestId('login-password').locator('input').fill('admin');
    await page.getByTestId('login-submit-button').click();
    await page.getByTestId('sidebar-history').click();
    await expect(page.getByTestId('order-history-page')).toBeVisible();
  });

  test('필터와 조회 버튼이 표시된다', async ({ page }) => {
    await expect(page.getByTestId('history-filter')).toBeVisible();
    await expect(page.getByTestId('history-search-button')).toBeVisible();
  });

  test('조회 버튼 클릭 시 결과가 표시된다', async ({ page }) => {
    await page.getByTestId('history-search-button').click();
    // Mock 데이터가 있으므로 테이블 또는 카드가 표시됨
    const table = page.getByTestId('history-table');
    const cards = page.getByTestId('history-cards');
    const empty = page.getByTestId('history-empty');
    await expect(table.or(cards).or(empty)).toBeVisible();
  });
});
