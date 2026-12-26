// node --test prototypes/academy-phase2/phase2.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launchChrome } = require("../../tests/support/chrome-start");
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "snapshot.js"), "utf8"), { window });
const { cases, diseases, patterns } = window.phaseData;

test("Selected pairs, single modalities, neutral assets and attribution", () => {
  assert.equal(cases.length, 6);
  assert.deepEqual(
    Array.from(cases, (c) => c.images.length),
    [2, 1, 1, 2, 2, 2],
  );
  for (const c of cases) {
    if (c.images.length === 2) assert.equal(c.pair, "same_lesion_confirmed");
    for (const i of c.images) {
      assert.match(i.src, /^assets\/media\/cases\/[\w-]+\/\d+-(clinical|dermoscopy)\.jpg$/);
      assert.ok(fs.existsSync(path.join(__dirname, "../..", i.src)));
      assert.equal(i.license, "CC BY 4.0");
      assert.ok(i.sourceUrl && i.attribution && i.licenseUrl && i.creator);
      for (const l of ["tr", "de", "en"]) {
        assert.ok(i.alt[l] && c.thought[l] && c.method[l]);
        assert.doesNotMatch(i.alt[l], /melanom|lentigo|kerato[sz]|basal|bazal|basalcell/i);
      }
    }
    assert.ok(c.patterns.every((id) => patterns.some((p) => p.id === id)));
  }
  assert.equal(diseases["cutaneous-melanoma"].status, "review required");
});

test("Focus and Atlas browser journey, independent of production routes", { timeout: 90000 }, async () => {
  const chrome = await launchChrome(process.env.CHROME_BIN || "chromium");
  let socket,
    id = 0;
  try {
    const tab = (await (await fetch(chrome.endpoint + "/json")).json()).find((t) => t.type === "page");
    socket = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((ok, no) => {
      socket.onopen = ok;
      socket.onerror = no;
    });
    const pending = new Map();
    socket.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (pending.has(m.id)) {
        pending.get(m.id)(m);
        pending.delete(m.id);
      }
    };
    function send(method, params = {}) {
      return new Promise((resolve) => {
        pending.set(++id, resolve);
        socket.send(JSON.stringify({ id, method, params }));
      });
    }
    async function run(expression) {
      const { result, error } = await send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      assert.ok(!error && !result?.exceptionDetails, JSON.stringify(error || result?.exceptionDetails));
      return result.result.value;
    }
    const check = async (expr) => assert.ok(await run("Boolean(" + expr + ")"), expr);
    const click = (selector) => run("document.querySelector(" + JSON.stringify(selector) + ").click()");
    async function ready(expr) {
      for (let i = 0; i < 100; i++) {
        if (await run("Boolean(" + expr + ")")) return;
        await new Promise((ok) => setTimeout(ok, 80));
      }
      assert.fail(expr);
    }
    await send("Page.enable");
    await send("Page.navigate", { url: pathToFileURL(path.join(__dirname, "index.html")).href });
    await ready('document.querySelector(".choice")');
    await check(
      '!document.querySelector("main a, .feedback, .discussion") && document.querySelector("form button.primary").disabled',
    );
    await click("[data-mode=compare]");
    await click("[data-tool=zoomIn]");
    await check('[...document.querySelectorAll(".scale")].map(el=>el.textContent).join()==="150%,100%"');
    await click("[data-tool=lens]");
    await ready('document.querySelector(".glass:not([hidden])")');
    await click("[data-tool=fullscreen]");
    await check('document.querySelector("dialog[open] .expanded")');
    await click("dialog [data-tool=close]");
    await click(".choice input");
    await click("[data-value=mid]");
    await click("[data-action=save]");
    await click("form .primary");
    await check('document.querySelector(".verdict:not(.good)") && document.querySelector(".discussion a")');
    await click("[data-tool=annotation]");
    await check('document.querySelector(".roi:not([hidden])") && !document.querySelector(".plane svg")');
    await click("[data-action=read]");
    await check('document.querySelector("#histology") && document.querySelectorAll(".tile").length===3');
    await click("[data-p=atypical-pigment-network]");
    await click("dialog [data-action=jump]");
    await check(
      'document.querySelector(".viewer").dataset.image.endsWith("dermoscopy") && !document.querySelector("[data-mode=compare]")',
    );
    await click("[data-action=return]");
    await check(
      'document.querySelector("#result") && document.querySelector(".duo") && document.querySelector(".bookmark[aria-pressed=true]")',
    );
    await click("[data-action=next]");
    await check(
      'document.querySelector(".viewer").dataset.image.endsWith("clinical") && !document.querySelector("[data-mode=compare]")',
    );
    await click('.choice input[value="1"]');
    await click("form .primary");
    await click("[data-action=read]");
    await check('!document.querySelector("#histology") && document.querySelector("#reading")');
    await run("history.back()");
    await ready('document.querySelector(".verdict.good")');
    await send("Page.reload");
    await ready('document.querySelector(".verdict.good") && document.readyState==="complete"');
  } finally {
    socket?.close();
    await chrome.dispose();
  }
});
