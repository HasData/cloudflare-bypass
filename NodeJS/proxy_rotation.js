const { chromium } = require('playwright');

const proxies = [
  { server: 'http://proxy1.example.com:8000', username: 'user', password: 'pass' },
  { server: 'http://proxy2.example.com:8000', username: 'user', password: 'pass' },
  { server: 'http://proxy3.example.com:8000', username: 'user', password: 'pass' }
];

const proxy = proxies[Math.floor(Math.random() * proxies.length)];

(async () => {
  const browser = await chromium.launch({ proxy });

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://httpbin.org/ip');
  const content = await page.textContent('body');
  console.log(content);
  await browser.close();
})();
