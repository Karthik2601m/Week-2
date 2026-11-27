import { test, chromium, webkit } from "@playwright/test";

test('launch two browser', async () => {

    let browser1 = await chromium.launch({headless:false, channel: 'msedge' })
    let context1 = await browser1.newContext()
    let page1 = await context1.newPage()

    await page1.goto("https://www.redbus.in/")
    await page1.waitForTimeout(5000)
    console.log(await page1.title());
    console.log(await page1.url());
    
    
    let browser2 = await webkit.launch({headless:false})
    let context2 = await browser2.newContext()
    let page2 = await context2.newPage()

    await page2.goto("https://www.flipkart.com")
    await page2.waitForTimeout(5000)
    console.log(await page2.title());
    console.log(await page2.url());
})