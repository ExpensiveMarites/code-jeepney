// The game itself: the route, the steps of a level, review and interview practice.

const LINES = {
  web: ["Web pages", "HTML and CSS: what people see", "Start here if you are new"],
  js: ["JavaScript", "Values, choices, functions and lists", "Good for beginners"],
  sql: ["Database", "Save, find and change data with SQL", "Good for beginners"],
  react: ["React", "Pages that react to clicks and typing", "Best after JavaScript"],
  mix: ["Mix them", "JavaScript, React and a database together", "Best after JavaScript, Database and React"],
  server: ["Backend", "APIs, MVC, logins, queues and busy servers", "Best after JavaScript and Database"],
  ship: ["Tools of the job", "Git, tests, secrets and going online", "Best after JavaScript"],
  solo: ["Code alone", "An empty page and almost no help", "Best after JavaScript and React"],
  build: ["Clinic app", "Build a real system from start to finish", "The last line: uses everything"]
};
// ---------- Karatula: painted route signs. Each row stretches to fill the board, like the real ones. ----------
const PAINT = { lime: "#d2f500", red: "#ff5a1f", pink: "#ff5cc0", green: "#3fe867", yellow: "#ffd800", white: "#ffffff" };
const BOARDS = {
  web: ["Web pages", "HTML CSS", "lime", "red"], js: ["JavaScript", "functions lists", "yellow", "pink"], sql: ["Database", "SQL tables", "green", "white"],
  react: ["React", "clicks & forms", "pink", "lime"], mix: ["Mix them", "all in one", "red", "yellow"], server: ["Backend", "API MVC queue", "lime", "green"],
  ship: ["Git & tests", "go online", "white", "red"], solo: ["Code alone", "walang kodigo", "pink", "yellow"], build: ["Clinic app", "last trip", "red", "lime"]
};
// Jokes like the ones drivers put on the windshield. "Sabit" is also what a frozen program does.
const STICKERS = ["Bawal sumabit, lalo na ang code.", "Barya lang sa umaga, bugs sa gabi.", "Basta coder, sweet lover.", "Huwag dumikit, may deadline.", "God bless our code."];
const pen = document.createElement("canvas").getContext("2d");
function rowsOf(words) {
  const w = words.split(" "), n = words.length > 26 ? 3 : words.length > 11 && w.length > 1 ? 2 : 1;
  let best = null;
  const cut = (from, left, out) => {
    if (left === 1) { const all = [...out, w.slice(from).join(" ")], long = Math.max(...all.map((x) => x.length)); if (!best || long < best.long) best = { long, all }; return; }
    for (let i = from + 1; i <= w.length - left + 1; i++) cut(i, left - 1, [...out, w.slice(from, i).join(" ")]);
  };
  cut(0, Math.min(n, w.length), []);
  return best.all;
}
function sign(rows, paints) {
  pen.font = '900 100px "Passion One"';
  let y = 26, out = "";
  rows.forEach((row, i) => {
    const text = row.toUpperCase(), wide = pen.measureText(text).width || 300, cap = (pen.measureText("H").actualBoundingBoxAscent || 65) / 100;
    const size = Math.max(74, Math.min(168, 546 / wide * 100)), high = size * cap;
    y += high;
    out += `<text x="27" y="${y.toFixed(1)}" font-size="${size.toFixed(1)}" textLength="546" lengthAdjust="spacingAndGlyphs" fill="${PAINT[paints[i % paints.length]]}">${safe(text)}</text>`;
    y += 15;
  });
  y += 11;
  return `<svg class="sign" viewBox="0 0 600 ${y.toFixed(1)}" aria-hidden="true"><rect width="600" height="${y.toFixed(1)}" rx="7" fill="#17130f"/><rect x="9" y="9" width="582" height="${(y - 18).toFixed(1)}" rx="2" fill="none" stroke="${PAINT[paints[0]]}" stroke-width="4"/>${out}</svg>`;
}
function paintTitle(node, words, track) {
  node.dataset.words = words; node.dataset.track = track || "";
  const b = BOARDS[track];
  node.innerHTML = `<span class="sr">${safe(words)}</span>${sign(rowsOf(words), b ? b.slice(2) : ["yellow", "white"])}`;
}

const DAILY = 2, DAY = 86400000;
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-"); };
const isDone = (l) => !!game.levels[l.id];
const onLine = (t) => LESSONS.filter((l) => l.track === t);
const lineDone = (t) => onLine(t).every(isDone);
const PACE = { 1: "Easy", 2: "Intermediate", 3: "Hard" };
const baseDone = (t) => onLine(t).filter((l) => l.level === 1).every(isDone); // The easy part is enough to move to another topic
const missing = (l) => (l.needs || []).filter((t) => !baseDone(t));
const inPace = (l) => !game.pace || l.level === game.pace;
function isOpen(i) {
  const l = LESSONS[i], before = LESSONS[i - 1];
  if (game.unlocked || isDone(l)) return true;
  return (!before || before.track !== l.track || isDone(before)) && !missing(l).length;
}
function nextIndex() {
  const free = (l, i) => !isDone(l) && isOpen(i);
  // Your topic and difficulty first. After that: all the easy levels, then intermediate, then hard.
  const find = (ok) => { for (const n of [1, 2, 3]) { const i = LESSONS.findIndex((l, i) => l.level === n && !isDone(l) && ok(l, i)); if (i >= 0) return i; } return -1; };
  const mine = (l) => (!game.focus || l.track === game.focus) && inPace(l);
  for (const ok of [(l, i) => mine(l) && free(l, i), mine, (l, i) => inPace(l) && free(l, i), inPace, free]) { const i = find(ok); if (i >= 0) return i; }
  return -1;
}
const xp = () => Object.values(game.levels).reduce((sum, l) => sum + l.xp, 0);
const dueNow = () => Object.keys(game.due).filter((id) => QUIZ[id] && game.due[id].at <= Date.now());

