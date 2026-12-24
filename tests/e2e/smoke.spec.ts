import { expect, test } from '@playwright/test';

const pageRoutes = [
  { path: '/our-story', heading: 'Our Story' },
  { path: '/schedule', heading: 'The Weekend' },
  { path: '/photos', heading: 'Wedding Photos' },
  { path: '/registry', heading: 'Registry' },
  { path: '/rsvp', heading: 'Forever Fest has concluded!' },
] as const;

test('home thanks guests and leads to both wedding galleries', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Forever Fest 2026/i);
  await expect(page.getByRole('navigation').getByRole('link')).toHaveText([
    'HOME', 'OUR STORY', 'THE WEEKEND', 'PHOTOS', 'REGISTRY',
  ]);
  await expect(page.getByRole('heading', { name: 'We got married!' })).toBeVisible();
  await expect(page.getByText(/Add Wedding to Calendar|Forever Fest Help/i)).toHaveCount(0);
  await page.getByRole('link', { name: 'View Wedding Photos' }).click();
  await expect(page).toHaveURL('/photos');
  const official = page.getByRole('link', { name: 'View Official Gallery' });
  await expect(official).toHaveAttribute(
    'href', 'https://weddingsunlimited.mypixhome.com/eva-sean-at-dec-on-dragon/',
  );
  await expect(official).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(official).toHaveAttribute('target', '_blank');
  const album = page.getByRole('link', { name: 'Open Google Photos' });
  await expect(album).toHaveAttribute('href', 'https://photos.app.goo.gl/ReFxe7pkxBrDdKHd7');
  await expect(album).toHaveAttribute('rel', 'noopener noreferrer');
});

pageRoutes.forEach((route) => {
  test(`${route.path} renders its main heading`, async ({ page }) => {
    const response = await page.goto(route.path);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
    await expect(page.locator('a[href*="jotform"]')).toHaveCount(0);
  });
});

test('registry keeps online gifts available without a public address', async ({ page }) => {
  await page.goto('/registry');
  await expect(page.locator('address')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /MyRegistry/ })).toHaveAttribute(
    'href', 'https://www.myregistry.com/giftlist/forever-fest',
  );
});

[
  ['/travel', '/schedule#wedding-day'],
  ['/faqs', '/schedule'],
  ['/address', '/rsvp'],
  ['/rsvp-form', '/rsvp'],
].forEach(([source, destination]) => {
  test(`old ${source} links stay on the wedding site`, async ({ page }) => {
    await page.goto(source);
    await expect(page).toHaveURL(destination);
  });
});

test('wedding highlights open and close by keyboard', async ({ page }) => {
  await page.goto('/photos');
  await page.getByRole('img', { name: /Sean lifting Eva/ }).scrollIntoViewIfNeeded();
  const photo = page.getByRole('button', { name: /Enlarge photo — Sean lifting Eva/ });
  await photo.focus();
  await photo.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  const enlarged = page.getByRole('dialog').getByRole('img');
  await expect.poll(() => enlarged.evaluate((img) => {
    const rect = img.getBoundingClientRect();
    return Math.round(rect.left) === Math.round(window.innerWidth - rect.right) &&
      Math.round(rect.top) === Math.round(window.innerHeight - rect.bottom);
  })).toBeTruthy();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(photo).toBeFocused();
});

test('Photos offers only the local trailer and waits for playback', async ({ page }) => {
  await page.goto('/photos');
  const player = page.locator('video');
  await expect(player).toHaveCount(1);
  await expect(player).toHaveAttribute('src', '/wedding/trailer.mp4');
  await expect(player).toHaveAttribute('preload', 'none');
  await expect(player).toHaveJSProperty('controls', true);
  await expect(player).toHaveJSProperty('playsInline', true);
  await expect(player).toHaveJSProperty('autoplay', false);
});
