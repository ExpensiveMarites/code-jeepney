// "Watch my code": runs the learner's own code one line at a time.
// 1. addMarks puts small calls to __w between the lines.  2. A worker runs that code and writes down every step.  3. The page shows the steps.

const canWatch = (l) => kindOf(l) === "react" || (kindOf(l) === "js" && (l.track === "js" || l.track === "solo"));
const MOST_STEPS = 300;

function addMarks(source, ts, react) {
  const text = (n) => source.slice(n.start, n.end).replace(/\s+/g, " ");
  const plugin = ({ types: t }) => {
    const id = (n) => t.identifier(n), num = (n) => t.numericLiteral(n), str = (s) => (s ? t.stringLiteral(s) : t.nullLiteral());
    const mark = (name, ...a) => t.callExpression(t.memberExpression(id("__w"), id(name)), a);
    const later = (n) => t.arrowFunctionExpression([], n);
    const lineOf = (n) => n.loc.start.line;
    const block = (n) => (t.isBlockStatement(n) ? n : t.blockStatement([n]));
    const nameOf = (p) => (p.node.id && p.node.id.name) || (p.parentPath.isVariableDeclarator() && p.parent.id.name) || (react && reactName(p)) || null;
    // onClick={() => ...} is called "onClick", and the function inside useEffect is called "useEffect"
    const reactName = ({ parentPath: up }) => (up.isJSXExpressionContainer() && up.parentPath.isJSXAttribute() && /^on[A-Z]/.test(up.parent.name.name) ? up.parent.name.name : up.isCallExpression() && up.node.callee.name === "useEffect" ? "useEffect" : null);
    // Every variable that this place can see. "out" means that it lives outside of this function.
    const seen = (scope) => {
      const mine = scope.getFunctionParent(), all = scope.getAllBindings();
      return t.arrayExpression(Object.keys(all).map((n) => t.arrayExpression([str(n), later(id(n)), t.booleanLiteral(!!mine && all[n].scope.getFunctionParent() !== mine)])));
    };
    const inside = (p) => { const f = p.getFunctionParent(); return f ? nameOf(f) || "the small function" : ""; };
    return { visitor: { Program(program) {
      const work = [], heads = new Map(), marks = new Map();
      let count = 0;
      program.traverse({ // { } around one-line ifs and loops, so there is room for the marks
        IfStatement({ node: n }) { n.consequent = block(n.consequent); if (n.alternate && !t.isIfStatement(n.alternate)) n.alternate = block(n.alternate); },
        Loop({ node: n }) { n.body = block(n.body); }
      });
      program.scope.crawl();
      const isMine = (name, scope) => { const b = scope.getBinding(name), n = b && b.path.node; return !!n && (t.isFunctionDeclaration(n) || (t.isVariableDeclarator(n) && t.isFunction(n.init))); };
      const calls = (p) => {
        let found = null;
        p.traverse({ Function(q) { q.skip(); }, CallExpression({ node: n, scope }) { if (!found && t.isIdentifier(n.callee) && isMine(n.callee.name, scope)) found = n.callee.name; } });
        return found;
      };
      program.traverse({
        Statement(p) {
          const n = p.node;
          if (!n.loc || !(t.isProgram(p.parent) || t.isBlockStatement(p.parent)) || p.listKey !== "body" || t.isBlockStatement(n) || /^(TS|Import|Export|Empty)/.test(n.type)) return;
          const vars = seen(p.scope), at = num(lineOf(n)), here = str(inside(p));
          if (t.isFunctionDeclaration(n)) { marks.set(n, { after: mark("ready", at, str(n.id.name), here, vars) }); return; }
          const simple = t.isVariableDeclaration(n) || t.isExpressionStatement(n), needs = simple || t.isReturnStatement(n) ? calls(p) : null;
          let root = null, sure = false;
          if (t.isExpressionStatement(n)) {
            let e = t.isAwaitExpression(n.expression) ? n.expression.argument : n.expression;
            sure = t.isAssignmentExpression(e) || t.isUpdateExpression(e);
            e = t.isAssignmentExpression(e) ? e.left : t.isUpdateExpression(e) ? e.argument : t.isCallExpression(e) ? e.callee : e;
            while (t.isMemberExpression(e) || t.isCallExpression(e)) e = t.isCallExpression(e) ? e.callee : e.object;
            if (t.isIdentifier(e) && p.scope.getBinding(e.name)) root = e.name;
          }
          const look = root ? later(id(root)) : t.nullLiteral(), old = `__p${count++}`;
          marks.set(n, {
            before: t.variableDeclaration("const", [t.variableDeclarator(id(old), mark("before", at, str(needs), look, here, vars))]),
            after: !simple ? null : t.isVariableDeclaration(n)
              ? mark("made", at, t.arrayExpression(Object.keys(t.getBindingIdentifiers(n)).map(str)), here, vars)
              : mark("did", at, str(root), t.booleanLiteral(sure), id(old), look, here, vars)
          });
        },
        ReturnStatement(p) { const n = p.node, a = [num(lineOf(n)), str(inside(p))], v = seen(p.scope); work.push(() => { n.argument = mark("gives", ...a, n.argument || id("undefined"), v); }); },
        ThrowStatement(p) { const n = p.node, a = [num(lineOf(n)), str(inside(p))], v = seen(p.scope); work.push(() => { n.argument = mark("throws", ...a, n.argument, v); }); },
        "IfStatement|WhileStatement|DoWhileStatement|ForStatement"(p) {
          const n = p.node; if (!n.test) return;
          const kind = !t.isIfStatement(n) ? "loop" : n.alternate ? "else" : "if", a = [num(lineOf(n.test)), str(kind), str(text(n.test))], v = seen(t.isForStatement(n) ? p.get("body").scope : p.scope), here = str(inside(p));
          work.push(() => { n.test = mark("asks", ...a, n.test, here, v); });
        },
        "ForOfStatement|ForInStatement"(p) { heads.set(p.node.body, mark("next", num(lineOf(p.node)), t.arrayExpression(Object.keys(t.getBindingIdentifiers(p.node.left)).map(str)), str(inside(p)), seen(p.get("body").scope))); },
        Function(p) {
          const n = p.node; if (!n.loc) return;
          const names = t.arrayExpression(Object.keys(t.getBindingIdentifiers(n.params)).map(str)), at = num(lineOf(n)), name = str(nameOf(p) || "the small function"), v = seen(p.scope);
          if (t.isBlockStatement(n.body)) heads.set(n.body, mark("starts", at, name, names, v));
          else { const line = mark("at", num(lineOf(n.body))); work.push(() => { n.body = mark("short", line, name, names, n.body, v); }); }
        },
        // Only in React: remember the names in const [count, setCount], see each click, and ask about {open && ...}
        VariableDeclarator({ node: n }) {
          const c = react && t.isArrayPattern(n.id) && t.isCallExpression(n.init) && n.init.callee, hook = c && (c.name || (c.property && c.property.name));
          if (hook !== "useState" && hook !== "useReducer") return;
          const names = [0, 1].map((i) => str(n.id.elements[i] && n.id.elements[i].name));
          work.push(() => { n.init = mark("state", n.init, ...names, t.booleanLiteral(hook === "useReducer")); });
        },
        JSXExpressionContainer(p) {
          const n = p.node, e = n.expression, up = p.parent, here = str(inside(p)), v = seen(p.scope);
          if (t.isJSXAttribute(up) && /^on[A-Z]/.test(up.name.name)) {
            if (/^[a-z]/.test(p.parentPath.parent.name.name || "")) work.push(() => { n.expression = mark("on", num(lineOf(up)), str(up.name.name), n.expression, here, v); });
          } else if (t.isConditionalExpression(e)) { const a = [num(lineOf(e.test)), str("pick"), str(text(e.test))]; work.push(() => { e.test = mark("asks", ...a, e.test, here, v); }); }
          else if (t.isLogicalExpression(e, { operator: "&&" })) { const a = [num(lineOf(e.left)), str("show"), str(text(e.left))]; work.push(() => { e.left = mark("asks", ...a, e.left, here, v); }); }
        }
      });
      work.forEach((f) => f());
      t.traverseFast(program.node, (n) => {
        if (!t.isProgram(n) && !t.isBlockStatement(n)) return;
        n.body = n.body.flatMap((s) => { const m = marks.get(s); return m ? [m.before, s, m.after && t.expressionStatement(m.after)].filter(Boolean) : [s]; });
        if (heads.has(n)) n.body.unshift(t.expressionStatement(heads.get(n)));
      });
    } } };
  };
  return Babel.transform(source, { filename: ts ? "app.ts" : "app.js", presets: ts ? ["typescript"] : [], plugins: [plugin], sourceType: react ? "module" : "script", parserOpts: react ? { plugins: ["jsx"] } : { allowAwaitOutsideFunction: true } }).code;
}

