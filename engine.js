// Small helpers, and the parts that run the learner's code.
const el = (id) => document.getElementById(id);
const make = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
const para = (text, cls) => { const n = make("p", cls); n.textContent = text; return n; };
const icon = (name, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${name}"/></svg>`;

// ---------- Running JavaScript, in a worker so an endless loop can't freeze the page ----------
const WORKER = `
const show = (v) => typeof v === "string" ? v : typeof v === "function" ? "[function]" :
  (v && typeof v === "object") ? JSON.stringify(v) : String(v);
function run(source, test, rerun) {
  const logs = [];
  const add = (...a) => { if (logs.length < 200) logs.push(a.map(show).join(" ")); };
  const con = { log: add, info: add, warn: add, error: add };
  const value = new Function("console", "logs", "source", "rerun",
    source + "\\n;return (function () {" + test + "\\n})();")(con, logs, source, rerun);
  return { logs, value };
}
onmessage = ({ data }) => {
  let logs = [];
  try { logs = run(data.source, "").logs; }
  catch (e) { postMessage({ logs, error: e.name + ": " + e.message }); return; }
  try {
    const value = run(data.source, data.test, (s) => run(s, "").logs).value;
    postMessage({ logs, value });
  } catch (e) { postMessage({ logs, error: e.name + ": " + e.message }); }
};`;

function runJs(lesson, source) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" }));
    const worker = new Worker(url);
    const end = (r) => { clearTimeout(timer); worker.terminate(); URL.revokeObjectURL(url); resolve(r); };
    const timer = setTimeout(() => end({ logs: [], error: "Timeout" }), 3000);
    worker.onmessage = (e) => end(e.data);
    worker.onerror = (e) => end({ logs: [], error: e.message || "Error" });
    worker.postMessage({ source, test: lesson.check });
  });
}

