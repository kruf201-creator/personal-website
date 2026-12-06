import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium, devices, webkit } from 'playwright';

const base = process.env.PW_URL ?? 'http://127.0.0.1:3000';
const useWebKit = process.env.PW_BROWSER === 'webkit';
const browser = useWebKit ? await webkit.launch() :
  await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const routes = ['/', '/about/', '/works/', '/store/', '/contact/', '/login/', '/cart/',
  ...['concrete-tapes', 'night-shift', 'in-transit', 'pressure-print', 'underpass'].map(id => `/works/${id}/`),
  '/store/signal-tee/', '/store/studio-tote/'];
const sizes = [[1440, 900], [1280, 800], [1024, 768], [850, 1024], [768, 1024], [621, 800], [620, 800], [390, 844], [360, 800]];
const issues = [];
const layoutContext = await browser.newContext({ javaScriptEnabled: false });
let page = await layoutContext.newPage();
function watch(page) {
  page.on('pageerror', error => issues.push(error.message));
  page.on('console', message => { if (message.type() === 'error') issues.push(`${message.location().url}: ${message.text().slice(0, 450)}`); });
  page.on('response', response => { if (response.status() >= 400) issues.push(`${response.status()} ${response.url()}`); });
}
watch(page);
try {
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    for (const route of routes) {
      const response = await page.goto(base + route);
      assert.equal(response.status(), 200, route);
      await page.locator('h1').waitFor();
      await page.evaluate(async () => {
        await Promise.all(Array.from(document.images, image => {
          const probe = new Image();
          probe.src = image.currentSrc || image.src;
          return probe.decode();
        }));
      });
      const layout = await page.evaluate(() => {
        const buttons = [...document.querySelectorAll('.player button')].map(button => button.getBoundingClientRect());
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          outOfBounds: buttons.some(button => button.left < 0 || button.right > innerWidth || button.bottom > innerHeight + 1),
          overlap: buttons.some((button, index) => buttons.slice(index + 1).some(other =>
            button.right > other.left && other.right > button.left && button.bottom > other.top && other.bottom > button.top)),
        };
      });
      assert.equal(layout.overflow || layout.outOfBounds || layout.overlap, false, `${width} ${route}: ${JSON.stringify(layout)}`);
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForFunction(() => document.querySelector('.footer').getBoundingClientRect().bottom <= document.querySelector('.player').getBoundingClientRect().top + 1);
    }
    console.log(`PASS ${width}×${height}: ${routes.length} routes, image decode, player and footer layout`);
  }

  await layoutContext.close();
  page = await browser.newPage();
  watch(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  await page.waitForFunction(() => document.querySelector('audio').duration > 0);
  assert.equal(await page.locator('audio').evaluate(audio => audio.paused), true);
  await page.getByRole('button', { name: '재생', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('audio').currentTime > .3);
  const before = await page.locator('audio').evaluate(audio => audio.currentTime);
  await page.getByRole('navigation').getByRole('link', { name: 'About' }).click();
  await page.waitForURL('**/about/');
  await page.waitForFunction(time => {
    const audio = document.querySelector('audio');
    return !audio.paused && audio.currentTime >= time;
  }, before);
  await page.getByRole('button', { name: '일시정지' }).click();
  await page.waitForFunction(() => document.querySelector('audio').paused);
  await page.getByRole('button', { name: '다음 곡' }).click();
  await page.waitForFunction(() => document.querySelector('audio').currentSrc.endsWith('/night.mp3') && document.querySelector('audio').paused);
  await page.getByRole('button', { name: '이전 곡' }).click();
  await page.waitForFunction(() => document.querySelector('audio').currentSrc.endsWith('/concrete.mp3'));
  await page.getByRole('button', { name: '플레이리스트', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: /Night Shift/ }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('slider', { name: '볼륨', exact: true }).focus();
  await page.keyboard.press('Home');
  await page.waitForFunction(() => document.querySelector('audio').volume === 0);
  await page.getByRole('button', { name: '일시정지' }).click();
  await page.getByRole('slider', { name: '재생 위치' }).focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('PageUp');
  await page.waitForFunction(() => document.querySelector('audio').currentTime > 2);
  console.log('PASS music playback, navigation persistence, pause, transport, playlist, volume and seek');

  await page.getByRole('button', { name: '검색', exact: true }).click();
  await page.getByRole('searchbox').fill('signal tee');
  await page.getByRole('dialog').getByRole('link', { name: /Signal Tee/ }).click();
  await page.getByLabel('사이즈 / 옵션').selectOption('M');
  await page.getByRole('button', { name: /add to cart/i }).click();
  await page.getByRole('link', { name: '장바구니' }).click();
  await page.getByRole('button', { name: /수량 증가/ }).click();
  assert.match(await page.locator('.cart-total').innerText(), /78,000/);
  await page.waitForLoadState('networkidle');
  await page.reload();
  await page.getByRole('button', { name: /수량 감소/ }).click();
  assert.match(await page.locator('.cart-total').innerText(), /39,000/);
  await page.getByRole('button', { name: /삭제/ }).click();
  assert.equal(await page.getByText('장바구니가 비어 있습니다.', { exact: false }).count(), 1);
  assert.equal(await page.getByRole('button', { name: 'Checkout' }).isDisabled(), true);
  console.log('PASS search, product option, cart add, quantity, total, reload, remove and mock checkout');

  if (useWebKit) {
    page = await browser.newPage({ ...devices['iPhone 13'] });
    watch(page);
    await page.goto(base);
    await page.getByRole('button', { name: '메뉴 열기' }).tap();
    await page.getByRole('dialog').getByRole('link', { name: 'Works' }).tap();
  } else {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: '메뉴 열기' }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Works' }).click();
  }
  await page.waitForURL('**/works/');
  await page.getByRole('button', { name: 'Videos', exact: true }).click();
  assert.equal(await page.locator('.grid .card').count(), 1);
  await page.getByRole('link', { name: /in transit/i }).click();
  await page.waitForFunction(() => document.querySelector('video')?.duration > 0);
  await page.locator('video').evaluate(video => video.play());
  await page.waitForFunction(() => document.querySelector('video').currentTime > .1);
  await page.waitForLoadState('networkidle');
  await page.goto(base + '/login/');
  await page.getByRole('button', { name: '비밀번호 찾기' }).first().click();
  assert.equal(await page.getByRole('heading', { name: '비밀번호 찾기' }).count(), 1);
  await page.getByRole('button', { name: '회원가입' }).first().click();
  assert.equal(await page.getByRole('heading', { name: '회원가입' }).count(), 1);
  await page.waitForLoadState('networkidle');
  await page.goto(base + '/contact/');
  assert.equal(await page.getByRole('button', { name: 'Send Message' }).isDisabled(), true);
  console.log('PASS mobile menu, Works filter, video playback, account and contact UI');

  if (process.env.PW_SCREENSHOTS === '1') {
    await mkdir('docs/screenshots', { recursive: true });
    for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      await page.setViewportSize({ width, height });
      await page.waitForLoadState('networkidle');
      await page.goto(base);
      await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].filter(image => image.loading !== 'lazy' || image.complete).map(image => image.decode())); });
      await page.waitForFunction(() => document.querySelector('audio').duration > 0 && !document.querySelector('.timeline input').disabled);
      await page.screenshot({ path: `docs/screenshots/${name}.png`, animations: 'disabled' });
    }
  }
  assert.deepEqual(issues, [], 'Browser errors and unsuccessful resource responses');
  console.log('PASS zero browser console/page errors or failed HTTP responses');
} finally { await browser.close(); }