function stats() {
  const done = LESSONS.filter(isDone), rec = done.map((l) => game.levels[l.id]);
  const lines = Object.fromEntries(Object.keys(LINES).map((t) => [t, lineDone(t)]));
  return {
    finished: done.length, projects: done.filter((l) => l.project).length, perfect: rec.filter((r) => r.perfect).length,
    solo: rec.filter((r) => r.stars === 3).length, days: Object.keys(game.days).length, fixed: game.fixed, done: lines,
    js: lines.js, react: lines.react, road: lines.solo, sql: lines.sql, mixed: lines.mix, words: Object.keys(game.notes).length,
    bugs: LESSONS.filter((l) => l.bug).every(isDone), talks: Object.values(game.talk).filter((x) => x.ok).length
  };
}

// ---------- Moving between screens ----------
function showScreen(name) {
  clearResult();
  for (const s of ["home", "practice", "level"]) el(s).hidden = s !== name;
  document.querySelectorAll("[data-go]").forEach((b) => b.removeAttribute("aria-current"));
  const n = dueNow().length;
  el("due-count").hidden = !n; el("due-count").textContent = n;
}
const mark = (name) => document.querySelector(`[data-go=${name}]`).setAttribute("aria-current", "page");
document.querySelectorAll("[data-go]").forEach((b) => { b.onclick = () => { ({ home: () => showHome(true), review: showReview, interview: showInterview })[b.dataset.go](); window.scrollTo(0, 0); }; });
el("brand").onclick = () => { showHome(true); window.scrollTo(0, 0); };

// ---------- Route ----------
function stopButton(l) {
  const i = LESSONS.indexOf(l), rec = game.levels[l.id], open = isOpen(i), b = make("button", ["stop", rec && "done", i === nextIndex() && "now", !open && "shut"].filter(Boolean).join(" "));
  b.dataset.line = l.track;
  b.innerHTML = `<span class="dot">${rec ? icon("check") : ""}</span><span><b></b><small></small></span>${rec ? `<span class="pips" aria-hidden="true">${[1, 2, 3].map((s) => icon("star", s > rec.stars ? "off" : "")).join("")}</span>` : ""}`;
  b.querySelector("b").textContent = l.title;
  const need = missing(l).map((t) => LINES[t][0]);
  b.querySelector("small").textContent = GOALS[l.id] + (!open && need.length ? `. Easier after ${need.join(" and ")}` : "");
  b.onclick = () => openLevel(i); // You choose: a later level also opens, with a note about what is easier first
  if (rec) b.setAttribute("aria-label", `${l.title}. Finished with ${rec.stars} of 3 stars`);
  return b;
}

let openLine = null;
function drawTopics() {
  el("pace").replaceChildren(el("pace").querySelector("legend"), ...[[0, "All levels"], ...Object.entries(PACE)].map(([n, name]) => {
    const b = make("button"); b.textContent = name; b.dataset.pace = n; b.setAttribute("aria-pressed", (game.pace || 0) === +n);
    b.onclick = () => { game.pace = +n; save(); showHome(false); el("pace").querySelector(`[data-pace="${n}"]`).focus({ preventScroll: true }); };
    return b;
  }));
  el("topics").replaceChildren(...Object.entries(LINES).filter(([t]) => onLine(t).some(inPace)).map(([t, [name, about, tip]]) => {
    const list = onLine(t).filter(inPace), n = list.filter(isDone).length, on = openLine === t;
    const box = make("div", "topic" + (on ? " on" : "")); box.dataset.line = t;
    const b = BOARDS[t], top = make("button", "topic-top", `<span class="sr">${name}. </span>${sign([b[0], b[1]], [b[2], b[3]])}<span class="under"><span>${tip}</span><b>${n} of ${list.length}</b></span><span class="bar"><i style="width:${n / list.length * 100}%"></i></span>`);
    top.setAttribute("aria-expanded", on);
    top.onclick = () => { openLine = on ? null : t; game.focus = on ? null : t; save(); showHome(false); const again = el("topics").querySelector(`[data-line=${t}] .topic-top`); again.focus({ preventScroll: true }); again.scrollIntoView({ block: "nearest" }); };
    box.append(top);
    if (on) {
      const inside = make("div", "topic-in"), tools = make("div", "actions"), test = make("button", "soft");
      test.textContent = "Test what I know"; test.onclick = () => startTest(t);
      tools.append(test); inside.append(para(about + "."), tools);
      for (const n of [1, 2, 3]) {
        const part = list.filter((l) => l.level === n); if (!part.length) continue;
        const stops = make("div", "stops"); stops.append(...part.map(stopButton));
        inside.append(make("h3", "group", `${PACE[n]}<span>${part.filter(isDone).length} of ${part.length}</span>`), stops);
      }
      box.append(inside);
    }
    return box;
  }));
}