// Writes down every step. The worker uses it for JavaScript, and watch-react.js uses it in the page.
function recorder(MOST, react) {
const logs = [];
let steps = [], told = 0, line = 1, full = false, ctx = ["", []];
const cut = (s) => s.length > 160 ? s.slice(0, 157) + "..." : s;
const isPart = (v) => v && typeof v === "object" && v.$$typeof;
const part = (v) => v.props ? "<" + (typeof v.type === "string" ? v.type : (v.type && v.type.name) || "") + ">" : /context/.test(String(v.$$typeof)) ? "a value to share" : "a component";
const json = (v) => JSON.stringify(v, (k, x) => isPart(x) ? part(x) : react && x instanceof Node ? "a part of the page" : x);
const show = (v) => {
  if (typeof v === "string") return cut(JSON.stringify(v));
  if (v === undefined) return "empty (undefined)";
  if (typeof v === "function") return "a function";
  if (v instanceof Promise) return "a promise (the value comes later)";
  if (v instanceof Error) return "the error " + JSON.stringify(v.message);
  if (v instanceof Set || v instanceof Map) return cut(JSON.stringify([...v]));
  if (isPart(v)) return part(v);
  if (react && v && v.nativeEvent) return "what you just did (" + v.type + ")";
  if (react && v instanceof Node) return "a part of the page";
  if (v && typeof v === "object") { try { return cut(json(v)); } catch { return "an object"; } }
  return String(v);
};
const read = (f) => { try { return f(); } catch { return read; } }; // Not made yet
const look = (vars) => vars.map(([name, f, out]) => [name, read(f), out]).filter(([, v]) => v !== read && typeof v !== "function").map(([name, v, out]) => ({ name, text: show(v), out }));
const tell = (names, vars) => names.map((n) => { const v = vars.find((x) => x[0] === n); return n + " is " + show(v && read(v[1])) + "."; }).join(" ");
function add(at, say, here, vars, more) {
  line = at; ctx = [here, vars];
  if (react && !react.room(steps)) return;
  if (full || steps.length >= MOST) { full = true; throw new Error("TooManySteps"); }
  steps.push({ line: at, say, here, vars: look(vars), logs: logs.length, ...(react && { page: react.picture() }), ...more }); told = logs.length;
}
const big = (name) => react && /^[A-Z]/.test(name); // A component
const w = {
  at(n) { line = n; return n; },
  ready(at, name, here, vars) { add(at, name + (big(name) ? " is ready. React will run it." : " is ready. It waits until you call it."), here, vars); },
  before(at, needs, root, here, vars) { line = at; ctx = [here, vars]; if (needs) add(at, "This line needs " + needs + ", so it goes there first.", here, vars); return root ? show(read(root)) : ""; },
  made(at, names, here, vars) { if (react && react.made(at, names, here, vars)) return; const v = names.length === 1 && read(vars.find((x) => x[0] === names[0])[1]); add(at, typeof v === "function" ? names[0] + " is ready. It waits until you call it." : tell(names, vars), here, vars); },
  did(at, root, sure, old, f, here, vars) {
    const now = root ? show(read(f)) : "", fresh = logs.slice(told);
    if (react && !fresh.length && typeof read(f) === "function") { if (root === "useEffect") add(at, "useEffect waits. React draws the page first.", here, vars); return; }
    add(at, fresh.length ? "Your code shows: " + fresh.join(" / ") : root && now !== old ? root + " is now " + now + "." : sure && root ? root + " is still " + now + "." : "This line is done.", here, vars);
  },
  asks(at, kind, text, value, here, vars) {
    const end = kind === "show" ? (value ? "Yes, so this part is on the page." : "No, so this part is not on the page.") : kind === "pick" ? (value ? "Yes, so it uses the first one, after the ?." : "No, so it uses the second one, after the :.") : kind === "loop" ? (value ? "Yes, so the loop goes around." : "No, so the loop ends.") : value ? "Yes, so it goes inside." : kind === "else" ? "No, so it goes to else." : "No, so it skips this part.";
    add(at, text + "? " + end, here, vars, { ask: text, yes: !!value }); return value;
  },
  next(at, names, here, vars) { add(at, "Next one in the list. " + tell(names, vars), here, vars); },
  starts(at, name, names, vars) { add(at, (name === "the small function" ? "The small function" : name) + (big(name) && react.again(name) ? " runs again, to see what changed. " : " starts. ") + tell(names, vars), name, vars); },
  gives(at, name, value, vars) { if (big(name)) { add(at, name + (value ? " gives React " + show(value) + ", so React knows what to draw." : " gives React nothing to draw."), name, vars); return value; } add(at, name === "the small function" ? "It gives back " + show(value) + "." : name ? name + " gives back " + show(value) + "." : "It stops here.", name, vars); return value; },
  short(at, name, names, value, vars) { if (react && value === undefined) return value; add(at, tell(names, vars) + (names.length ? " " : "") + (name === "the small function" ? "It" : name) + " gives back " + show(value) + ".", name, vars); return value; },
  throws(at, name, value, vars) { add(at, "Something is wrong here, so it throws " + show(value) + ".", name, vars); return value; }
};
return { w, add, show, logs, get steps() { return steps; }, get line() { return line; }, get full() { return full; }, get ctx() { return ctx; }, fresh() { steps = []; } };
}

