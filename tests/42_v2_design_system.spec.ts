import { expect, test } from '@playwright/test';

test('theme tokens have accessible foreground contrast and persist across navigation', async ({ page }) => {
  await page.addInitScript(() => localStorage.getItem('theme') || localStorage.setItem('theme', 'dark'));
  await page.goto('/');
  const themes = ['dark', 'light'] as const;
  for (const theme of themes) {
    await expect(page.locator('html')).toHaveClass(new RegExp('\\b' + theme + '\\b'));
    const contrasts = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      function luminance(hex: string) {
        const channels = hex.trim().slice(1).match(/.{2}/g)!.map(channel => parseInt(channel, 16) / 255);
        const linear = channels.map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
      }
      return [
        ['--text-primary', '--canvas'], ['--text-secondary', '--card-bg'],
        ['--accent-cyan', '--card-bg'], ['--on-accent', '--accent-cyan'],
        ['--on-accent', '--accent-cyan-hover'], ['--accent-emerald', '--card-bg'],
        ['--accent-amber', '--card-bg'], ['--accent-rose', '--card-bg'],
      ].map(([a,b]) => {
        const values = [luminance(style.getPropertyValue(a)), luminance(style.getPropertyValue(b))];
        return { pair: a + ' / ' + b, ratio: (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05) };
      });
    });
    for (const { pair, ratio } of contrasts) expect(ratio, theme + ': ' + pair).toBeGreaterThanOrEqual(4.5);
    if (theme === 'dark') await page.getByRole('button', { name: /Toggle theme/ }).filter({ visible: true }).click();
  }
  // Client-side navigation keeps the persisted choice without rerunning the init script.
  await page.getByRole('link', { name: 'Browse all courses', exact: true }).first().click();
  await expect(page.locator('html')).toHaveClass(/\blight\b/);
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
});

test('mobile homepage primary learning action appears in the first viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  const action = page.getByRole('link', { name: 'Start with Networking', exact: true });
  await expect(action).toBeInViewport();
  const bounds = await action.boundingBox();
  expect(bounds!.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(377);
});

test('course search combines with track filters and can be cleared', async ({ page }) => {
  await page.goto('/courses');
  const search = page.getByRole('searchbox', { name: 'Search courses' });
  await expect(search).toBeVisible();
  const cards = page.locator('[data-testid^="course-card-"]');
  await expect(cards.first()).toBeVisible();
  await page.getByRole('button', { name: /^Cybersecurity/ }).click();
  await expect(page.getByRole('button', { name: /^Cybersecurity/ })).toHaveAttribute('aria-pressed', 'true');
  await search.fill('no-matching-course-xyz');
  await expect(cards).toHaveCount(0);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(search).toHaveValue('');
  await expect(cards.first()).toBeVisible();
});

test('reading-focused homepage and catalog keep teaching content reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByTestId('learning-index')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Courses by topic' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Learning paths' })).toBeVisible();
  await page.getByRole('link', { name: 'Browse all courses', exact: true }).click();
  const index = page.getByTestId('course-index');
  await expect(index).toBeVisible();
  const course = index.locator('[data-testid^="course-card-"]').first();
  await expect(course.getByRole('heading')).toBeVisible();
  await expect(course.locator('[data-testid^="course-action-btn-"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(392);
});
