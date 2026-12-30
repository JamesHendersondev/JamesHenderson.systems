import { expect, test } from '@playwright/test';

test.describe('James.systems Production Surface Audits', () => {
  test('Landing Dashboard loads with valid title and security headers', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);

    const headers = response?.headers();
    expect(headers?.['x-content-type-options']).toBe('nosniff');
    expect(headers?.['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers?.['content-security-policy']).toContain("default-src 'self'");

    await expect(page).toHaveTitle(/James Henderson/i);
    await expect(page.locator('#biometric-overview')).toBeVisible();
    await expect(page.locator('#proof-of-build')).toBeVisible();
  });

  test('Admin leads API fails closed with 401 when unauthenticated', async ({ request }) => {
    const response = await request.get('/api/admin/leads');
    expect(response.status()).toBe(401);
  });

  test('Direct resume binary download streams cleanly', async ({ page }) => {
    await page.goto('/');

    const downloadPromise = page.waitForEvent('download');
    const resumeButton = page.locator('a[href="/James_Henderson_Resume.pdf"]').first();

    if (await resumeButton.isVisible()) {
      await resumeButton.click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toBe('James_Henderson_Resume.pdf');
    }
  });

  test('Contact form validates inputs and surfaces inline errors before enabling submit', async ({
    page,
  }) => {
    await page.goto('/contact');

    const nameInput = page.locator('input[autocomplete="name"]').first();
    const emailInput = page.locator('input[type="email"]').first();
    const messageInput = page.locator('textarea').first();
    const submitButton = page.getByRole('button', { name: /SEND INQUIRY/i }).first();

    await expect(submitButton).toBeDisabled();

    await emailInput.fill('not-an-email');
    await emailInput.blur();
    await expect(page.getByText('Please enter a valid email address.')).toBeVisible();

    await nameInput.fill('Engineering Recruiter');
    await emailInput.fill('recruiter@acme-corp.com');
    await messageInput.fill('Role inquiry regarding distributed systems engineering.');

    await expect(submitButton).toBeEnabled();
  });

  test('Standalone Case Studies and Research Archive render cleanly', async ({ page }) => {
    await page.goto('/axiom');
    await expect(page.locator('#axiom-hero')).toBeVisible();
    await expect(page.locator('#axiom-motherboard')).toBeVisible();

    await page.goto('/sonderix');
    await expect(page.locator('#sonderix-hero')).toBeVisible();
    await expect(page.locator('#sonderix-capabilities')).toBeVisible();

    await page.goto('/substrate');
    await expect(page.locator('#substrate-hero')).toBeVisible();

    await page.goto('/ai-commit');
    await expect(page.locator('#ai-commit-hero')).toBeVisible();

    await page.goto('/archive');
    await expect(page.locator('#archive-header')).toBeVisible();
  });
});
