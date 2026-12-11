// Isolate browser timings from screenshot capture and the accessibility scanner.
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || undefined });
const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:4317";
try {
  for (const width of [390,1440]) {
    const context = await browser.newContext({viewport:{width,height:width===390?844:900},hasTouch:width===390});
    const page = await context.newPage();
    if (width === 390 && process.env.THROTTLE_MOBILE === "1") {
      const cdp = await context.newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", {rate:4});
      await cdp.send("Network.enable");
      await cdp.send("Network.emulateNetworkConditions", {
        offline:false, latency:80, downloadThroughput:1_250_000, uploadThroughput:625_000,
      });
    }
    await page.addInitScript(()=>{
      window.timing = {lcp:0,cls:0,events:[]};
      for (const type of ["event","layout-shift","largest-contentful-paint"]) {
        new PerformanceObserver(list=>{
          for(const entry of list.getEntries()){
            if(type==="largest-contentful-paint") window.timing.lcp=entry.startTime;
            if(type==="layout-shift" && !entry.hadRecentInput) window.timing.cls+=entry.value;
            if(type==="event" && entry.interactionId && entry.duration>=16) {
              window.timing.events.push({duration:entry.duration,name:entry.name,target:entry.target?.tagName,delay:Math.round(entry.processingStart-entry.startTime),processing:Math.round(entry.processingEnd-entry.processingStart)});
            }
          }
        }).observe({type,buffered:true,durationThreshold:16});
      }
    });
    await page.goto(url,{waitUntil:"networkidle"});
    await page.waitForTimeout(1500);
    if(width===390) {
      await page.locator(".mobile-nav summary").click();
      await page.waitForTimeout(350);
      await page.locator(".mobile-nav a[href='#work']").click();
    } else await page.getByRole("link",{name:"View selected work"}).click();
    await page.waitForTimeout(1100);
    const summary=page.locator(".case-details summary").first();
    await summary.click();
    await page.waitForTimeout(600);
    await summary.click();
    await page.waitForTimeout(600);
    console.log(width, await page.evaluate(()=>{
      const {lcp,cls,events}=window.timing;
      return {lcp,cls,scene:document.querySelector(".scene-host").dataset.ready ? "WebGL" : "SVG",slowest:events.sort((a,b)=>b.duration-a.duration).slice(0,3)};
    }));
    await context.close();
  }
} finally {await browser.close();}