// ---------- Running React ----------
class Catch extends React.Component {
  constructor(p) { super(p); this.state = { bad: false }; }
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch(e) { this.props.onError(e); }
  render() { return this.state.bad ? null : this.props.children; }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// The learner's React: clicks and typing report their real error, even when the game is opened as a file
function learnerReact(onError) {
  return { ...React, createElement(type, props, ...kids) {
    if (typeof type === "string" && props) {
      props = { ...props };
      for (const k of Object.keys(props)) if (/^on[A-Z]/.test(k) && typeof props[k] === "function") {
        const act = props[k];
        props[k] = (...a) => { try { return act(...a); } catch (e) { onError(e); } };
      }
    }
    return React.createElement(type, props, ...kids);
  } };
}

function compile(source, onLog, onError, api, watcher) {
  const { code } = Babel.transform(source, {
    filename: "App.jsx",
    presets: [["react", { runtime: "classic" }]],
    plugins: ["transform-modules-commonjs"]
  });
  const log = (...a) => onLog(a.map((v) => (typeof v === "string" ? v : JSON.stringify(v) ?? String(v))).join(" "));
  const con = { log, info: log, warn: log, error: log };
  const exports = {}, React = learnerReact(onError);
  const require = (name) => {
    if (name === "react") return React;
    throw new Error(`"${name}" is not available here`);
  };
  const App = new Function("React", "require", "exports", "console", "db", "fetch", "__w",
    code + "\n;return typeof App !== 'undefined' ? App : exports.default;")(React, require, exports, con, api.db, api.fetch, watcher);
  if (typeof App !== "function") throw new Error("NoApp");
  return App;
}

function mount(source, host, onLog, onError, api, watcher) {
  const App = compile(source, onLog, onError, api, watcher);
  const root = ReactDOM.createRoot(host);
  root.render(React.createElement(Catch, { onError }, React.createElement(App)));
  return root;
}

let liveRoot = null;
let onLiveError = null;
window.addEventListener("error", (e) => { if (onLiveError) onLiveError(e.error || e); });

function clearPreview() {
  if (liveRoot) { liveRoot.unmount(); liveRoot = null; }
  onLiveError = null;
  el("preview").replaceChildren();
}

async function runReact(lesson, source, example) {
  const host = document.createElement("div");
  el("lab").append(host);
  const logs = [];
  const world = await reactWorld(lesson, example), slow = lesson.setup ? 80 : 30;
  let error = null, root = null, value;
  const fail = (e) => { error = error || e; };
  onLiveError = fail;
  try {
    root = mount(source, host, (m) => logs.push(m), fail, world.api);
    await wait(slow);
    if (!error) {
      const setText = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      value = example ? true : await lesson.check({
        q: world.api.db, calls: world.calls, wait,
        host, logs, source,
        $: (s) => host.querySelector(s),
        $$: (s) => [...host.querySelectorAll(s)],
        click: async (n) => { n.click(); await wait(slow); },
        type: async (n, text) => { setText.call(n, text); n.dispatchEvent(new Event("input", { bubbles: true })); await wait(30); }
      });
    }
  } catch (e) { fail(e); }
  onLiveError = null;
  if (root) root.unmount();
  host.remove();
  return { value, error: error && `${error.name || "Error"}: ${error.message || error}` };
}

// ---------- Errors in plain words ----------
function explain(raw) {
  const line = (raw.match(/\((\d+):\d+\)/) || [])[1];
  const at = line ? ` Look near line ${line}.` : "";
  const missing = raw.match(/ReferenceError: (\w+) is not defined/) || raw.match(/ReferenceError: Cannot access '(\w+)'/);
  if (raw.startsWith("SQL: ") || /no such (table|column)|syntax error|constraint failed/.test(raw)) {
    const name = (raw.match(/no such \w+: (?:\w+\.)?(\w+)/) || [])[1], near = (raw.match(/near "([^"]*)"/) || [])[1];
    if (/DoubleQuotes/.test(raw)) return "Text in SQL needs single quotes, like 'Imus'. Change the double quotes.";
    if (/no such table/.test(raw)) return `There is no table named ${name}. Check the spelling.`;
    if (/no such column/.test(raw)) return `There is no column named ${name}. If it is text, put it in single quotes.`;
    if (/UNIQUE/.test(raw)) return "That value is already in the table, and the column allows it only once.";
    if (/NOT NULL/.test(raw)) return "One column can't be empty. Give it a value.";
    if (/incomplete input/.test(raw)) return "The SQL is not finished. Look for a missing word, value or bracket at the end.";
    if (/values for/.test(raw)) return "The number of values must match the number of columns.";
    if (near !== undefined) return `The database got confused near "${near}". Look at the word just before it. Is a comma or a word missing, or are the lines in the wrong order?`;
  }
  if (/NoAnswer/.test(raw)) return "The server got the request, but it never answered. Every path needs res.json( ), or next( ) in a guard.";
  if (/TwoAnswers/.test(raw)) return "The server answered the same request two times. Add return before the first answer, so the function stops there.";
  if (/There is no (database|server)|SQL inside db|Make the server first/.test(raw)) return raw.replace(/^\w+: /, "").replace(/;$/, "") + ".";
  if (/Cannot read propert/.test(raw)) return "The code reads a detail from something that is empty (undefined or null). Check that it exists first.";
  if (raw === "Timeout") return "Your code never stopped, so I stopped it. A loop may be repeating forever.";
  if (/NoApp/.test(raw)) return "I can't find a component named App. Keep the line: function App() {";
  if (missing && missing[1] === "useState") return 'useState is not ready yet. Add this as the first line: import { useState } from "react";';
  if (/React error #301/.test(raw)) return "The page keeps updating itself. Put the set function inside a click, like onClick={() => ...}.";
  if (/React error #31\b/.test(raw)) return "React can't show a whole object. Show one detail from it, like {book.title}.";
  if (missing) return `The code uses ${missing[1]}, but it doesn't exist yet. Check the spelling, or make it first. If it is text, put it in quotes.`;
  if (/Assignment to constant|is read-only|constant variable/.test(raw)) return "You can't change a const. Use let if the value needs to change.";
  if (/already been declared/.test(raw)) return "The same name was made twice. Use a new name, or remove one of them.";
  if (/Adjacent JSX/.test(raw)) return "A component can return only one outer element. Put everything inside one <div>." + at;
  if (/closing tag|Unterminated JSX/.test(raw)) return "A tag is not closed. Every opening tag needs a closing one, like <p> and </p>." + at;
  if (/Unterminated (string|template)|Invalid or unexpected token/.test(raw)) return "A quote or backtick is missing. Text needs one at the start and one at the end." + at;
  if (/missing \) after/.test(raw)) return "Something is missing inside the brackets. Look for a missing ) or a missing quote.";
  if (/Unexpected end of input/.test(raw)) return "Something is not closed. Look for a missing } or ).";
  if (/is not a function/.test(raw)) return "Something is being used like a function, but it isn't one. Check the spelling before the ( ).";
  if (/SyntaxError|Unexpected|Missing/.test(raw)) return "JavaScript can't read this code. Look for a missing bracket, comma or quote." + at;
  return "Something went wrong while running your code. Compare it with the example.";
}


// ---------- A tiny backend for the lessons: Express-like routes, a database, and helpers ----------
const text = (v) => (typeof v === "function" ? v() : v || "");
const kindOf = (l) => l.kind || (l.track === "sql" ? "sql" : l.track === "react" ? "react" : "js");

function makeBackend(SQL, seed) {
  let data = null, current = null, calls = 0;
  const sent = [], tests = [];
  const fresh = () => { if (SQL) { data = new SQL.Database(); if (seed) data.exec(seed); } };
  const db = (sql, values) => {
    if (!data) throw new Error("There is no database in this level");
    if (!String(sql || "").trim()) throw new Error("The SQL inside db( ) is empty");
    const st = data.prepare(sql), rows = [];
    try { st.bind((values || []).map((v) => (v === undefined ? null : v))); while (st.step()) rows.push(st.getAsObject()); } finally { st.free(); }
    return rows;
  };
  const params = (pattern, path) => {
    const a = pattern.split("/"), b = path.split("/"), out = {};
    if (a.length !== b.length) return null;
    for (let i = 0; i < a.length; i++) { if (a[i][0] === ":") out[a[i].slice(1)] = decodeURIComponent(b[i]); else if (a[i] !== b[i]) return null; }
    return out;
  };
  const express = () => {
    const routes = [], app = { routes };
    for (const m of ["get", "post", "put", "patch", "delete"]) app[m] = (path, ...fns) => { routes.push({ method: m.toUpperCase(), path, fns }); };
    app.use = (...fns) => { routes.push({ method: "*", fns: fns.filter((f) => typeof f === "function") }); };
    app.listen = () => {};
    current = app;
    return app;
  };
  express.json = () => (req, res, next) => next();
  const request = async (method, url, body, headers = {}) => {
    if (!current) throw new Error("Make the server first: const app = express();");
    const [path, query = ""] = url.split("?"), copy = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
    const req = { method, path, url, params: {}, query: Object.fromEntries(new URLSearchParams(query)), body: copy(body) || {}, headers: Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])), ip: headers.ip || "1.1.1.1" };
    let answer = null, code = 200, head = null;
    const res = {
      status(c) { code = c; return res; },
      json(v) { if (answer) throw new Error("TwoAnswers"); answer = { status: code, body: v === undefined ? null : copy(v) }; if (head) Object.defineProperty(answer, "headers", { value: head }); return res; },
      set(name, value) { head = { ...head, [name.toLowerCase()]: String(value) }; return res; },
      cookie(name, value, o = {}) { return res.set("set-cookie", `${name}=${value}${o.httpOnly ? "; HttpOnly" : ""}${o.secure ? "; Secure" : ""}`); },
      send(v) { return res.json(v); }, end() { return res.json(null); }
    };
    const line = [];
    for (const r of current.routes) {
      if (r.method === "*") line.push(...r.fns.map((f) => [f, null]));
      else if (r.method === method) { const p = params(r.path, path); if (p) line.push(...r.fns.map((f) => [f, p])); }
    }
    const go = async (i) => {
      if (i >= line.length) { if (!answer) answer = { status: 404, body: { error: `No route for ${method} ${path}` } }; return; }
      if (line[i][1]) req.params = line[i][1];
      let after = null;
      await line[i][0](req, res, () => { after = go(i + 1); return after; });
      if (after) await after;
    };
    await go(0);
    if (!answer) throw new Error(`NoAnswer ${method} ${path}`);
    return answer;
  };
  const fetch = async (url, o = {}) => {
    calls++;
    await new Promise((r) => setTimeout(r, 5));
    const r = await request((o.method || "GET").toUpperCase(), url, o.body ? JSON.parse(o.body) : undefined, o.headers);
    return { ok: r.status >= 200 && r.status < 300, status: r.status, json: async () => r.body };
  };
  const code = (s) => { let x = 7; for (const c of String(s) + "salt") x = (x * 31 + c.charCodeAt(0)) % 2147483647; return "$h$" + x.toString(36); };
  const show = (v) => (typeof v === "string" ? v : JSON.stringify(v));
  const api = {
    db, express, request, fetch,
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    hash: async (s) => code(s), compare: async (s, h) => code(s) === h,
    sendEmail: async (to) => { await new Promise((r) => setTimeout(r, 15)); sent.push(to); },
    process: { env: { PORT: "8080", DB_PASSWORD: "mango-secret", STAFF_TOKEN: "staff-7781" } },
    expect: (got) => ({ toBe(want) { if (!Object.is(got, want)) throw new Error(`expected ${show(want)}, but got ${show(got)}`); } }),
    test: (name, fn) => { try { fn(); tests.push({ name, ok: true }); api.print("PASS " + name); } catch (e) { tests.push({ name, ok: false }); api.print(`FAIL ${name}: ${e.message}`); } }
  };
  api.print = () => {};
  fresh();
  return { api, sent, tests, fresh, calls: () => calls, clearCalls: () => { calls = 0; } };
}

