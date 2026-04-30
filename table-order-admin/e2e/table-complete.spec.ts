import { test, expect } from '@playwright/test';

test.describe('테이블 이용 완료', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('login-store-code').locator('input').fill('STORE001');
    await page.getByTestId('login-username').locator('input').fill('admin');
    await page.getByTestId('login-password').locator('input').fill('admin');
    await page.getByTestId('login-submit-button').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
  });

  test('이용 완료 버튼 클릭 시 확인 다이얼로그가 표시된다', async ({ page }) => {
    await page.getByTestId('table-complete-button-1').click();
    await expect(page.getByTestId('confirm-dialog')).toBeVisible();
  });
});
