import { test, expect } from '@playwright/test';

test.describe('관리자 로그인', () => {
  test('로그인 성공 후 대시보드 진입', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByTestId('login-title')).toBeVisible();

    await page.getByTestId('login-store-code').locator('input').fill('STORE001');
    await page.getByTestId('login-username').locator('input').fill('admin');
    await page.getByTestId('login-password').locator('input').fill('admin');
    await page.getByTestId('login-submit-button').click();

    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
  });

  test('잘못된 인증 정보로 로그인 실패', async ({ page }) => {
    await page.goto('/login');

    await page.getByTestId('login-store-code').locator('input').fill('STORE001');
    await page.getByTestId('login-username').locator('input').fill('wrong');
    await page.getByTestId('login-password').locator('input').fill('wrong');
    await page.getByTestId('login-submit-button').click();

    await expect(page.getByTestId('error-message')).toBeVisible();
  });

  test('필수 필드 미입력 시 검증 에러', async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('login-submit-button').click();

    await expect(page.getByText('매장 식별자를 입력해주세요')).toBeVisible();
    await expect(page.getByText('사용자명을 입력해주세요')).toBeVisible();
    await expect(page.getByText('비밀번호를 입력해주세요')).toBeVisible();
  });
});