el("find").oninput = () => {
  const words = el("find").value.toLowerCase().trim();
  el("found").hidden = !words; el("topics").hidden = !!words;
  if (!words) return;
  const hit = LESSONS.filter((l) => `${l.title} ${GOALS[l.id]} ${LINES[l.track][0]} ${l.learn.join(" ").replace(/<[^>]+>|&\w+;/g, " ")}`.toLowerCase().includes(words));
  const score = (l) => (l.title.toLowerCase().includes(words) ? 0 : GOALS[l.id].toLowerCase().includes(words) ? 1 : 2);
  hit.sort((a, b) => score(a) - score(b));
  el("found").replaceChildren(...(hit.length ? hit.slice(0, 12).map(stopButton) : [para("Nothing found. Try a shorter word, like list, form or login.", "none")]));
};

function showHome(focus) {
  showScreen("home"); mark("home");
  document.title = "Code Jeepney";
  const next = nextIndex(), total = xp(), s = stats(), target = LESSONS[next];
  const list = target ? onLine(target.track) : [];
  el("next-line").textContent = target ? `${s.finished ? `Next stop, ${myName()}` : "First stop"}: ${LINES[target.track][0]}, ${PACE[target.level]}` : "End of the route";
  paintTitle(el("next-title"), target ? target.title : "End of the route", target && target.track);
  el("next-goal").textContent = target ? GOALS[target.id] + "." : "Play any level again to get more stars, and keep your interview answers fresh.";
  el("play").hidden = !target;
  el("play").textContent = s.finished ? "Continue" : "Start learning";
  el("play").onclick = () => (game.me ? openLevel(next) : editDriver(() => openLevel(next)));
  const later = list.slice(list.indexOf(target) + 1).filter((l) => !isDone(l)).slice(0, 3).map((l) => l.title);
  el("strip").textContent = later.length ? `Via ${later.join(", ")}` : "";
  el("sticker").textContent = STICKERS[new Date().getDate() % STICKERS.length];
  el("cab-name").textContent = game.me ? myName() : "Biyahe na!";
  el("me-label").textContent = game.me ? myName() : "Make my driver";

  const rank = RANKS.filter((r) => total >= r.xp).pop(), up = RANKS[RANKS.indexOf(rank) + 1];
  el("rank").textContent = `Rank: ${rank.name}`;
  el("xp-bar").style.width = (up ? (total - rank.xp) / (up.xp - rank.xp) * 100 : 100) + "%";
  el("xp-line").textContent = up ? `${total} XP. ${up.xp - total} more to become ${up.name}.` : `${total} XP. This is the highest rank!`;
  const count = game.days[today()] || 0;
  el("goal-bar").style.width = Math.min(100, count / DAILY * 100) + "%";
  el("goal-line").textContent = count >= DAILY ? "Goal reached! Rest, or keep going if it's fun." : `Finish ${DAILY} levels. You have done ${count} today.`;
  const n = dueNow().length;
  el("due-line").textContent = n ? `${n} ${n === 1 ? "lesson is" : "lessons are"} ready to review, so you don't forget.` : "Nothing to review now. Finished lessons come back after a few days.";
  el("due-go").hidden = !n;

  el("badges").replaceChildren(...BADGES.map((b) => {
    const got = !!game.badges[b.id];
    return make("li", got ? "" : "locked", `<span class="medal">${icon(b.icon)}</span><span><strong>${b.name}</strong>${got ? "Unlocked" : b.how}</span>`);
  }));
  const notes = LESSONS.filter((l) => game.notes[l.id] && EXPLAIN[l.id]);
  el("notes").hidden = !notes.length;
  el("note-list").replaceChildren(...notes.map((l) => {
    const d = make("details"), sum = make("summary"); sum.textContent = l.title;
    d.append(sum, para(EXPLAIN[l.id][0], "over"), para(game.notes[l.id].v)); return d;
  }));
  paint(); showAccount(user ? el("account-state").textContent : "");
  drawTopics();
  if (focus) el("next-title").focus({ preventScroll: true });
}
el("due-go").onclick = () => showReview();

// ---------- A level ----------
let now = 0, step = "learn", helpUsed = 0, struggled = false, tries = 0, runId = 0, quiz = null, line = 0;
const stepsOf = (l) => l.steps || (l.solo ? ["code", "explain"] : l.project ? ["learn", "code", "explain"] : ["learn", "warm", "code", "quiz"]);
const STEP_NAMES = { learn: "Learn", warm: "Warm-up", order: "Plan", code: "Code", sim: "Try it", quiz: "Quiz", explain: "Explain" };
const alone = (l) => !!(l.solo || l.mix);
const starterOf = (l) => (l.start ? l.start() : l.starter || "");
const forward = () => { const s = stepsOf(LESSONS[now]), n = s[s.indexOf(step) + 1]; if (n) goStep(n); else finish(true); };
const nextName = () => { const s = stepsOf(LESSONS[now]), n = s[s.indexOf(step) + 1]; return { code: "Now write it myself", quiz: "Go to the quiz", explain: "Explain it myself", warm: "Go to the warm-up", order: "Plan it first" }[n] || "Finish the level"; };
function good(box, words, label, act) {
  const b = make("button", "go"); b.textContent = label; b.onclick = act;
  box.className = "good"; box.replaceChildren(...words.map((w) => para(w)), b);
  return b;
}

