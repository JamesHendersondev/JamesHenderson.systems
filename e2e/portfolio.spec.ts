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

  test('Direct resume binary download streams without redirection', async ({ page }) => {
    await page.goto('/');

    const downloadPromise = page.waitForEvent('download');
    const resumeButton = page.locator('a[href="/James_Henderson_Resume.pdf"]').first();

    if (await resumeButton.isVisible()) {
      await resumeButton.click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toBe('James_Henderson_Resume.pdf');
    }
  });

  test('Deployment initiation contact engine requires unbroken 1.5s press', async ({ page }) => {
    await page.goto('/contact');

    const nameInput = page.locator('input[placeholder*="CALLSIGN"]').first();
    const emailInput = page.locator('input[type="email"]').first();
    const messageInput = page.locator('textarea').first();
    const holdButton = page.locator('#hold-execute-btn').first();

    await nameInput.fill('Engineering Recruiter');
    await emailInput.fill('recruiter@acme-corp.com');
    await messageInput.fill('Mission briefing inquiry regarding systems engineering roles.');

    await expect(holdButton).toBeEnabled();

    const boundingBox = await holdButton.boundingBox();
    if (boundingBox) {
      await page.mouse.move(
        boundingBox.x + boundingBox.width / 2,
        boundingBox.y + boundingBox.height / 2,
      );
      await page.mouse.down();
      await page.waitForTimeout(500);
      await page.mouse.up();

      await expect(page.locator('#hold-progress-bar')).toHaveAttribute('aria-valuenow', '0');
    }
  });

  test('Standalone Case Studies and System Logs render cleanly', async ({ page }) => {
    await page.goto('/axiom');
    await expect(page.locator('#axiom-hero')).toBeVisible();
    await expect(page.locator('#axiom-motherboard')).toBeVisible();

    await page.goto('/sonderix');
    await expect(page.locator('#sonderix-hero')).toBeVisible();
    await expect(page.locator('#sonderix-capabilities')).toBeVisible();

    await page.goto('/archive');
    await expect(page.locator('#archive-header')).toBeVisible();
  });
});