// The names a learner can use in backend lessons
const TOOLS = ["db", "express", "request", "fetch", "sleep", "hash", "compare", "sendEmail", "process", "expect", "test"];

const LIB_WORKER = () => `
var initSqlJsPromise, initSqlJs = ${initSqlJs.toString()};
const AsyncFunction = (async () => {}).constructor, TOOLS = ${JSON.stringify(TOOLS)};
${makeBackend.toString()}
const show = (v) => typeof v === "string" ? v : typeof v === "function" ? "[function]" : (v && typeof v === "object") ? JSON.stringify(v) : String(v);
async function run(d, S, setup, test) {
  const logs = [], add = (...a) => { if (logs.length < 200) logs.push(a.map(show).join(" ")); };
  const con = { log: add, info: add, warn: add, error: add }, e = makeBackend(S, d.seed);
  e.api.print = add;
  const again = async (code) => (await run(d, S, code, "")).tests;
  const f = new AsyncFunction("console", "logs", "source", "__e", "__again", ...TOOLS, setup + "\\n;__e.fresh();logs.length = 0;\\n" + d.source + "\\n;" + test);
  const value = await f(con, logs, d.source, e, again, ...TOOLS.map((n) => e.api[n]));
  return { logs, value, tests: e.tests };
}
onmessage = async ({ data }) => {
  let logs = [];
  try {
    const S = data.sql ? await initSqlJs() : null;
    postMessage({ ready: true });
    logs = (await run(data, S, data.setup, "")).logs;
    postMessage({ logs, value: (await run(data, S, data.setup, data.test)).value });
  } catch (e) { postMessage({ logs, error: (e.name || "Error") + ": " + (e.message || e) }); }
};`;