function fit() {
  const e = el("editor"), rows = Math.max(7, e.value.split("\n").length + 1);
  e.rows = rows; ink();
}
function ink() { el("ink").innerHTML = color(el("editor").value, kindOf(LESSONS[now])) + "\n"; el("ink").scrollLeft = el("editor").scrollLeft; el("ink").scrollTop = el("editor").scrollTop; }

function clearResult() {
  runId++;
  clearPreview();
  el("messages").textContent = "";
  el("output").hidden = true;
  el("feedback").className = "";
  el("feedback").replaceChildren();
}

function openLevel(i) {
  showScreen("level");
  now = i; helpUsed = 0; struggled = false; tries = 0; line = 0; quiz = null;
  const l = LESSONS[i], group = onLine(l.track), kind = kindOf(l);
  el("eyebrow").textContent = `${LINES[l.track][0]}, ${PACE[l.level]}${l.project ? " project" : ""}, level ${group.indexOf(l) + 1} of ${group.length}`;
  paintTitle(el("title"), l.title, l.track);
  el("uses").textContent = l.uses ? `Uses what you learned in: ${l.uses.map((id) => LESSONS.find((x) => x.id === id).title).join(", ")}` : "";
  el("goal").innerHTML = `<strong>Your goal:</strong> ${GOALS[l.id]}`;
  el("learn").innerHTML = l.learn.map((x) => `<p>${x}</p>`).join("");
  el("example").replaceChildren(...l.example.split("\n").map((x) => make("span", "", color(x, kind) || " ")));
  el("example2").innerHTML = color(l.example, kind);
  el("guess").value = ""; el("guess-box").hidden = kind === "html" || kind === "git";
  el("peek").hidden = !l.example; el("answer").hidden = alone(l);
  el("star-note").textContent = alone(l) ? "Try it alone first. After 3 tries, you can see one way to do it." : "No help gives 3 stars, a hint gives 2, and seeing the answer gives 1.";
  const task = `<strong>${l.bug ? "Fix it" : l.project ? "Your project" : "Your mission"}:</strong> ${l.task}${l.know ? `<span class="know"><strong>New idea:</strong> ${l.know}</span>` : ""}`;
  el("task").innerHTML = el("o-task").innerHTML = el("sim-task").innerHTML = task;
  el("o-plan").hidden = !l.plan;
  el("o-list").replaceChildren(...(l.plan || []).map((x) => { const li = make("li"); li.textContent = x; return li; }));
  el("editor").value = game.drafts[l.id] ? game.drafts[l.id].v : starterOf(l);
  el("peek").open = el("o-plan").open = false; el("help").hidden = true;
  el("data").hidden = true;
  if (l.seed) openSql().then((SQL) => {
    if (LESSONS[now] !== l) return;
    const d = new SQL.Database(); d.exec(text(l.seed));
    el("tables").replaceChildren(...tablesIn(d).map(drawTable)); el("data").hidden = false; d.close();
  }).catch(() => {});
  document.title = `${l.title} - Code Jeepney`;
  goStep(stepsOf(l)[0]);
}

function showStep(name) {
  for (const s of [...Object.keys(STEP_NAMES), "result"]) el("s-" + s).hidden = s !== name;
  window.scrollTo(0, 0);
}
function goStep(name) {
  step = name;
  const order = stepsOf(LESSONS[now]);
  showStep(name);
  el("steps").replaceChildren(...order.map((s) => {
    const li = make("li", order.indexOf(s) < order.indexOf(name) ? "past" : "", STEP_NAMES[s]);
    if (s === name) li.setAttribute("aria-current", "step");
    return li;
  }));
  if (name === "code") { clearResult(); fit(); el("editor").focus({ preventScroll: true }); return; }
  if (name === "quiz") { startQuiz(); return; }
  if (name === "explain") { startExplain(); return; }
  if (name === "warm") warmUp();
  if (name === "order") startOrder();
  if (name === "sim") { el("sim-say").className = ""; el("sim-say").replaceChildren(); el("sim-chart").replaceChildren(); }
  if (name === "learn") drawLine();
  el("title").focus({ preventScroll: true });
}

// ---------- Learn: guess, then watch it run ----------
function drawLine() {
  const l = LESSONS[now], steps = TRACE[l.id], [n, say, boxes, out] = steps[line], last = line === steps.length - 1;
  [...el("example").children].forEach((x, i) => { x.className = i === n - 1 ? "on" : ""; });
  el("coach-say").textContent = say;
  el("boxes").textContent = boxes || "Nothing yet";
  el("result").textContent = out || "Nothing yet";
  const guess = el("guess").value.trim();
  el("guessed").textContent = last && guess ? `Your guess was: ${guess}. Is it the same? If not, find the line that surprised you.` : "";
  el("t-next").hidden = last; el("t-back").hidden = !line;
  el("ready").hidden = !last && !isDone(l);
  el("ready").className = last ? "go" : "soft";
  el("ready").textContent = last ? "I get it, let's go" : "Skip this";
}
el("t-next").onclick = () => { line++; drawLine(); if (el("t-next").hidden) el("ready").focus(); };
el("t-back").onclick = () => { line--; drawLine(); if (el("t-back").hidden) el("t-next").focus(); };
el("ready").onclick = forward;

