"use strict";
const { spawn } = require("node:child_process");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const http = require("node:http");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
function get(url) {
  return new Promise((resolve, reject) => {
    const request = http.get(url, response => {
      let body = "";
      response.on("data", chunk => { body += chunk; });
      response.on("end", () => response.statusCode === 200 ? resolve(body) : reject(new Error(`HTTP ${response.statusCode}`)));
    });
    request.setTimeout(1000, () => request.destroy(new Error("Chrome readiness request timed out")));
    request.on("error", reject);
  });
}
async function retryStartup(start, attempts = 3) {
  const failures = [];
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    let session;
    try {
      session = await start(attempt);
      await session.ready();
      return session;
    } catch (error) {
      failures.push(`Attempt ${attempt}/${attempts}: ${error.message}`);
      if (session) await session.dispose();
    }
  }
  throw new Error(`Headless Chrome failed to start after ${attempts} attempts.\n${failures.join("\n")}`);
}
async function launchChrome(bin, { attempts = 3, startupTimeoutMs = 15000 } = {}) {
  return retryStartup(async () => {
    const profile = await fs.mkdtemp(path.join(os.tmpdir(), "docutis-ui-"));
    const browser = spawn(bin, ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage", "--no-first-run", "--disable-extensions", `--user-data-dir=${profile}`, "--remote-debugging-port=0", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "", spawnError = null;
    browser.on("error", error => { spawnError = error; });
    browser.stderr.on("data", chunk => { stderr = (stderr + chunk.toString()).slice(-4000); });
    let disposed = false;
    const session = {
      process: browser, endpoint: null,
      async ready() {
        const deadline = Date.now() + startupTimeoutMs;
        while (Date.now() < deadline) {
          if (spawnError || browser.exitCode !== null || browser.signalCode !== null) break;
          try {
            const port = Number((await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0]);
            if (Number.isInteger(port) && port > 0) {
              const endpoint = `http://127.0.0.1:${port}`;
              const version = JSON.parse(await get(endpoint + "/json/version"));
              if (version.webSocketDebuggerUrl) { session.endpoint = endpoint; return; }
            }
          } catch (error) { /* A running browser may still be starting. */ }
          await wait(100);
        }
        throw new Error(`${bin}, exit ${browser.exitCode}: ${spawnError?.message || stderr || "readiness deadline exceeded"}`);
      },
      async dispose() {
        if (disposed) return; disposed = true;
        if (browser.exitCode === null && browser.signalCode === null && !spawnError) {
          browser.kill();
          for (let i = 0; i < 10 && browser.exitCode === null && browser.signalCode === null; i += 1) await wait(100);
          if (browser.exitCode === null && browser.signalCode === null) browser.kill("SIGKILL");
        }
        await fs.rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      }
    };
    return session;
  }, attempts);
}
module.exports = { launchChrome, retryStartup };
