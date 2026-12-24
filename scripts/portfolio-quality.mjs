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
    await page.route("https://api.github.com/**", route => route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ public_repos: 7, followers: 42, updated_at: "2026-12-22T00:00:00Z" }) }));
    let submitted = 0;
    let formResponse = 200;
    await page.route("https://formspree.io/**", route => {
      submitted++;
      if (formResponse === 0) return route.abort();
      return route.fulfill({ status: formResponse, contentType: "application/json", headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' });
    });
    let sampleGets = 0;
    await page.route("https://example-jobtrack-demo.onrender.com/**", route => {
      assert.equal(route.request().method(), "GET");
      assert.equal(route.request().postData(), null);
      sampleGets++;
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify([{ id: "remote-fictional", company: "Fictional remote company", role: "Sample API role", status: "saved", deadline: "", nextAction: "" }]) });
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator(".project-card").first().waitFor();
    assert.equal(await page.locator(".project-card").count(), 8);
    const emailHref = "mailto:2758272@collegelacite.ca";
    const emailButton = page.locator(".contact-direct-email");
    assert.equal(await emailButton.getAttribute("href"), emailHref);
    assert(await page.getByRole("link", { name: "Email me directly", exact: true }).isVisible());
    assert.equal(await page.locator(".contact-links a[href^=mailto]").getAttribute("href"), emailHref);
    assert((await page.locator(".contact-links a[href^=mailto]").textContent()).includes("2758272@collegelacite.ca"));
    assert(await page.locator("h1").count());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2));
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    report.push({ page: "/", viewport, violations: axe.violations.map(({ id, impact, description, nodes }) => ({ id, impact, description, nodes: nodes.map(node => node.target) })) });
    assert.equal(axe.violations.length, 0, JSON.stringify(axe.violations.map(v => v.id)));
    const cardDetails = page.locator(".project-card button[aria-haspopup=dialog]");
    for (let i = 0; i < await cardDetails.count(); i++) {
      await cardDetails.nth(i).click();
      const dialog = page.getByRole("dialog");
      await dialog.waitFor();
      assert(await dialog.locator("h3").isVisible());
      for (const href of await dialog.locator("a[href^=\"/\"]").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")))) {
        assert((await context.request.get(new URL(href, base).href)).ok(), href);
      }
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }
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
    assert(await page.getByRole("link", { name: "Écrire par courriel", exact: true }).isVisible());
    assert.equal(await emailButton.getAttribute("href"), emailHref);
    for (let i = 0; i < await cardDetails.count(); i++) {
      await cardDetails.nth(i).click();
      await page.getByRole("dialog").waitFor();
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });
    }
    await toggle.getByRole("button", { name: "EN", exact: true }).click();
    await page.waitForFunction(() => document.documentElement.lang === "en");
    await page.getByRole("button", { name: "Use light theme", exact: true }).click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
    const lightAxe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    report.push({ page: "/ (light)", viewport, violations: lightAxe.violations.map(({ id, impact, description, nodes }) => ({ id, impact, description, nodes: nodes.map(node => node.target) })) });
    assert.equal(lightAxe.violations.length, 0, JSON.stringify(lightAxe.violations.map(v => v.id)));
    await page.getByRole("button", { name: "Use dark theme", exact: true }).click();
    assert.equal(await page.locator(".technical-article").count(), 3);
    for (const summary of await page.locator(".technical-article summary").all()) {
      await summary.click();
      assert(await summary.evaluate(node => node.parentElement.open));
      await summary.click();
    }
    // Required fields and invalid email must prevent sending.
    await page.locator(".contact-form button[type=submit]").click();
    assert.equal(submitted, 0);
    // A simulated successful delivery, never an actual email.
    await page.locator("input[name=name]").fill("Demo Test");
    await page.locator("input[name=email]").fill("test@example.invalid");
    await page.locator("textarea[name=message]").fill("Automated mock, no real email");
    await page.locator(".contact-form button[type=submit]").click();
    await page.locator(".contact-form .form-status").waitFor();
    assert.equal(submitted, 1);
    assert(await page.locator(".form-status").getByRole("link", { name: "Contact on LinkedIn" }).isVisible());
    assert.equal(await page.locator("input[name=name]").inputValue(), "");
    await page.locator("input[name=name]").fill("Demo Test");
    await page.locator("input[name=email]").fill("invalid-email");
    await page.locator("textarea[name=message]").fill("Failure handling smoke test");
    await page.locator(".contact-form button[type=submit]").click();
    assert.equal(submitted, 1);
    await page.locator("input[name=email]").fill("test@example.invalid");
    for (const [code, expected] of [[429, "Too many requests."], [500, "Your message could not be submitted."], [0, "Your message could not be submitted."]]) {
      assert(await emailButton.isVisible());
      assert.equal(await emailButton.getAttribute("href"), emailHref);
      formResponse = code;
      await page.locator(".contact-form button[type=submit]").click();
      await page.waitForFunction(({ text }) => document.querySelector(".contact-form .form-status")?.textContent?.includes(text) && !document.querySelector(".contact-form button[type=submit]").disabled, { text: expected });
      assert.equal(await page.locator("textarea[name=message]").inputValue(), "Failure handling smoke test");
    }
    assert.equal(submitted, 4);
    formResponse = 200;
    await page.locator(".contact-form button[type=submit]").click();
    await page.waitForFunction(() => document.querySelector('input[name=name]').value === "");
    assert.equal(submitted, 5);
    await page.locator(".github-card").scrollIntoViewIfNeeded();
    await page.locator(".github-stats").waitFor();
    assert.equal(await page.locator(".github-stats > div").count(), 2);
    assert.equal(await page.locator(".github-stats").getByText("Followers", { exact: true }).count(), 0);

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
    await page.getByRole("button", { name: "Load fictional API examples", exact: true }).click();
    await page.getByRole("heading", { name: "Sample API role", exact: true }).waitFor();
    assert.equal(sampleGets, 1);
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
    assert.equal(jobAxe.violations.length, 0, JSON.stringify(jobAxe.violations.map(v => v.id)));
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
