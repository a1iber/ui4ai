import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const browser = await chromium.launch();
try {
  for (const name of ["Calendar", "CalendarWithoutEvents"]) {
    const page = await browser.newPage();
    await page.setContent(readFileSync("dist/previews/UI4AI-" + name + ".html", "utf8"));
    const days = page.locator(".calendar-grid button");
    const day = days.nth(8);
    const height = name === "Calendar" ? 60 : 42;
    const layer = el => {
      const css = getComputedStyle(el, "::before");
      return [css.width, css.height, css.opacity, css.backgroundColor, css.borderRadius];
    };
    for (const [theme, fill] of [["light", "rgb(24, 24, 24)"], ["dark", "rgb(255, 255, 255)"]]) {
      await page.getByText(new RegExp("^" + theme + "$", "i")).click();
      assert.equal(await page.locator(".calendar-grid svg").count(), 0);
      if (name === "Calendar") {
        assert.deepEqual(await day.locator(".event-count").evaluate(layer), ["18px","18px","0.05",fill,"50%"]);
      }
      await day.hover();
      for (const grow of [2, 4]) {
        if (grow === 4) await page.mouse.down();
        await day.evaluate(el => Promise.all(el.getAnimations({subtree:true}).map(a => a.finished)));
        assert.deepEqual(await day.evaluate(layer), [(42+grow)+"px",(height+grow)+"px","0.05",fill,"999px"]);
      }
      await page.mouse.up();
      await days.nth(17).click();
      await page.mouse.move(0, 0);
      await page.locator(".ui-calendar").screenshot({path:name+"-"+theme+".png"});
    }
    await page.close();
  }
} finally {
  await browser.close();
}
