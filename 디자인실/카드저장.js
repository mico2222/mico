// 카드뉴스 HTML → PNG 저장
// 사용법: node 디자인실/카드저장.js 디자인실/작업/폴더/카드.html
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const file = path.resolve(process.argv[2]);
  const outDir = path.dirname(file);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await page.goto('file://' + file);
  await page.evaluate(() => document.fonts.ready);
  const cards = await page.$$('section.card');
  for (let i = 0; i < cards.length; i++) {
    const name = String(i + 1).padStart(2, '0') + '.png';
    await cards[i].screenshot({ path: path.join(outDir, name) });
    console.log('저장:', path.join(outDir, name));
  }
  await browser.close();
})();
