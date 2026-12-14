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
  for (const [width,height,hasTouch = width<768] of [[1440,900],[1280,800],[1180,820,true],[1024,1366,true],[1024,768],[820,1180,true],[768,1024,true],[744,1133,true],[390,844],[320,700],[640,450]]) {
    const context = await browser.newContext({viewport:{width,height},hasTouch});
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", err=>errors.push(err.message));
    page.on("console", message=>{ if(message.type()==="error") errors.push(message.text()); });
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
    const overflow = await page.evaluate(()=>[...document.querySelectorAll("main *")].filter(el=>!el.closest(".ticker-track") && el.getBoundingClientRect().right>innerWidth+1 && el.getBoundingClientRect().width>0).map(e=>e.className?.baseVal||e.tagName));
    assert.deepEqual(overflow,[]);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.equal(await page.locator("h1").count(),1);
    if(width>=1024 && !hasTouch) {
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
    if(width===390 || width===768 || width===1440) await audit(page);
    const sample = await page.evaluate(()=>window.sample);
    if(width===390 || width===1440) {
      // Close disclosures and finish pending layout refreshes before sampling motion.
      await page.reload({waitUntil:"networkidle"});
      const ticker = page.locator(".ticker-track");
      await ticker.locator("li").first().evaluate(el=>el.closest(".tech-strip").scrollIntoView({behavior:"instant",block:"center"}));
      await page.mouse.move(1,1);
      await page.waitForFunction(()=>getComputedStyle(document.querySelector(".ticker-track")).animationPlayState==="running");
      const period = await ticker.evaluate(track=>track.children[1].offsetWidth);
      assert.equal(await ticker.evaluate(track=>track.offsetWidth),period*2);
      const before = await ticker.evaluate(track=>track.getBoundingClientRect().left);
      await page.waitForFunction(x=>Math.abs(document.querySelector(".ticker-track").getBoundingClientRect().left-x)>2,before);
      await page.locator(".ticker-control").click();
      const paused = await ticker.evaluate(async track=>{
        if (getComputedStyle(track).animationPlayState!=="paused") throw Error("Ticker did not pause");
        await track.getAnimations()[0].ready;
        return getComputedStyle(track).transform;
      });
      await page.waitForTimeout(150);
      assert.equal(await ticker.evaluate(track=>getComputedStyle(track).transform),paused);
      await page.locator("#pause-tech").focus(); await page.keyboard.press("Space");
      assert.equal(await ticker.evaluate(track=>getComputedStyle(track).animationPlayState),"running");
    }
    if(width===1440) {
      await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
      const host = page.locator(".scene-host");
      for (let cycle=0;cycle<2;cycle++) {
        await page.emulateMedia({reducedMotion:"reduce"});
        await host.locator("canvas").waitFor({state:"detached"});
        assert.equal(await host.getAttribute("data-layer"),null);
        await page.emulateMedia({reducedMotion:"no-preference"});
        await page.locator(".scene-host[data-ready=true]").waitFor();
      }
      const rect = await host.boundingBox();
      await page.mouse.move(rect.x+rect.width*.42,rect.y+rect.height*.26);
      await page.waitForTimeout(1800);
      assert.equal(await host.getAttribute("data-layer"),"0");
      assert.equal(await host.locator("canvas").count(),1);
    }
    assert.deepEqual(errors,[]);
    console.log(width+" × "+height,sample);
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
    if(mode==="reduced-motion"){
      assert.equal(await page.locator(".ticker-track").evaluate(el=>getComputedStyle(el).animationName),"none");
      assert.equal(await page.locator(".ticker-track li:visible").count(),7);
    }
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
