import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { desktopNavigation } from '../src/components/site/layout/HeaderPublic/navigationConfig.js';
const base=process.env.MEMORA_BASE_URL || 'http://localhost:3000';

test('desktop and mobile navigation, magazine filters and static footer', {timeout:120_000}, async()=>{
 const browser=await chromium.launch({executablePath:process.env.MEMORA_CHROMIUM_PATH || undefined});
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  await page.goto(base);
  const nav=page.getByRole('navigation',{name:'ناوبری اصلی',exact:true});
  for(const item of desktopNavigation){
   const link=nav.getByRole('link',{name:item.label,exact:true});
   assert.equal(await link.getAttribute('href'),item.href);
   await link.click();
   await page.waitForURL(u=>u.pathname===item.href);
   assert.equal(await page.locator('main h1').count(),1);
  }
  await page.goto(base+'/blog');
  await page.getByRole('navigation',{name:'صفحه‌بندی مقالات'}).getByRole('link',{name:'۲',exact:true}).click();
  await page.waitForURL(u=>u.searchParams.get('page')==='2');
  assert.equal(await page.locator('[data-article-layout="grid"] [data-article-card]').count(),5);
  await page.getByRole('navigation',{name:'موضوعات مجله'}).getByRole('link',{name:'راهنمای هدیه',exact:true}).click();
  await page.waitForURL('**/blog/category/gifts');
  assert.equal(await page.locator('[data-article-layout="grid"] [data-article-card]').count(),1);
  await page.close();
  const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await mobile.goto(base);
  assert.equal(await mobile.locator('footer details').count(),0);
  assert.ok(await mobile.locator('footer').getByRole('link',{name:'درباره ما',exact:true}).isVisible());
  const card=mobile.getByRole('region',{name:'دسته‌بندی محصولات'}).getByRole('link').first();
  assert.equal(await card.locator('p').evaluate(p=>getComputedStyle(p.parentElement.parentElement).opacity),'0');
  await card.tap();
  await mobile.waitForURL(u=>u.searchParams.get('category')==='women');
  assert.ok(await mobile.locator('[data-product-card]').count()>0);
  await mobile.close();
 } finally { await browser.close(); }
});