const WATCHER = `
${recorder}
const rec = recorder(${MOST_STEPS}), logs = rec.logs, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const print = (v) => typeof v === "string" ? v : typeof v === "function" ? "[function]" : v && typeof v === "object" ? JSON.stringify(v) : String(v);
const log = (...a) => { if (logs.length < 200) logs.push(a.map(print).join(" ")); };
const send = (error) => postMessage({ steps: rec.steps, logs, line: rec.line, full: rec.full, error });
self.onunhandledrejection = (e) => e.preventDefault();
onmessage = async ({ data }) => {
  try {
    const Async = (async () => {}).constructor;
    await new Async("__w", "console", "sleep", data)(rec.w, { log, info: log, warn: log, error: log }, sleep);
    send();
  } catch (e) { send(e && e.name ? e.name + ": " + e.message : String(e)); }
};`;

function recordSteps(source, ts) {
  const code = addMarks(source, ts);
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([WATCHER], { type: "text/javascript" })), worker = new Worker(url);
    const end = (r) => { clearTimeout(timer); worker.terminate(); URL.revokeObjectURL(url); resolve(r); };
    const timer = setTimeout(() => end({ steps: [], logs: [], error: "Timeout" }), 4000);
    worker.onmessage = (e) => end(e.data);
    worker.onerror = (e) => end({ steps: [], logs: [], error: e.message || "Error" });
    worker.postMessage(code);
  });
}

