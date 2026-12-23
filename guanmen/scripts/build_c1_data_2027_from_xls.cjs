#!/usr/bin/env node

/** Build 2027 C1 V <= 1.5 kn windows from the supplied legacy workbook. */

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/build_c1_data_2027_from_xls.cjs <workbook.xls|xlsx>");
  process.exit(1);
}

const root = path.resolve(__dirname, "..");
const tempDir = fs.mkdtempSync(path.join(require("os").tmpdir(), "guanmen-xls-"));
const inputPath = path.resolve(input);
let xlsxPath = inputPath;

if (path.extname(inputPath).toLowerCase() === ".xls") {
  const soffice = "/Users/qianlingbo/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/override/soffice";
  execFileSync(soffice, ["--headless", "--convert-to", "xlsx", "--outdir", tempDir, inputPath], {
    stdio: "ignore",
  });
  xlsxPath = path.join(tempDir, `${path.basename(inputPath, ".xls")}.xlsx`);
}

const unzip = (entry) => execFileSync("unzip", ["-p", xlsxPath, entry], { encoding: "utf8" });
const sharedXml = unzip("xl/sharedStrings.xml");
const sharedStrings = [...sharedXml.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((match) =>
  [...match[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)]
    .map((part) => part[1])
    .join("")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#10;/g, "\n"),
);

function columnNumber(reference) {
  const letters = reference.match(/[A-Z]+/)[0];
  let number = 0;
  for (const letter of letters) number = number * 26 + letter.charCodeAt(0) - 64;
  return number;
}

function rowsForSheet(sheetNumber) {
  const xml = unzip(`xl/worksheets/sheet${sheetNumber}.xml`);
  const rows = [];
  for (const rowMatch of xml.matchAll(/<row\b[^>]*r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    for (const cellMatch of rowMatch[2].matchAll(/<c\b([^>]*)\/>|<c\b([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = cellMatch[1] || cellMatch[2] || "";
      const reference = (attrs.match(/\br="([A-Z]+\d+)"/) || [])[1];
      if (!reference) continue;
      const valueMatch = (cellMatch[3] || "").match(/<v>([\s\S]*?)<\/v>/);
      let value = valueMatch ? valueMatch[1] : "";
      if (/\bt="s"/.test(attrs) && value !== "") value = sharedStrings[Number(value)];
      cells[columnNumber(reference)] = value;
    }
    rows.push({ number: Number(rowMatch[1]), cells });
  }
  return rows;
}

function excelDate(serial) {
  const date = new Date(Date.UTC(1899, 11, 30) + Math.floor(serial) * 86400000);
  return date.toISOString().slice(0, 10);
}

function addDays(iso, offset) {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

function minutes(serial) {
  return Math.round((serial - Math.floor(serial)) * 1440);
}

const data = {};
for (let day = 0; day < 365; day += 1) data[addDays("2027-01-01", day)] = [];
let sourceIntervals = 0;
for (let sheet = 2; sheet <= 13; sheet += 1) {
  const month = sheet - 1;
  const daysInMonth = new Date(Date.UTC(2027, month, 0)).getUTCDate();
  for (const row of rowsForSheet(sheet)) {
    if (row.number < 6) continue;
    const dayOfMonth = Math.floor((row.number - 6) / 4) + 1;
    if (dayOfMonth > daysInMonth) continue;
    const start = Number(row.cells[16]); // P: V <= 1.5 kn start
    const end = Number(row.cells[17]); // Q: V <= 1.5 kn end
    if (!Number.isFinite(start) || !Number.isFinite(end)) continue;
    // A numeric zero in P:Q is a blank/no-window marker. A few legacy
    // direction-reversal rows store the two valid endpoints in reverse order.
    if (start === 0 || end === 0) continue;
    const normalizedEnd = end;
    const intervalStart = Math.min(start, normalizedEnd);
    const intervalEnd = Math.max(start, normalizedEnd);
    if (intervalEnd <= intervalStart) continue;
    const iso = `2027-${String(month).padStart(2, "0")}-${String(dayOfMonth).padStart(2, "0")}`;
    const dayStart = 46388 + Math.round((new Date(`${iso}T00:00:00Z`) - new Date("2027-01-01T00:00:00Z")) / 86400000);
    const dayEnd = dayStart + 1;
    const clippedStart = Math.max(intervalStart, dayStart);
    const clippedEnd = Math.min(intervalEnd, dayEnd);
    if (clippedEnd <= clippedStart) continue;
    data[iso].push([clippedStart === dayStart ? 0 : minutes(clippedStart), clippedEnd === dayEnd ? 1440 : minutes(clippedEnd)]);
    sourceIntervals += 1;
  }
}

for (const iso of Object.keys(data)) {
  data[iso].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const window of data[iso]) {
    const previous = merged[merged.length - 1];
    if (previous && window[0] <= previous[1]) previous[1] = Math.max(previous[1], window[1]);
    else merged.push(window);
  }
  data[iso] = merged.map(([start, end]) => [Math.max(0, start), Math.min(1440, end)]);
}

const missing = Object.entries(data).filter(([, windows]) => windows.length === 0);
if (missing.length) throw new Error(`Missing 2027 C1 windows for ${missing.length} dates: ${missing.map(([iso]) => iso).join(", ")}`);

const output = path.join(root, "c1-data-2027.js");
fs.writeFileSync(
  output,
  `// Generated from 2--2027年缓流预报表_马岙进港航道窄口处C1站.xls, V <= 1.5 kn (P:Q) column.\nwindow.C1_WINDOWS_2027=${JSON.stringify(data)};\n`,
);
console.log(`wrote ${output} (${Object.keys(data).length} days, ${sourceIntervals} source intervals)`);
console.log("2027-01-01", data["2027-01-01"]);
console.log("2027-09-01", data["2027-09-01"]);
