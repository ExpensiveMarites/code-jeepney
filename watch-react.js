// "Watch my code" for React. The learner's real page runs inside the panel.
// Each click starts a new list of steps: the click, the lines, the set function, the component again, and what changed on the page.

const TYPING = /^(text|search|email|number|password|tel|url|date|time|textarea)$/;

async function watchReact(l, source, still) {
  const host = el("v-live"), pageBox = el("v-page"), known = new WeakMap(), ran = new Set(), asked = new Set();
  const look = new MutationObserver(() => { checkPage(); refresh(); });
  let batch = { kind: "start" }, html = "", words = [], picture = document.createElement("div"), drawn = false;
  let busy = false, burst = 0, total = 0, clicks = 0, root = null, fresh = null, stopped = false;

  el("output").hidden = true; clearPreview();
  host.replaceChildren(); el("v-pic").replaceChildren();

  // ---------- The recorder asks these questions ----------
  const rec = recorder(Infinity, {
    room(steps) {
      if (!burst++) setTimeout(() => { burst = 0; });
      if (burst > 5000) throw new Error("TooManySteps");
      if (++total > 8000 && !stopped) { batch.error = "Repeats"; setTimeout(stop); }
      if (steps.length >= MOST_STEPS) { batch.full = true; return false; }
      checkPage();
      return true;
    },
    picture: () => picture, // Each step keeps the page as it was at that moment
    again: (name) => drawn && ran.has(name),
    made(at, names, here, vars) { // const [count, setCount] = useState(0)
      const f = fresh; fresh = null;
      if (!f || !names.includes(f.name)) return false;
      const now = rec.show(f.value);
      rec.add(at, f.old === undefined ? `React keeps ${f.name} for you. It starts as ${now}.` : f.old === now ? `React remembers ${f.name}. It is still ${now}.` : `React remembers the change. ${f.name} is now ${now}.`, here, vars);
      return true;
    }
  });
  const { w } = rec, starts = w.starts;
  w.starts = (at, name, ...a) => { starts(at, name, ...a); ran.add(name); };

  w.state = (pair, name, setName, reducer) => {
    const [value, set] = pair;
    let box = known.get(set);
    if (!box) {
      box = { old: undefined };
      box.set = (...a) => {
        const v = a[0], was = box.next, before = rec.show(was), after = rec.show(v), call = setName || "The set function", it = name || "the value";
        let say;
        if (reducer) say = `${call} sends ${after} to your reducer.`;
        else if (typeof v === "function") { say = `${call} gives React a small function. React uses it with the newest ${it}.`; box.unsure = true; }
        else if (!box.unsure && Object.is(v, was)) say = v && typeof v === "object" ? `${call} gives React the same ${Array.isArray(v) ? "list" : "object"} as before, so React thinks nothing changed. Make a new one with the three dots.` : `${call} gives React ${after}, the same value as before. Nothing changes.`;
        else say = (box.unsure || before.length + after.length > 90 ? `${call} asks React to change ${it} to ${after}.` : `${call} asks React to change ${it} from ${before} to ${after}.`) + " The page is not changed yet.";
        if (!reducer && typeof v !== "function") { box.next = v; box.unsure = false; batch.fact = `${it} is now ${after}.`; }
        rec.add(rec.line, say, ...rec.ctx);
        return set(...a);
      };
      known.set(set, box);
    }
    fresh = { name, value, old: box.old };
    box.old = rec.show(value); box.next = value; box.unsure = false;
    return [value, box.set];
  };

  w.on = (at, name, act, here, vars) => typeof act !== "function" ? act : (e, ...a) => {
    if (busy) rec.add(at, `Then ${name} runs.`, here, vars);
    else begin(e, name, at, here, vars);
    return act(e, ...a);
  };

  // ---------- One click, or one letter, is one batch ----------
  function begin(e, name, at, here, vars) {
    const t = e.target, isText = TYPING.test(t.type || ""), type = e.type;
    busy = true; setTimeout(() => { busy = false; });
    if (seenRun && seenRun.live && seenAt !== seenRun.steps.length - 1) { rec.add(at, `${name} runs.`, here, vars); return; }
    const shown = ((t.closest("button, a, label") || t).textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
    const click = type === "click" || type === "submit" || /^(checkbox|radio|select-one)$/.test(t.type || "");
    batch = { kind: click ? "click" : isText ? "type" : "other" }; total = 0; rec.fresh();
    const say = type === "submit" ? "You sent the form." : t.type === "select-one" ? `You picked "${t.selectedOptions[0] ? t.selectedOptions[0].text : ""}".`
      : /^(checkbox|radio)$/.test(t.type || "") ? "You clicked the small box." : type === "click" ? (shown ? `You clicked "${shown}".` : "You clicked your page.")
      : isText && /change|input/.test(type) ? `You typed. The box says "${t.value}".` : "Something happened on your page.";
    const mine = batch, guess = click && clicks++ < 3;
    rec.add(at, `${say} So ${name} runs.`, here, vars, guess ? { guess: true, question: `${say} Guess first: will your page change?`, yes: () => !!mine.changed } : {});
    setTimeout(() => { if (mine === batch && still()) show(click && !endless() ? 0 : -1); }, 60);
  }
  // Runs after React. When no code heard the click, say so.
  function unheard(e) {
    if (e.type === "submit") e.preventDefault();
    if (busy || !seenRun || !seenRun.live || stopped) return;
    const t = e.target, b = t.closest("button");
    if (e.type === "click" && (!b || (b.form && b.type === "submit"))) return;
    batch = { kind: "none", say: e.type === "click" ? `You clicked "${b.textContent.trim()}", but no code runs. This button has no onClick.` : e.type === "submit" ? "You sent the form, but no code runs. This form has no onSubmit." : "You typed, but no code runs. This box has no onChange." };
    rec.fresh(); show(-1);
  }
  const heard = ["click", "input", "submit"];

  // ---------- What changed on the page ----------
  const wordsOf = (box) => [...box.querySelectorAll("*")].filter((n) => [...n.childNodes].some((c) => c.nodeType === 3 && c.data.trim())).map((n) => [n, n.textContent.trim().replace(/\s+/g, " ")]);
  const minus = (a, b) => { const left = [...b]; return a.filter((x) => { const i = left.indexOf(x); if (i < 0) return true; left.splice(i, 1); return false; }); };
  const list = (a) => a.slice(0, 3).map((x) => `"${x.length > 50 ? x.slice(0, 47) + "..." : x}"`).join(", ") + (a.length > 3 ? `, and ${a.length - 3} more` : "");
  function takePicture(gone) {
    const copy = host.cloneNode(true), from = host.querySelectorAll("input, textarea, select"), left = [...gone];
    copy.removeAttribute("id"); copy.hidden = false;
    copy.querySelectorAll("input, textarea, select").forEach((n, i) => { n.value = from[i].value; n.checked = from[i].checked; });
    if (drawn) for (const [n, x] of wordsOf(copy)) { const i = left.indexOf(x); if (i >= 0) { left.splice(i, 1); n.classList.add("v-new"); } }
    return copy;
  }
  function checkPage() {
    const now = host.innerHTML;
    if (now === html || stopped) return;
    html = now;
    const next = wordsOf(host).map((x) => x[1]), added = minus(next, words), gone = minus(words, next);
    const say = !drawn ? "React draws your page for the first time."
      : added.length === 1 && gone.length === 1 ? `React changes your page. "${gone[0]}" is now ${list(added)}.`
      : added.length || gone.length ? "React changes your page." + (added.length ? ` New: ${list(added)}.` : "") + (gone.length ? ` Gone: ${list(gone)}.` : "")
      : "React changes your page, but the words stay the same.";
    picture = takePicture(added); words = next; drawn = true; batch.changed = true;
    if (rec.steps.length >= MOST_STEPS) { batch.full = true; return; }
    const last = rec.steps[rec.steps.length - 1];
    rec.steps.push({ line: 0, say, here: last ? last.here : "", vars: last ? last.vars : [], logs: rec.logs.length, page: picture, drew: true });
  }

  // ---------- The steps that the panel shows ----------
  const canUse = () => !!host.querySelector("button, input, select, textarea, form");
  function closing() {
    const last = rec.steps[rec.steps.length - 1], keep = { line: 0, here: last ? last.here : "", vars: last ? last.vars : [], logs: rec.logs.length, page: picture };
    if (batch.error) {
      const loop = /TooManySteps/.test(batch.error), again = batch.error === "Repeats";
      const own = +(batch.error.match(/\((\d+):\d+\)/) || [])[1];
      return { ...keep, bad: true, line: own || batch.line || 1, say: again ? "I stopped your page, because it draws itself again and again. Do you change the state inside useEffect? Check the list at its end." : loop ? "I stopped here, because this never ends. If this is a loop, what should make it end?" : "It stops here. " + explain(batch.error) };
    }
    const extra = batch.full ? ` That was a lot, so I show only the first ${MOST_STEPS} steps.` : "";
    const say = batch.kind === "none" ? batch.say
      : batch.kind === "start" ? (canUse() ? "Your page is ready. Click or type in it, and I will show what changes. Press Back to see how React drew it." : "Finished! React drew your whole page.")
      : batch.kind === "click" ? (batch.changed ? "Finished! Click something else in your page." : "Finished, and your page looks the same as before.")
      : batch.kind === "type" ? `You typed. ${batch.fact || "Your code ran."} Press Back to see each step.` : "Finished! Press Back to see each step.";
    return { ...keep, say: say + extra };
  }
  const endless = () => batch.error && rec.steps.length > 60; // Too long to walk, so go to the answer
  const all = () => [...rec.steps, closing()];
  function show(where) {
    checkPage();
    seenRun.steps = all();
    seenAt = where < 0 ? seenRun.steps.length - 1 : where;
    for (const s of batch.kind === "start" && where < 0 ? [] : seenRun.steps) if (s.ask && !s.guess && asked.size < 3 && !asked.has(s.line + s.ask)) { asked.add(s.line + s.ask); s.guess = true; }
    drawWatch();
    if (where >= 0) (el("v-guess").hidden ? el("v-next") : el("v-yes")).focus({ preventScroll: true });
  }
  // Steps can come later, for example when a server answers
  function refresh() {
    if (!seenRun || !seenRun.live || !still()) return;
    const atEnd = seenAt === seenRun.steps.length - 1;
    seenRun.steps = all();
    if (atEnd) { seenAt = seenRun.steps.length - 1; drawWatch(); }
    else { el("v-count").textContent = `Step ${seenAt + 1} of ${seenRun.steps.length}`; el("v-next").disabled = false; }
  }
  function draw(s, end) {
    host.hidden = !end; el("v-pic").hidden = end; el("v-skip").hidden = end;
    if (!end) el("v-pic").replaceChildren(s.page || document.createElement("div"));
    pageBox.classList.toggle("on", !!s.drew);
  }
  function stop() {
    if (stopped) return;
    stopped = true; look.disconnect();
    heard.forEach((x) => pageBox.removeEventListener(x, unheard));
    if (root) root.unmount();
    if (still()) refresh();
  }
  const fail = (e) => { if (!batch.error) { batch.error = `${e.name || "Error"}: ${e.message || e}`; batch.line = rec.line; } setTimeout(refresh); };

  try {
    const world = await reactWorld(l);
    if (!still()) return;
    look.observe(host, { childList: true, subtree: true, characterData: true, attributes: true });
    heard.forEach((x) => pageBox.addEventListener(x, unheard));
    root = mount(addMarks(source, false, true), host, (m) => rec.logs.push(m), fail, world.api, w);
    await wait(l.seed || l.setup ? 150 : 60);
  } catch (e) { fail(e); }
  if (!still()) { stop(); return; }
  seenRun = { live: true, logs: rec.logs, steps: [], draw, stop };
  const start = endless() || (canUse() && !batch.error) ? -1 : 0;
  show(start); openWatch();
}
