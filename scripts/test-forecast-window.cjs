const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(process.env.APP_JS || path.join(__dirname, "../app.js"), "utf8");
const raw = fs.readFileSync(path.join(__dirname, "../weather/index.html"), "utf8");
assert.match(raw, /src="\/app\.js\?v=20261204-beijing-window"/);

const row = (Time, Riskrating = "4 4 4 4") => ({
  Time, Riskrating, WindDirect: "东北风", WindSpeedAvg: 5, WindSpeed: 8, WindWave: "0.5m", Vis: ">1000m",
});

function fixture(rows, issue = "2026年12月04日07时") {
  return { publishTime: issue, anchors: { "秀山东锚地": { PreciseForecastTime: issue, PreciseForecast: rows } } };
}

const dec4 = fixture([
  row("04日08时-11时"), row("04日11时-14时", "3 4 4 3"), row("04日14时-17时"),
  row("04日23时-05日02时"), row("05日02时-05时"),
]);

function node() {
  return {
    children: [], innerHTML: "", listeners: {}, classList: { toggle() {} },
    appendChild(child) { this.children.push(child); },
    addEventListener(type, callback) { this.listeners[type] = callback; },
    setAttribute() {},
  };
}

async function render(data, at, language = "zh", sourceUsesFetch = false) {
  const elements = new Map();
  const langButtons = ["zh", "en"].map(value => Object.assign(node(), { getAttribute: () => value }));
  const document = {
    documentElement: {},
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, node());
      return elements.get(id);
    },
    querySelectorAll: selector => selector === "[data-lang]" ? langButtons : [],
    createTextNode: value => String(value),
    createElement: () => Object.assign(node(), {
      appendChild(text) {
        this.children.push(text);
        if (typeof text === "string") this.innerHTML += text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      },
    }),
  };
  class FrozenDate extends Date { static now() { return Date.parse(at); } }
  vm.runInNewContext(source, {
    document, Date: FrozenDate,
    window: { __ANCHOR_DATA__: sourceUsesFetch ? undefined : data, setTimeout() {} },
    fetch: async () => ({ ok: true, json: async () => data }),
  });
  await new Promise(resolve => setImmediate(resolve));
  if (language === "en") langButtons[1].listeners.click();
  return elements.get("anchor-grid").children.at(-1).innerHTML;
}

const activeRows = html => [...html.matchAll(/<tr class="[^"]*\bcurrent-slot\b[^"]*"><td>([^<]*)/g)].map(m => m[1]);

test("archive example at Beijing 12:39 highlights the second row with its rating", async () => {
  const html = await render(dec4, "2026-12-04T04:39:00Z");
  assert.deepEqual(activeRows(html), ["04日11时-14时"]);
  assert.match(html, /当前 一般/);
  assert.match(html, /时段（北京时间）/);
});

test("14:00 exactly switches to the window starting at 14:00", async () => {
  const html = await render(dec4, "2026-12-04T06:00:00Z", "zh", true);
  assert.deepEqual(activeRows(html), ["04日14时-17时"]);
});

test("overnight window includes 01:59 but not 02:00", async () => {
  assert.deepEqual(activeRows(await render(dec4, "2026-12-04T17:59:00Z")), ["04日23时-05日02时"]);
  assert.deepEqual(activeRows(await render(dec4, "2026-12-04T18:00:00Z")), ["05日02时-05时"]);
});

test("cross-year 31st–1st overnight window uses the issued year and month", async () => {
  const d = fixture([row("31日20时-01日02时"), row("01日02时-08时")], "2026年12月31日17时");
  assert.deepEqual(activeRows(await render(d, "2026-12-31T17:59:00Z")), ["31日20时-01日02时"]);
  assert.deepEqual(activeRows(await render(d, "2026-12-31T18:00:00Z")), ["01日02时-08时"]);
});

test("gaps, empty rows, invalid issuance and stale months never show a current rating", async () => {
  for (const [data, at] of [
    [dec4, "2026-12-04T10:00:00Z"], [dec4, "2027-01-04T04:39:00Z"],
    [fixture([]), "2026-12-04T04:39:00Z"],
    [fixture([row("04日11时-14时")], "2026年13月04日07时"), "2026-12-04T04:39:00Z"],
  ]) {
    const html = await render(data, at);
    assert.deepEqual(activeRows(html), []);
    assert.match(html, /暂无覆盖当前时刻的预报/);
    assert.doesNotMatch(html, /当前 (适宜|一般|较差|恶劣)/);
  }
});

test("English switch preserves the selected row and labels the time zone", async () => {
  const html = await render(dec4, "2026-12-04T04:39:00Z", "en");
  assert.deepEqual(activeRows(html), ["4th 11:00-14:00"]);
  assert.match(html, /Period \(Beijing time\)/);
});
