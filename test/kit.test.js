import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd());

function read(name) {
  return fs.readFileSync(path.join(ROOT, name), "utf8");
}

const html = read("index.html");
const css = read("kit.css");

test("index.html exists and contains all five kit sections", (t) => {
  for (const id of ["cover", "checklist", "medications", "questions", "followup", "summary"]) {
    assert.ok(html.includes(`id="${id}"`), `missing section #${id}`);
  }
});

test("index.html credits Asdale Dynamics, LLC", (t) => {
  assert.ok(html.includes("Asdale Dynamics, LLC"), "missing credit");
});

test("index.html contains education-only disclaimer (not medical advice)", (t) => {
  assert.ok(html.includes("Not medical advice"), "missing disclaimer");
  assert.ok(html.includes("Education only"), "missing education-only notice");
});

test("index.html states no account is needed", (t) => {
  assert.ok(/no account/i.test(html), "missing no-account statement");
});

test("kit.css exists with print media query", (t) => {
  assert.ok(/@media print/.test(css), "missing @media print in kit.css");
  assert.ok(/break-before: page/.test(css), "missing print page-break rule");
});

test("no stubs, TODOs, or placeholder content in source files", (t) => {
  for (const file of ["index.html", "kit.css", "kit.js"]) {
    const content = read(file);
    assert.ok(!/TODO|FIXME|PLACEHOLDER|Lorem ipsum|XXX/.test(content), `${file} contains placeholder content`);
  }
});

test("kit.css links and footer elements are well-formed", (t) => {
  assert.ok(html.includes('rel="stylesheet"'), "missing stylesheet link");
  assert.ok(html.includes('<script src="kit.js"></script>'), "missing kit.js script tag");
});

test("index.html includes a print button for kit.js to wire up", (t) => {
  assert.ok(html.includes('id="print-kit"'), "missing print button #print-kit");
  assert.ok(html.includes('<button'), "missing button element");
});

test("kit.js wires up the print button to window.print", (t) => {
  const js = read("kit.js");
  assert.ok(js.includes('getElementById("print-kit")'), "kit.js does not reference #print-kit");
  assert.ok(js.includes("window.print()"), "kit.js does not call window.print()");
  assert.ok(js.includes('@media print'), "kit.js does not hide the button when printing");
});