let libUrl = null;
function runLib(l, source, example) {
  if (!libUrl) libUrl = URL.createObjectURL(new Blob([LIB_WORKER()], { type: "text/javascript" }));
  const seed = text(example && l.exampleSeed !== undefined ? l.exampleSeed : l.seed);
  const pick = (l.pick || []).map((n) => `${n}: typeof ${n} === "undefined" ? undefined : ${n}`).concat(l.extra || []).join(", ");
  const test = example ? "return true;" : typeof l.check === "string" ? l.check
    : `return await (${l.check.toString()})({ logs, source, request, db, process, sent: __e.sent, tests: __e.tests, again: __again, pick: { ${(l.pick || []).length ? pick : ""} }, ${l.extra || ""} });`;
  return new Promise((resolve) => {
    const worker = new Worker(libUrl);
    let timer = 0;
    const end = (r) => { clearTimeout(timer); worker.terminate(); resolve(r); };
    const limit = (ms) => { clearTimeout(timer); timer = setTimeout(() => end({ logs: [], error: "Timeout" }), ms); };
    limit(20000); // Loading the database can be slow on an old phone
    worker.onmessage = (e) => (e.data.ready ? limit(4000) : end(e.data));
    worker.onerror = (e) => end({ logs: [], error: e.message || "Error" });
    worker.postMessage({ source, seed, sql: l.seed !== undefined, setup: text(example ? l.setup : l.setupTask || l.setup), test });
  });
}

