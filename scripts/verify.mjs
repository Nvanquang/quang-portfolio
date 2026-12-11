import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:4317";
const destination = process.env.SCREENSHOT_DIR;
if (destination) await mkdir(destination, { recursive: true });
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
async function audit(page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  assert.deepEqual(violations.map(v=>[v.id, v.nodes.map(n=>n.target)]), []);
}
try {
  for (const [width,height] of [[1440,900],[1280,800],[1024,768],[768,1024],[390,844],[320,700],[640,450]]) {
    const context = await browser.newContext({viewport:{width,height},hasTouch:width<768});
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", err=>errors.push(err.message));
    page.on("response", res=>{ if(res.status()>=400) errors.push(res.url()+" "+res.status()); });
    await page.addInitScript(() => {
      window.sample = {lcp:0,cls:0,interaction:0};
      for (const type of ["largest-contentful-paint","layout-shift","event"]) {
        new PerformanceObserver(list=>{
          for (const item of list.getEntries()) {
            if(type==="largest-contentful-paint") window.sample.lcp=item.startTime;
            if(type==="layout-shift" && !item.hadRecentInput) window.sample.cls+=item.value;
            if(type==="event" && item.interactionId) window.sample.interaction=Math.max(window.sample.interaction,item.duration);
          }
        }).observe({type,buffered:true,durationThreshold:16});
      }
    });
    await page.goto(url,{waitUntil:"networkidle"});
    await page.evaluate(()=>document.fonts.ready);
    const overflow = await page.evaluate(()=>[...document.querySelectorAll("main *")].filter(el=>el.getBoundingClientRect().right>innerWidth+1 && el.getBoundingClientRect().width>0).map(e=>e.className?.baseVal||e.tagName));
    assert.deepEqual(overflow,[]);
    assert.equal(await page.locator("h1").count(),1);
    if(width>=1024) {
      await page.locator(".scene-host[data-ready=true]").waitFor();
      await page.waitForTimeout(1300); // Capture the assembled model.
      await page.mouse.move(width*.72,height*.46);
    } else assert.equal(await page.locator("canvas").count(),0);
    if(destination && (width===1440 || width===390)) {
      await page.screenshot({path:join(destination,`hero-${width}.png`)});
      await page.screenshot({path:join(destination,`page-${width}.png`),fullPage:true});
    }
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").textContent(),"Skip to content");
    await page.keyboard.press("Enter");
    assert.equal(await page.locator(":focus").getAttribute("id"),"main");
    if(width<768) {
      const menu=page.getByLabel("Navigation menu");
      await menu.click(); await page.keyboard.press("Escape");
      assert.equal(await menu.evaluate(el=>el===document.activeElement),true);
      await menu.click();
      await page.getByRole("navigation",{name:"Mobile",exact:true}).getByText("Work",{exact:true}).click();
      assert.equal(await page.locator(".mobile-nav").getAttribute("open"),null);
    } else await page.getByRole("link",{name:"View selected work"}).click();
    await page.waitForURL("**/#work");
    const summary = page.locator(".case-details summary");
    for(const item of await summary.all()) {
      await item.focus(); await page.keyboard.press("Space");
      assert.equal(await item.evaluate(el=>el.parentElement.open),true);
    }
    if(width===390 || width===1440) await audit(page);
    assert.deepEqual(errors,[]);
    console.log(width+" × "+height, await page.evaluate(()=>window.sample));
    if(width===390) {
      const scripts = await page.evaluate(()=>performance.getEntriesByType("resource").map(e=>new URL(e.name).pathname).filter(p=>p.endsWith(".js")));
      const compressed = await Promise.all([...new Set(scripts)].map(async p=>gzipSync(await readFile(join("out",p))).length));
      console.log("Mobile JS, gzip bytes",compressed.reduce((a,b)=>a+b,0));
    }
    await context.close();
  }
  for (const mode of ["no-js","reduced-motion","webgl-disabled"]) {
    const context = await browser.newContext({viewport:{width:mode==="no-js"?390:1280,height:850},javaScriptEnabled:mode!=="no-js",reducedMotion:mode==="reduced-motion"?"reduce":"no-preference"});
    if(mode==="webgl-disabled") await context.addInitScript(()=>{
      const original=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes("webgl")?null:original.call(this,type,...args);};
    });
    const page=await context.newPage();await page.goto(url,{waitUntil:"networkidle"});
    assert.equal(await page.locator("canvas").count(),0);
    assert.equal(await page.locator(".scene-host").evaluate(el=>getComputedStyle(el).backgroundImage.includes("poster.svg")),true);
    if(mode==="no-js") {
      await page.locator(".mobile-nav summary").click();await page.locator(".mobile-nav a[href='#work']").click();
    }
    await page.locator(".case-details summary").first().click();
    assert.equal(await page.locator(".case-details[open]").count(),1);
    console.log(mode+" passed");await context.close();
  }
} finally {await browser.close();}
