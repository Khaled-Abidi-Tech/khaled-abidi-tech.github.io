import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base = "http://127.0.0.1:4173";
await mkdir("quality-results", { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || chromium.executablePath(), args: ["--no-sandbox"] });
const report = [];
try {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route("https://api.github.com/**", route => route.fulfill({ status: 503, body: "{}" }));
    let submitted = 0;
    await page.route("https://formspree.io/**", route => {
      submitted++;
      return route.fulfill({ status: 200, contentType: "application/json", headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' });
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator(".project-card").first().waitFor();
    assert.equal(await page.locator(".project-card").count(), 8);
    assert(await page.locator("h1").count());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2));
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    report.push({ page: "/", viewport, violations: axe.violations.map(({ id, impact, description, nodes }) => ({ id, impact, description, nodes: nodes.map(node => node.target) })) });
    await page.getByRole("button", { name: "View case study: CitéHub", exact: true }).click();
    await page.getByRole("dialog").waitFor();
    assert(await page.getByText("Five test suites in the source").isVisible());
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    await page.locator(".filter-bar").getByRole("button", { name: "SQL", exact: true }).click();
    await page.locator(".project-card").first().waitFor();
    assert(await page.getByText("Snow Operations", { exact: true }).isVisible());
    await page.locator(".filter-bar").getByRole("button", { name: "All work", exact: true }).click();
    // Verify language change; on mobile the menu may contain the selector.
    const toggle = page.locator(".language-toggle").first();
    if (!(await toggle.isVisible())) {
      const menu = page.locator("button[aria-expanded=false]").first();
      if (await menu.isVisible()) await menu.click();
    }
    assert(await toggle.isVisible(), "Language toggle must be visible");
    await toggle.getByRole("button", { name: "FR", exact: true }).click();
    await page.waitForFunction(() => document.documentElement.lang === "fr");
    await toggle.getByRole("button", { name: "EN", exact: true }).click();
    await page.waitForFunction(() => document.documentElement.lang === "en");
    assert.equal(await page.locator(".technical-article").count(), 3);
    for (const summary of await page.locator(".technical-article summary").all()) {
      await summary.click();
      assert(await summary.evaluate(node => node.parentElement.open));
      await summary.click();
    }
    // A simulated successful delivery, never an actual email.
    await page.locator("input[name=name]").fill("Demo Test");
    await page.locator("input[name=email]").fill("test@example.invalid");
    await page.locator("textarea[name=message]").fill("Automated mock, no real email");
    await page.locator(".contact-form button[type=submit]").click();
    await page.locator(".contact-form .form-status").waitFor();
    assert.equal(submitted, 1);
    assert.equal(await page.locator("input[name=name]").inputValue(), "");
    await page.screenshot({ path: "quality-results/portfolio-" + viewport.width + ".png", fullPage: true });
    for (const href of await page.locator("a[href$='.pdf'],a[href^='/project-previews/']").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")))) {
      assert((await context.request.get(new URL(href, base).href)).ok(), href);
    }
    await page.goto(base + "/cv/");
    await page.locator("h1").waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2));
    for (const href of await page.locator("a[href$='.pdf']").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")))) {
      const response = await context.request.get(new URL(href, base).href);
      assert(response.ok() && response.headers()["content-type"].includes("pdf"), href);
    }
    await page.goto(base + "/jobtrack/");
    await page.getByRole("heading", { name: "JobTrack", exact: true }).waitFor();
    await page.getByLabel("Company", { exact: true }).fill("Quality Example");
    await page.getByLabel("Role", { exact: true }).fill("Test role");
    await page.getByRole("button", { name: "Add application", exact: true }).click();
    await page.getByRole("heading", { name: "Test role" }).waitFor();
    await page.reload();
    const row = page.locator("li").filter({ has: page.getByRole("heading", { name: "Test role" }) });
    await row.waitFor();
    await row.getByRole("button", { name: "Edit", exact: true }).click();
    await page.getByLabel("Role", { exact: true }).fill("Edited test role");
    await page.getByRole("button", { name: "Save application" }).click();
    await page.getByRole("heading", { name: "Edited test role" }).waitFor();
    await page.getByLabel("Search company or role").fill("Quality Example");
    assert.equal(await page.locator("li").count(), 1);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2));
    const jobAxe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    report.push({ page: "/jobtrack/", viewport, violations: jobAxe.violations.map(({ id, impact, description, nodes }) => ({ id, impact, description, nodes: nodes.map(node => node.target) })) });
    await page.screenshot({ path: "quality-results/jobtrack-" + viewport.width + ".png", fullPage: true });
    page.once("dialog", dialog => dialog.accept());
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await page.getByText("No matching applications.").waitFor();
    await context.close();
    console.log("Browser smoke checks passed at", viewport.width);
  }
} finally {
  await writeFile("quality-results/accessibility.json", JSON.stringify(report, null, 2));
  await browser.close();
}