// ---------- Running SQL ----------
let sqlLib = null;
const openSql = () => sqlLib || (sqlLib = initSqlJs());

function tablesIn(data) {
  const names = data.exec("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY rowid");
  return (names.length ? names[0].values : []).map(([name]) => {
    const st = data.prepare(`SELECT * FROM "${name}"`), rows = [];
    const cols = st.getColumnNames();
    while (st.step()) rows.push(st.get());
    st.free();
    return { name, cols, rows };
  });
}

async function runSql(l, source, example) {
  const SQL = await openSql(), seed = text(example && l.exampleSeed !== undefined ? l.exampleSeed : l.seed);
  const open = (more) => { const d = new SQL.Database(); if (seed) d.exec(seed); if (more) d.exec(more); return d; };
  const last = (sets) => sets[sets.length - 1] || { columns: [], values: [] };
  try {
    if (/"/.test(source)) throw new Error("DoubleQuotes");
    const data = open(), sets = data.exec(source), end = last(sets);
    const shown = sets.length ? sets.map((s) => ({ name: "", cols: s.columns, rows: s.values })) : tablesIn(data);
    const q = (sql, v) => { const st = data.prepare(sql), rows = []; try { st.bind(v || []); while (st.step()) rows.push(st.getAsObject()); } finally { st.free(); } return rows; };
    const value = example ? true : l.check({ cols: end.columns, rows: end.values, q, source, again: (more) => last(open(more).exec(source)).values });
    return { logs: [], tables: shown, value };
  } catch (e) { return { logs: [], error: `SQL: ${e.message || e}` }; }
}

function drawTable({ name, cols, rows }) {
  const wrap = make("div", "table"), t = make("table");
  if (name) { const c = make("caption"); c.textContent = name; t.append(c); }
  const line = (cells, tag) => { const tr = make("tr"); cells.forEach((v) => { const n = make(tag); n.textContent = v === null ? "(empty)" : v; tr.append(n); }); return tr; };
  t.append(line(cols, "th"), ...rows.map((r) => line(r, "td")));
  wrap.append(t); wrap.tabIndex = 0;
  return wrap;
}

// ---------- Showing HTML in its own small page. Scripts never run there. ----------
function openPage(source, host) {
  return new Promise((resolve) => {
    const f = make("iframe");
    f.setAttribute("sandbox", "allow-same-origin"); f.title = "Your page";
    f.onload = () => resolve(f);
    f.srcdoc = `<!doctype html><meta name="viewport" content="width=device-width"><style>body{font:16px/1.5 system-ui,sans-serif;margin:16px;color:#16202e}</style>${source}`;
    host.append(f);
  });
}

async function runHtml(l, source) {
  const f = await openPage(source, el("lab"));
  f.style.cssText = "width:900px;height:600px;border:0";
  await wait(30);
  try {
    const doc = f.contentDocument, $ = (s) => doc.querySelector(s);
    const value = await l.check({
      source, $, $$: (s) => [...doc.querySelectorAll(s)], text: (s) => { const n = $(s); return n ? n.textContent.trim() : ""; },
      css: (n, p) => f.contentWindow.getComputedStyle(n).getPropertyValue(p), width: async (w) => { f.style.width = w + "px"; await wait(60); }
    });
    return { logs: [], value };
  } catch (e) { return { logs: [], error: `${e.name}: ${e.message}` }; }
  finally { f.remove(); }
}

// ---------- Practice Git: the commands work on pretend files ----------
function runGit(l, source, example) {
  const names = example ? ["index.html", "style.css"] : l.files;
  const branches = { main: [{ id: 0, message: "Start", files: [], made: "main" }] };
  let on = "main", changed = [...names], ready = [], id = 1;
  const logs = [], g = { log: (b) => branches[b], pushed: 0 };
  const stop = (m) => { throw new Error(m); };
  try {
    for (const raw of source.split("\n")) {
      const s = raw.trim();
      if (!s || s[0] === "#") continue;
      const w = s.split(/\s+/);
      if (w[0] !== "git") stop(`Every command starts with git. Check this line: ${s}`);
      if (w[1] === "status") logs.push(changed.length ? `Changed: ${changed.join(", ")}` : "Nothing changed");
      else if (w[1] === "add") {
        const pick = w[2] === "." ? [...changed] : w.slice(2);
        if (!pick.length) stop("Tell Git what to add: a file name, or a dot for all files.");
        for (const n of pick) if (!changed.includes(n)) stop(`I can't find a changed file named ${n}.`);
        changed = changed.filter((n) => !pick.includes(n)); ready.push(...pick);
        logs.push(`Ready to save: ${ready.join(", ")}`);
      } else if (w[1] === "commit") {
        const m = s.match(/-m\s+(["'])(.+)\1$/);
        if (!m) stop("Add a message in quotes, like git commit -m \"Add menu\"");
        if (!ready.length) stop("Nothing is ready to save. Use git add first.");
        branches[on].push({ id: id++, message: m[2], files: ready, made: on }); ready = [];
        logs.push(`Saved on ${on}: ${m[2]}`);
      } else if (w[1] === "switch" || w[1] === "checkout") {
        const create = w[2] === "-c" || w[2] === "-b", name = create ? w[3] : w[2];
        if (!name) stop("Write the name of the branch.");
        if (create) { if (branches[name]) stop(`The branch ${name} already exists.`); branches[name] = [...branches[on]]; on = name; logs.push(`New branch: ${name}`); }
        else { if (!branches[name]) stop(`There is no branch named ${name}. Use -c to make a new one.`); on = name; logs.push(`Now on: ${name}`); }
      } else if (w[1] === "merge") {
        const from = branches[w[2]];
        if (!from) stop(`There is no branch named ${w[2] || "?"}.`);
        for (const c of from) if (!branches[on].some((x) => x.id === c.id)) branches[on].push(c);
        logs.push(`Merged ${w[2]} into ${on}`);
      } else if (w[1] === "push") { if (on === "main") g.pushed = branches.main.length; logs.push(`Sent ${on} to GitHub`); }
      else stop(`This practice Git doesn't know "git ${w[1] || ""}". Check the spelling.`);
    }
    return { logs, value: example ? true : l.check(g) };
  } catch (e) { return { logs, value: e.message }; }
}

// ---------- React with a backend behind it ----------
async function reactWorld(l, example) {
  const seed = text(example && l.exampleSeed !== undefined ? l.exampleSeed : l.seed), setup = text(l.setup);
  if (!seed && !setup) return { api: { db: () => { throw new Error("There is no database in this level"); }, fetch: async () => { throw new Error("There is no server in this level"); } }, calls: () => 0 };
  const w = makeBackend(seed ? await openSql() : null, seed);
  if (setup) {
    const quiet = { log() {}, info() {}, warn() {}, error() {} }, Async = (async () => {}).constructor;
    await new Async("console", ...TOOLS, setup)(quiet, ...TOOLS.map((n) => w.api[n]));
    w.fresh(); // Test calls in saved code should not leave rows behind
    w.clearCalls();
  }
  return w;
}

function runLevel(l, source, example) {
  const k = kindOf(l);
  if (l.ts) { // Take the types away before running, and give the check the text as it was written
    const written = source;
    source = Babel.transform(source, { filename: "app.ts", presets: ["typescript"] }).code;
    l = { ...l, check: `const written = ${JSON.stringify(written)};${l.check}` };
  }
  if (k === "react") return runReact(l, source, example);
  if (k === "sql") return runSql(l, source, example);
  if (k === "html") return example ? Promise.resolve({ logs: [], value: true }) : runHtml(l, source);
  if (k === "git") return Promise.resolve(l.world && !example ? runGitHub(l, source) : runGit(l, source, example));
  if (l.lib || l.seed !== undefined) return runLib(l, source, example);
  return runJs(example ? { check: "return true;" } : l, source);
}

// ---------- Colors for code ----------
const WORDS = {
  js: /^(const|let|function|return|if|else|for|of|while|async|await|try|catch|throw|new|import|from|export|true|false|null|undefined|typeof|type|interface|string|number|boolean)$/,
  sql: /^(SELECT|FROM|WHERE|AND|OR|ORDER|BY|DESC|ASC|LIMIT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|NOT|NULL|UNIQUE|JOIN|ON|GROUP|COUNT|SUM|AVG|MAX|MIN|INTEGER|TEXT|LEFT|HAVING|CASE|WHEN|THEN|ELSE|END|AS|DISTINCT|IN)$/i,
  git: /^(git|gh|cd|echo|init|clone|status|log|add|commit|switch|branch|merge|remote|fetch|pull|push|restore|revert|reset|stash|pop|rm|pr|create)$/
};
const safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function color(code, kind) {
  const words = kind === "sql" ? WORDS.sql : kind === "git" ? WORDS.git : WORDS.js;
  const note = kind === "sql" ? "--[^\\n]*" : kind === "git" ? "#[^\\n]*" : kind === "html" ? "<!--[\\s\\S]*?-->|/\\*[\\s\\S]*?\\*/" : "\\/\\/[^\\n]*";
  const tag = kind === "html" || kind === "react" ? "|(<\\/?[A-Za-z][\\w]*|\\/?>)" : "|(\\b\\B)";
  const re = new RegExp(`(${note})|("[^"\\n]*"?|'[^'\\n]*'?|\`[^\`]*\`?)${tag}|([A-Za-z_$][\\w$]*)|(\\d+(?:\\.\\d+)?)`, "g");
  let out = "", at = 0, m;
  while ((m = re.exec(code))) {
    if (!m[0]) { re.lastIndex++; continue; }
    out += safe(code.slice(at, m.index));
    const c = m[1] ? "c" : m[2] ? "s" : m[3] ? "t" : m[4] ? (kind !== "html" && words.test(m[4]) ? "k" : "") : "n";
    out += c ? `<i class="${c}">${safe(m[0])}</i>` : safe(m[0]);
    at = m.index + m[0].length;
  }
  return out + safe(code.slice(at));
}