// ---------- Warm-up ----------
const mixed = (n) => { const o = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
function warmUp() {
  const l = LESSONS[now], w = WARMUP[l.id], kind = kindOf(l), at = w.code.indexOf("___"), gap = make("mark", "gap"), say = el("w-say");
  gap.textContent = " ? ";
  el("w-code").innerHTML = color(w.code.slice(0, at), kind); el("w-code").append(gap); el("w-code").insertAdjacentHTML("beforeend", color(w.code.slice(at + 3), kind));
  say.className = ""; say.replaceChildren();
  el("w-tiles").replaceChildren(...mixed(w.tiles.length).map((i) => {
    const t = make("button", "tile"); t.textContent = w.tiles[i]; t.dataset.right = i === 0 ? "1" : "";
    t.onclick = () => {
      gap.textContent = w.tiles[i];
      if (i !== 0) { gap.className = "gap bad"; t.disabled = true; say.className = "try"; say.replaceChildren(para("Not that piece. Read the line again and try another.")); return; }
      gap.className = "gap ok";
      el("w-tiles").querySelectorAll("button").forEach((x) => { x.disabled = true; });
      good(say, ["That fits! " + w.why], nextName(), forward).focus();
    };
    return t;
  }));
}

// ---------- Plan: put the steps in order before coding ----------
function startOrder() {
  const plan = LESSONS[now].plan, say = el("o-say");
  let at = 0;
  el("o-done").replaceChildren(); say.className = ""; say.replaceChildren();
  let order = mixed(plan.length);
  if (order.every((x, i) => x === i)) order.reverse();
  el("o-tiles").replaceChildren(...order.map((i) => {
    const b = make("button", "choice"); b.textContent = plan[i]; b.dataset.n = i;
    b.onclick = () => {
      if (i !== at) { say.className = "try"; say.replaceChildren(para("Something else must happen before that. What do you need first?")); return; }
      at++; say.className = ""; say.replaceChildren();
      const li = make("li"); li.textContent = plan[i]; el("o-done").append(li); b.remove();
      const left = el("o-tiles").querySelector("button");
      if (left) left.focus(); else good(say, ["Good plan! Developers think like this before they write code."], nextName(), forward).focus();
    };
    return b;
  }));
}

// ---------- Rush hour: a small model of a busy server ----------
function rushHour({ limit, cache, queue, servers }) {
  const out = []; let waiting = 0, lost = 0, slowest = 0;
  for (let s = 0; s < 24; s++) {
    const rush = s >= 5 && s < 12 ? 1 : .3;
    const reads = 180 * rush * (cache ? .1 : 1), writes = 130 * rush, bots = limit ? 0 : 120 * rush, can = servers * 60;
    let work = reads + writes + bots, gone = 0;
    if (queue) { work += waiting; waiting = Math.max(0, work - can); if (waiting > 300) { gone = waiting - 300; waiting = 300; } }
    else gone = Math.max(0, work - can);
    lost += gone; slowest = Math.max(slowest, waiting / can);
    out.push({ ok: Math.min(work, can), wait: waiting, gone });
  }
  return { out, lost: Math.round(lost), slowest: Math.round(slowest * 10) / 10 };
}
el("sim-run").onclick = () => {
  const pick = { limit: el("sim-limit").checked, cache: el("sim-cache").checked, queue: el("sim-queue").checked, servers: +el("sim-servers").value };
  const r = rushHour(pick), top = Math.max(...r.out.map((x) => x.ok + x.wait + x.gone)), say = el("sim-say");
  el("sim-chart").replaceChildren(...r.out.map((x) => make("div", "", [["ok", x.ok], ["wait", x.wait], ["lost", x.gone]].map(([c, v]) => `<i class="k-${c}" style="height:${v / top * 188}px"></i>`).join(""))));
  const facts = `Lost requests: ${r.lost}. Longest wait: ${r.slowest} seconds. Servers: ${pick.servers}.`;
  if (!r.lost && r.slowest <= 3 && pick.servers <= 2) { good(say, [facts, "You saved the site! Bots are blocked, common answers come from the cache, and the rest waits in a short line."], nextName(), forward); return; }
  tries++;
  const tip = !pick.limit ? "Many of these requests are not from students. Who are they?" : !pick.cache ? "Thousands of students read the same page. Must the server make it again each time?" : pick.servers > 2 ? "It works, but the school can pay for only 2 servers. What else can you turn on?" : !pick.queue && r.lost ? "Only a few seconds are too busy. Where could the extra work wait?" : "One server is not enough, even with all your tools.";
  say.className = "try"; say.replaceChildren(para(facts), para(tip));
};

// ---------- Explain ----------
function startExplain() {
  const l = LESSONS[now];
  el("ex-ask").textContent = EXPLAIN[l.id][0];
  el("ex-text").value = game.notes[l.id] ? game.notes[l.id].v : "";
  el("ex-say").className = ""; el("ex-say").replaceChildren();
  el("ex-text").focus({ preventScroll: true });
}
el("ex-check").onclick = () => {
  const l = LESSONS[now], words = el("ex-text").value.trim(), say = el("ex-say");
  if (words.length < 15) { say.className = "try"; say.replaceChildren(para("Write one full sentence. It doesn't need to be perfect.")); return; }
  game.notes[l.id] = { v: words, t: Date.now() }; save();
  good(say, ["Saved in your notebook. Here is one way to say it:", EXPLAIN[l.id][1], "Does yours have the same idea? If not, change it and compare again."], l.project ? "Finish the project" : "Finish the level", () => finish(true));
};

// ---------- Run the code ----------
function tell(kind, ...nodes) { el("feedback").className = kind; el("feedback").replaceChildren(...nodes); }
function missed() { struggled = true; tries++; if (tries >= 3) el("answer").hidden = false; }

async function run() {
  const l = LESSONS[now], source = el("editor").value, kind = kindOf(l), react = kind === "react";
  clearResult();
  const mine = runId, messages = [];
  el("run").disabled = true;
  let result;
  try { result = await runLevel(l, source); } catch (e) { result = { logs: [], error: `${e.name || "Error"}: ${e.message || e}` }; }
  el("run").disabled = false;
  if (mine !== runId) return; // The learner moved on while this was running
  if (!react) messages.push(...(result.logs || []));

  const drawMessages = () => { el("messages").textContent = (react && messages.length ? "Messages\n" : "") + messages.join("\n"); };
  const problem = (raw) => {
    missed();
    const nodes = [para(explain(raw))];
    if (raw !== "Timeout" && !/NoApp|Minified React|NoAnswer|TwoAnswers|DoubleQuotes/.test(raw)) nodes.push(para(raw.split("\n")[0].replace(/\/?App\.jsx: /, ""), "raw"));
    tell("try", ...nodes);
  };
  if (!result.error) {
    if (react) {
      const world = await reactWorld(l);
      if (mine !== runId) return;
      onLiveError = (e) => problem(`${e.name || "Error"}: ${e.message || e}`);
      liveRoot = mount(source, el("preview"), (m) => { messages.push(m); drawMessages(); }, onLiveError, world.api);
    } else if (kind === "html") openPage(source, el("preview"));
    else if (result.tables) el("preview").append(...result.tables.map(drawTable));
  }
  drawMessages();
  el("output").hidden = react || kind === "html" ? !!result.error : !messages.length && !(result.tables && result.tables.length);

  if (result.error) { problem(result.error); return; }
  if (result.value !== true) { missed(); tell("try", para("Not yet. Here is what to fix:"), para(String(result.value || "Something is still missing. Read the mission again."))); return; }

  if (struggled) game.fixed = true;
  if (l.track === "build") game.built[l.id] = { v: source, t: Date.now() }; // The next stages use your own code
  save();
  good(el("feedback"), [l.bug ? "Fixed! That is what developers do every day." : alone(l) || l.project ? "It works! You built it." : "Correct! Your code works."], nextName(), forward);
}

function help(kind) {
  const box = el("help"), l = LESSONS[now];
  if (kind === "hint") { helpUsed = Math.max(helpUsed, 1); box.replaceChildren(para(l.hint)); }
  else {
    helpUsed = 2;
    const pre = make("pre", "code", color(l.answer, kindOf(l))); pre.tabIndex = 0;
    box.replaceChildren(para("Read it first. Then type it yourself, so your hands learn it too."), pre);
  }
  box.hidden = false;
}

// ---------- Quiz, review and topic tests all ask questions here ----------
const some = (list, n) => mixed(list.length).slice(0, n).map((i) => list[i]);
const asks = (id) => (QUIZ[id] || []).map((q) => ({ ...q, id }));

function startQuiz() {
  const l = LESSONS[now], old = LESSONS.filter((x) => x !== l && isDone(x) && QUIZ[x.id]).map((x) => x.id);
  let list = asks(l.id);
  if (list.length) list.push(...some(old, 1).flatMap((id) => some(asks(id), 1)).map((q) => ({ ...q, old: true })));
  else list = some((l.uses || []).flatMap(asks), 3);
  quiz = { list, at: 0, wrong: new Set(), end: () => finish(!quiz.wrong.size) };
  ask();
}

function ask() {
  const item = quiz.list[quiz.at], from = LESSONS.find((l) => l.id === item.id);
  el("quiz-count").textContent = `Question ${quiz.at + 1} of ${quiz.list.length}${item.old ? `, from an earlier lesson: ${from.title}` : ""}`;
  el("question").innerHTML = item.q;
  const say = el("quiz-say"); say.className = ""; say.replaceChildren();
  el("choices").replaceChildren(...mixed(item.a.length).map((i) => {
    const b = make("button", "choice", item.a[i]);
    b.dataset.right = i === 0 ? "1" : "";
    b.onclick = () => {
      if (i !== 0) {
        quiz.wrong.add(quiz.at); b.classList.add("wrong"); b.disabled = true;
        say.className = "try"; say.replaceChildren(para("Not that one. Try another answer."));
        return;
      }
      b.classList.add("right");
      el("choices").querySelectorAll("button").forEach((x) => { x.disabled = true; });
      const last = quiz.at === quiz.list.length - 1;
      good(say, ["Correct! " + item.why], !last ? "Next question" : quiz.free ? "See my result" : stepsOf(LESSONS[now]).at(-1) === "quiz" ? "Finish the level" : nextName(),
        () => { if (!last) { quiz.at++; ask(); } else if (quiz.free || stepsOf(LESSONS[now]).at(-1) === "quiz") quiz.end(); else forward(); }).focus();
    };
    return b;
  }));
  el("question").focus({ preventScroll: true });
}

function freeQuiz(title, line, list, end) {
  showScreen("level"); step = "quiz";
  el("eyebrow").textContent = line; paintTitle(el("title"), title); el("uses").textContent = ""; el("steps").replaceChildren();
  document.title = `${title} - Code Jeepney`;
  quiz = { list, at: 0, wrong: new Set(), free: true, end };
  showStep("quiz"); ask();
}
function showScore(line, weak) {
  const right = quiz.list.length - quiz.wrong.size;
  el("score").textContent = `${right} of ${quiz.list.length} right on the first try`;
  el("score-line").textContent = line;
  el("study").replaceChildren(...weak.map((id) => stopButton(LESSONS.find((l) => l.id === id))));
  showStep("result");
}
const weakOnes = () => [...new Set([...quiz.wrong].map((i) => quiz.list[i].id))];

function startTest(t) {
  const ids = onLine(t).map((l) => l.id).filter((id) => QUIZ[id]);
  const pool = ids.length ? ids : onLine(t).flatMap((l) => l.uses || []).filter((id) => QUIZ[id]);
  const from = t !== "solo" ? pool : LESSONS.filter((l) => l.track === "js" || l.track === "react").map((l) => l.id).filter((id) => QUIZ[id]);
  const order = (q) => LESSONS.findIndex((l) => l.id === q.id);
  const list = some([...new Set(from)], 10).flatMap((id) => some(asks(id), 1)).sort((a, b) => order(a) - order(b)); // Easy to hard
  freeQuiz(`Test: ${LINES[t][0]}`, "This is only to find out what to study. It doesn't change your stars.", list, () => {
    const weak = weakOnes();
    showScore(weak.length ? "Study these next. Each one opens its lesson:" : "You know these well! Try the next level, or another topic.", weak);
  });
}

// ---------- Review: lessons come back after 1, 3, 7, 16 and 35 days ----------
const GAPS = [1, 3, 7, 16, 35];
function schedule(id, ok) {
  const old = game.due[id], n = !old ? 0 : ok ? Math.min(old.n + 1, GAPS.length - 1) : 0;
  game.due[id] = { n, at: Date.now() + GAPS[n] * DAY - DAY / 4, t: Date.now() };
}
function showReview() {
  const due = dueNow();
  if (due.length) {
    const ids = some(due, 8);
    freeQuiz("Review", "Try to remember before you look at the answers.", ids.flatMap((id) => some(asks(id), 1)), () => {
      const weak = weakOnes();
      ids.forEach((id) => schedule(id, !weak.includes(id))); save();
      showScore(weak.length ? "These will come back tomorrow. You can also open the lesson again:" : "Well remembered! They will come back later, after a longer time.", weak);
    });
    mark("review");
    return;
  }
  showScreen("practice"); mark("review");
  document.title = "Review - Code Jeepney";
  el("practice-h").textContent = "Nothing to review now";
  const soon = Object.values(game.due).map((d) => d.at).sort((a, b) => a - b)[0];
  el("practice-line").textContent = soon ? `Your next review is ready on ${new Date(soon).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}. Waiting a little before you review helps you remember.` : "Finish a level with a quiz, and it will come back here tomorrow.";
  el("practice-body").replaceChildren();
  el("practice-h").focus({ preventScroll: true });
}

// ---------- Interview practice ----------
let talkTopic = "all", talkLast = "";
function showInterview() {
  showScreen("practice"); mark("interview");
  document.title = "Interview practice - Code Jeepney";
  const list = INTERVIEW.filter((x) => talkTopic === "all" || x.topic === talkTopic), known = list.filter((x) => game.talk[x.id] && game.talk[x.id].ok).length;
  el("practice-h").textContent = "Interview practice";
  el("practice-line").textContent = `Answer out loud or in writing, then compare. You answered ${known} of ${list.length} well.`;
  const pick = make("select"); pick.setAttribute("aria-label", "Topic");
  for (const [v, n] of [["all", "All topics"], ...Object.entries(LINES).filter(([t]) => INTERVIEW.some((x) => x.topic === t)).map(([t, x]) => [t, x[0]])]) { const o = make("option"); o.value = v; o.textContent = n; o.selected = v === talkTopic; pick.append(o); }
  pick.onchange = () => { talkTopic = pick.value; showInterview(); document.querySelector("#practice select").focus(); };
  // Questions you don't know yet come first, then the ones you saw longest ago
  const rank = (x) => { const k = game.talk[x.id]; return (x.id === talkLast ? 4e15 : 0) + (k ? (k.ok ? 2e15 : 1e15) + k.t : 0); };
  const item = [...list].sort((a, b) => rank(a) - rank(b))[0];
  const q = make("label", "question"), box = make("textarea", "practice-text"), go = make("button", "go"), say = make("div");
  q.textContent = item.q; q.htmlFor = box.id = "talk"; box.rows = 5; box.maxLength = 1000; go.textContent = "Compare my answer"; say.setAttribute("role", "status");
  go.onclick = () => {
    const rate = (ok) => { game.talk[item.id] = { ok, t: Date.now() }; talkLast = item.id; giveBadges(); save(); showInterview(); el("talk").focus(); };
    const yes = make("button", "go"), no = make("button", "soft"), row = make("div", "actions");
    yes.textContent = "I had the main idea"; no.textContent = "Ask me again later"; yes.onclick = () => rate(true); no.onclick = () => rate(false);
    row.append(yes, no); go.hidden = true;
    say.className = "good"; say.replaceChildren(para("A strong answer:"), para(item.a), row); yes.focus();
  };
  el("practice-body").replaceChildren(pick, q, box, go, say);
  el("practice-h").focus({ preventScroll: true });
}

// ---------- Finish ----------
function giveBadges() {
  const s = stats(), got = BADGES.filter((b) => !game.badges[b.id] && b.got(s));
  got.forEach((b) => { game.badges[b.id] = true; });
  return got;
}
function finish(perfect) {
  const l = LESSONS[now], old = game.levels[l.id], quizzed = stepsOf(l).includes("quiz");
  if (quiz && quizzed) perfect = !quiz.wrong.size;
  const stars = 3 - helpUsed, earned = (l.level === 3 ? 160 : alone(l) || l.project ? 90 : 40) + stars * 10 + (quizzed && perfect ? 20 : 0);
  const best = { stars: Math.max(stars, old ? old.stars : 0), perfect: (quizzed && perfect) || !!(old && old.perfect), xp: Math.max(earned, old ? old.xp : 0) };
  const gained = best.xp - (old ? old.xp : 0);
  game.levels[l.id] = best;
  game.days[today()] = (game.days[today()] || 0) + 1;
  if (QUIZ[l.id] && !game.due[l.id]) schedule(l.id, true);
  const newBadges = giveBadges();
  save();

  const next = nextIndex(), count = game.days[today()];
  el("win-h").textContent = l.id === "app-7" ? "Your clinic is open!" : next < 0 ? "End of the route!" : l.project ? "Project built!" : "Level complete!";
  el("stars").innerHTML = [1, 2, 3].map((n) => icon("star", n > stars ? "off" : "")).join("") + `<span class="sr">${stars} of 3 stars</span>`;
  el("win-xp").textContent = gained ? `+${gained} XP` : "You already have the best score here";
  el("win-goal").textContent = count === DAILY ? "You reached today's goal!" : "";
  el("win-badges").replaceChildren(...newBadges.map((b) => make("li", "", `<span class="medal">${icon(b.icon)}</span><span><strong>New achievement: ${b.name}</strong>${b.how}</span>`)));
  el("win-next").hidden = next < 0;
  if (next >= 0) el("win-next").textContent = `Next: ${LESSONS[next].title}`;
  goingTo = -1;
  el("win-next").onclick = () => { goingTo = next; el("win").close(); };
  el("win").showModal();
}
let goingTo = -1;
el("win-map").onclick = () => el("win").close();
el("win").addEventListener("close", () => { if (goingTo >= 0) openLevel(goingTo); else { showHome(true); window.scrollTo(0, 0); } });

// ---------- Editor and buttons ----------
const editor = el("editor");
let leaving = false;
editor.addEventListener("input", () => { game.drafts[LESSONS[now].id] = { v: editor.value.slice(0, 5000), t: Date.now() }; save(); fit(); });
editor.addEventListener("scroll", () => { el("ink").scrollLeft = editor.scrollLeft; el("ink").scrollTop = editor.scrollTop; });
editor.addEventListener("blur", () => { leaving = false; });
editor.addEventListener("keydown", (e) => {
  const put = (t) => { e.preventDefault(); document.execCommand("insertText", false, t); };
  if (e.key === "Escape") { leaving = true; return; }
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (!el("run").disabled) run(); }
  else if (e.key === "Enter" && !e.shiftKey) {
    const before = editor.value.slice(0, editor.selectionStart).split("\n").pop();
    put("\n" + before.match(/^\s*/)[0] + (/[{(\[]\s*$/.test(before) ? "  " : ""));
  } else if (e.key === "Tab" && !e.shiftKey && !leaving) put("  ");
  if (e.key !== "Tab") leaving = false;
});
el("me-btn").onclick = () => editDriver();
el("run").onclick = run;
el("hint").onclick = () => help("hint");
el("answer").onclick = () => help("answer");
el("reset").onclick = () => {
  const l = LESSONS[now], first = starterOf(l);
  editor.focus(); editor.select(); document.execCommand(first ? "insertText" : "delete", false, first); // Ctrl+Z brings the old code back
  game.drafts[l.id] = { v: first, t: Date.now() }; save(); fit(); clearResult(); el("help").hidden = true;
};
el("back").onclick = el("score-back").onclick = () => { showHome(true); window.scrollTo(0, 0); };

openLine = game.focus || null;
showHome(false);
document.fonts.load('900 100px "Passion One"').then(() => { // Letter sizes are only right once the paint font is here
  drawTopics();
  document.querySelectorAll("[data-words]").forEach((n) => paintTitle(n, n.dataset.words, n.dataset.track));
});
