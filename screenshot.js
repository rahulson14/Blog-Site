const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function run() {
  const browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  const urls = [
    { url: 'https://reado-wbs.framer.website/blog', name: 'framer_blog' },
    { url: 'https://reado-wbs.framer.website/categories', name: 'framer_categories' },
    { url: 'https://reado-wbs.framer.website/blog/a-guide-to-building-stronger-personal-finances', name: 'framer_article' },
    { url: 'https://reado-wbs.framer.website/about', name: 'framer_about' }
  ];

  for (const item of urls) {
    console.log(`Fetching ${item.url}...`);
    try {
      await page.goto(item.url, { waitUntil: 'networkidle2' });
      await page.screenshot({ path: `public/${item.name}.png`, fullPage: true });
      console.log(`Saved public/${item.name}.png`);
    } catch (e) {
      console.error(`Failed ${item.url}:`, e);
    }
  }

  await browser.close();
}

run();