// ---------- What the learner sees ----------
let seenRun = null, seenAt = 0, watchNo = 0;
function hideWatch() { watchNo++; if (seenRun && seenRun.stop) seenRun.stop(); seenRun = null; el("watch").hidden = true; }

function drawCode(source, kind) {
  el("v-code").replaceChildren(...source.split("\n").map((text, i) => { const row = make("div", "v-row"), n = make("span", "v-n"), c = make("span"); n.textContent = i + 1; c.innerHTML = color(text, kind) || " "; row.append(n, c); return row; }));
}

async function watchCode() {
  const l = LESSONS[now], source = el("editor").value;
  hideWatch();
  const mine = watchNo, react = kindOf(l) === "react";
  el("v-page").hidden = !react; el("v-next").textContent = react ? "Next step" : "Next line";
  drawCode(source, react ? "react" : "js");
  if (react) { watchReact(l, source, () => mine === watchNo); return; }
  let r;
  try { r = await recordSteps(source, l.ts); } catch (e) { r = { steps: [], logs: [], error: `${e.name || "Error"}: ${e.message || e}` }; }
  if (mine !== watchNo) return;
  const last = r.steps[r.steps.length - 1], keep = { here: "", vars: last ? last.vars : [], logs: r.logs.length };
  if (r.full) r.steps.push({ ...keep, line: r.line, bad: true, say: `I stopped after ${MOST_STEPS} steps. If this is a loop, what should make it end?` });
  else if (r.error) r.steps.push({ ...keep, line: r.steps.length || r.line > 1 ? r.line : +(r.error.match(/\((\d+):\d+\)/) || [])[1] || 1, bad: true, say: "It stops here. " + explain(r.error) });
  else r.steps.push({ ...keep, line: 0, say: last ? "Finished! That was your whole code." : "There is nothing to watch yet. Write some code first." });
  // Guess at the first three different questions, and only watch after that
  const asked = new Set();
  for (const s of r.steps) if (s.ask && asked.size < 3 && !asked.has(s.line + s.ask)) { asked.add(s.line + s.ask); s.guess = true; }
  seenRun = r; seenAt = 0;
  openWatch();
}
function openWatch() {
  el("watch").hidden = false;
  drawWatch();
  el("watch").scrollIntoView({ block: "nearest" }); el("v-next").focus({ preventScroll: true });
}

function drawWatch(note) {
  const { steps, logs } = seenRun, s = steps[seenAt], before = steps[seenAt - 1], box = el("v-code"), hide = s.guess;
  [...box.children].forEach((row, i) => {
    const on = i + 1 === s.line;
    row.className = "v-row" + (on ? s.bad ? " on bad" : " on" : "");
    if (on) { row.firstChild.innerHTML = jeepSvg(); box.scrollTop = row.offsetTop - box.clientHeight / 2 + 14; } else row.firstChild.textContent = i + 1;
  });
  el("v-count").textContent = `Step ${seenAt + 1} of ${steps.length}`;
  el("v-say").textContent = hide ? s.question || `Guess first: is ${s.ask} true?` : (note ? note + " " : "") + s.say;
  el("v-guess").hidden = !hide;
  if (seenRun.draw) seenRun.draw(s, seenAt === steps.length - 1);
  const draw = (list) => list.map((v) => {
    const old = before && before.here === s.here && before.vars.find((x) => x.name === v.name), row = make("div", before && before.here === s.here && (!old || old.text !== v.text) ? "new" : ""), n = make("dt"), d = make("dd");
    n.textContent = v.name; d.textContent = v.text; row.append(n, d); return row;
  });
  const mine = s.vars.filter((v) => !v.out), out = s.vars.filter((v) => v.out);
  el("v-in-h").textContent = s.here ? `Inside ${s.here}` : "Your variables";
  el("v-in").replaceChildren(...(mine.length ? draw(mine) : [para("Nothing yet", "note")]));
  el("v-out-box").hidden = !out.length; el("v-out").replaceChildren(...draw(out));
  el("v-logs").textContent = logs.slice(0, s.logs).join("\n") || "Nothing yet";
  el("v-back").disabled = !seenAt; el("v-next").disabled = seenAt === steps.length - 1;
}
function guessed(yes) {
  const s = seenRun.steps[seenAt]; s.guess = false;
  drawWatch(yes === (s.question ? s.yes() : s.yes) ? "Tama!" : s.question ? "Not this time. Look at each step to see why." : "Not this time. Look at the values again."); el("v-next").focus({ preventScroll: true });
}
el("v-yes").onclick = () => guessed(true);
el("v-no").onclick = () => guessed(false);
el("v-back").onclick = () => { seenAt--; drawWatch(); if (!seenAt) el("v-next").focus({ preventScroll: true }); };
el("v-next").onclick = () => {
  const s = seenRun.steps[seenAt];
  if (s.guess) { s.guess = false; drawWatch(); return; }
  seenAt++; drawWatch(); if (el("v-next").disabled) el("v-back").focus({ preventScroll: true });
};
el("v-skip").onclick = () => { seenAt = seenRun.steps.length - 1; drawWatch(); };
el("v-close").onclick = () => { hideWatch(); el("watch-me").focus(); };
el("watch-me").onclick = watchCode;
