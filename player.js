// The player's driver, the saved game, and the login.

// ---------- Saved game ----------
const KEY = "code-jeepney-v2";
const fresh = () => ({ levels: {}, drafts: {}, notes: {}, due: {}, talk: {}, built: {}, focus: null, pace: 0, badges: {}, days: {}, me: null, fixed: false, unlocked: false, owner: null });
let game = fresh();
try { game = { ...game, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { /* start fresh */ }

function keep() { try { localStorage.setItem(KEY, JSON.stringify(game)); } catch { /* progress just won't be kept */ } }
function save() { keep(); syncSoon(); }

// Joins two saves without losing progress: best scores win, and the newest text wins
function join(a, b) {
  const out = { ...fresh(), ...a, levels: { ...a.levels }, days: { ...a.days }, badges: { ...b.badges, ...a.badges } };
  for (const [id, r] of Object.entries(b.levels || {})) {
    const o = out.levels[id];
    out.levels[id] = o ? { stars: Math.max(o.stars, r.stars), xp: Math.max(o.xp, r.xp), perfect: o.perfect || r.perfect } : r;
  }
  for (const [d, n] of Object.entries(b.days || {})) out.days[d] = Math.max(out.days[d] || 0, n);
  for (const part of ["drafts", "notes", "due", "talk", "built"]) {
    out[part] = { ...a[part] };
    for (const [id, r] of Object.entries(b[part] || {})) if (!out[part][id] || r.t > out[part][id].t) out[part][id] = r;
  }
  if (b.me && (!a.me || b.me.t > a.me.t)) out.me = b.me;
  out.fixed = !!(a.fixed || b.fixed); out.unlocked = !!(a.unlocked || b.unlocked);
  return out;
}

// ---------- Driver and jeepney ----------
const LOOKS = {
  skin: { label: "Skin", items: [["Light", "#f3cfa8"], ["Tan", "#d9a06b"], ["Brown", "#a9693c"], ["Deep", "#6f4226"]] },
  hair: { label: "Hair", items: [["Short"], ["Long"], ["Curly"], ["Cap"]] },
  shirt: { label: "Shirt", items: [["Blue", "#1f5fd0"], ["Green", "#1e8a4c"], ["Pink", "#d6457f"], ["White", "#f4f6f8"], ["Purple", "#6f42b5"]] },
  jeep: { label: "Jeepney paint", items: [["Sky", "#7fb2ea", 0], ["Peach", "#ffb596", 0], ["Lilac", "#b9a9ea", 1], ["Rose", "#f2a3bb", 1], ["Pearl", "#eef1f7", 2], ["Steel", "#93a5c9", 3]] }
};
const look = (k) => LOOKS[k].items[(game.me && game.me[k]) || 0] || LOOKS[k].items[0];
const myName = () => (game.me && String(game.me.name || "").slice(0, 20)) || "friend";

function face(pick = (k) => look(k)) {
  const hair = pick("hair")[0], dark = "#2a1c17";
  const tops = {
    Short: `<path d="M27 42q-2-24 23-24t23 24q-4-12-12-14-14 5-26 1-6 4-8 13z" fill="${dark}"/>`,
    Long: `<path d="M27 42q-2-24 23-24t23 24q-4-12-12-14-14 5-26 1-6 4-8 13z" fill="${dark}"/>`,
    Curly: `<g fill="${dark}"><circle cx="31" cy="31" r="9"/><circle cx="41" cy="23" r="10"/><circle cx="54" cy="21" r="10"/><circle cx="66" cy="28" r="9"/><circle cx="71" cy="37" r="6"/><circle cx="28" cy="39" r="6"/></g>`,
    Cap: `<path d="M27 37q0-20 23-20t23 20z" fill="#7fb2ea"/><path d="M50 32h31q3 5-3 6H50z" fill="#1b2140"/>`
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#fff"/>
    ${hair === "Long" ? `<path d="M25 44q0-28 25-28t25 28v32H25z" fill="${dark}"/>` : ""}
    <path d="M16 100q0-26 34-26t34 26z" fill="${pick("shirt")[1]}"/><path d="M42 62h16v14q-8 7-16 0z" fill="${pick("skin")[1]}"/>
    <ellipse cx="50" cy="45" rx="22" ry="24" fill="${pick("skin")[1]}"/>${tops[hair]}
    <g fill="#1b2140"><circle cx="42" cy="46" r="2.8"/><circle cx="58" cy="46" r="2.8"/></g>
    <path d="M41 56q9 8 18 0" stroke="#1b2140" stroke-width="2.800" fill="none" stroke-linecap="round"/></svg>`;
}

function paint() {
  document.documentElement.style.setProperty("--jeep", look("jeep")[1]);
  Street.color(look("jeep")[1]);
  document.querySelectorAll(".my-face").forEach((n) => { n.innerHTML = face(); });
  el("me-label").textContent = game.me ? myName() : "New driver";
  el("me-rank").textContent = game.me ? RANKS.filter((r) => xp() >= r.xp).pop().name : "Choose your look";
}

let afterDriver = null;
function editDriver(then) {
  afterDriver = then || null;
  const rank = RANKS.filter((r) => xp() >= r.xp).length - 1, box = el("looks"), draw = () => {
    el("me-face").innerHTML = face((k) => LOOKS[k].items[+(new FormData(el("me-form")).get(k) || 0)]);
    el("me-jeep").innerHTML = jeepSvg(); el("me-jeep").style.setProperty("--jeep", LOOKS.jeep.items[+(new FormData(el("me-form")).get("jeep") || 0)][1]);
  };
  el("me-name").value = game.me ? myName() : "";
  box.replaceChildren(...Object.entries(LOOKS).map(([k, group]) => {
    const f = make("fieldset", "", `<legend>${group.label}</legend>`), mine = (game.me && game.me[k]) || 0;
    group.items.forEach(([name, color, need = 0], i) => {
      const locked = need > rank;
      f.append(make("label", "pick" + (locked ? " locked" : ""), `<input type="radio" name="${k}" value="${i}"${i === mine ? " checked" : ""}${locked ? " disabled" : ""}><span>${color ? `<i style="background:${color}"></i>` : ""}${name}${locked ? ` <small>at ${RANKS[need].name}</small>` : ""}</span>`));
    });
    return f;
  }));
  box.onchange = draw; draw();
  el("me-box").showModal();
}
el("me-form").onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(el("me-form"));
  game.me = { name: String(f.get("name")).trim().slice(0, 20) || "Friend", t: Date.now() };
  for (const k of Object.keys(LOOKS)) game.me[k] = +(f.get(k) || 0);
  save(); paint(); el("me-box").close();
  const then = afterDriver; afterDriver = null;
  if (then) then(); else showHome(false);
};
el("me-cancel").onclick = () => el("me-box").close();

// ---------- Login ----------
const ONLINE = typeof CLOUD === "undefined" ? {} : CLOUD; // No config.js: play without a login
const cameBack = new URLSearchParams(location.hash.slice(1) || location.search); // Read this before Supabase cleans the address
const cloud = location.protocol.startsWith("http") && ONLINE.url && ONLINE.key && window.supabase ? window.supabase.createClient(ONLINE.url, ONLINE.key) : null;
let user = null, syncTimer = 0, syncing = null, again = false;

function syncSoon() { if (user) { clearTimeout(syncTimer); syncTimer = setTimeout(sync, 1500); } }

// Reads the online save, joins it with this device, then writes it back
function sync() {
  clearTimeout(syncTimer);
  if (!user) return Promise.resolve();
  if (syncing) { again = true; return syncing; }
  const who = user.id;
  syncing = (async () => {
    showAccount("Saving...");
    const got = await cloud.from("game_saves").select("data").eq("user_id", who).maybeSingle();
    if (got.error) throw got.error;
    if (!user || user.id !== who) return;
    const online = got.data && got.data.data;
    if (game.owner && game.owner !== who) game = { ...fresh(), ...(online || {}) }; // Another player's save was on this device
    else if (online) game = join(game, online);
    game.owner = who; keep();
    const put = await cloud.from("game_saves").upsert({ user_id: who, data: game, updated_at: new Date().toISOString() });
    if (put.error) throw put.error;
    showAccount("Saved online");
    paint();
    return true;
  })().catch(() => { showAccount("Not saved yet"); return false; })
    .finally(() => { syncing = null; if (again) { again = false; syncSoon(); } });
  return syncing;
}

function showAccount(state) {
  el("account").hidden = !cloud;
  el("account").textContent = user ? "My account" : "Sign in to save"; el("account").classList.toggle("in", !!user);
  el("account-state").textContent = user && state ? state : "";
}

function accountSay(text, bad) { el("login-say").textContent = text; el("login-say").className = text ? (bad ? "try say" : "good say") : ""; }
function openAccount(mode) {
  const m = mode || (user ? "in" : "out");
  el("login-h").textContent = { in: "My account", out: "Save on every device", reset: "Choose a new password" }[m];
  el("login-who").textContent = m === "in" ? `Signed in as ${user.email}` : m === "out" ? "Sign in, and your driver and progress will follow you." : "";
  el("google-row").hidden = m !== "out"; el("login-form").hidden = m === "in"; el("email-row").hidden = m === "reset"; el("login-email").required = m === "out";
  el("login-pass").autocomplete = m === "reset" ? "new-password" : "current-password";
  el("sign-in").hidden = el("sign-up").hidden = el("forgot").hidden = m !== "out";
  el("new-pass").hidden = m !== "reset"; el("sign-out").hidden = m !== "in";
  el("login-pass").value = ""; accountSay("");
  if (!el("login").open) el("login").showModal();
}

async function withLogin(work) {
  const buttons = el("login").querySelectorAll("button");
  buttons.forEach((b) => { b.disabled = true; }); accountSay("One moment...");
  try { await work(); } catch { accountSay("I can't reach the server. Check your internet and try again.", true); }
  buttons.forEach((b) => { b.disabled = false; });
}
const plain = (e) => /invalid login/i.test(e.message) ? "That email and password don't match. Try again, or create an account."
  : /not confirmed/i.test(e.message) ? "Open the email we sent you and tap the link first."
  : /already registered/i.test(e.message) ? "You already have an account. Use Sign in."
  : /rate limit|too many/i.test(e.message) ? "Too many tries. Wait a while, then try again."
  : /password/i.test(e.message) ? "Use a longer password, with at least 8 characters." : e.message;
const typed = () => ({ email: el("login-email").value.trim(), password: el("login-pass").value });
const here = () => location.origin + location.pathname;

if (cloud) {
  el("account").onclick = () => openAccount();
  el("login-form").onsubmit = (e) => {
    e.preventDefault();
    const act = e.submitter ? e.submitter.id : "sign-in";
    withLogin(async () => {
      if (act === "new-pass") {
        const { error } = await cloud.auth.updateUser({ password: typed().password });
        accountSay(error ? plain(error) : "Your new password is saved.", !!error);
      } else if (act === "sign-up") {
        const { data, error } = await cloud.auth.signUp({ ...typed(), options: { emailRedirectTo: here() } });
        if (error) accountSay(plain(error), true);
        else if (!data.session) accountSay("Almost done! Open the email we sent you and tap the link. Then sign in here.");
        else el("login").close();
      } else {
        const { error } = await cloud.auth.signInWithPassword(typed());
        if (error) accountSay(plain(error), true); else el("login").close();
      }
    });
  };
  el("google").onclick = () => withLogin(async () => {
    const { error } = await cloud.auth.signInWithOAuth({ provider: "google", options: { redirectTo: here() } }); // Google sends the player back here
    if (error) accountSay(plain(error), true);
  });
  el("forgot").onclick = () => {
    if (!el("login-email").reportValidity()) return;
    withLogin(async () => {
      const { error } = await cloud.auth.resetPasswordForEmail(typed().email, { redirectTo: here() });
      accountSay(error ? plain(error) : "If that email has an account, a reset link is on its way.", !!error);
    });
  };
  el("sign-out").onclick = () => withLogin(async () => {
    if (syncing) await syncing;
    if (!(await sync())) { accountSay("Your latest progress is not saved online yet. Check your internet, then sign out again.", true); return; }
    await cloud.auth.signOut({ scope: "local" });
    user = null; game = fresh(); keep(); // The next person on this device starts clean
    el("login").close(); paint(); showAccount(); showHome(false);
  });
  cloud.auth.onAuthStateChange((event, session) => {
    const next = session ? session.user : null, changed = (next && next.id) !== (user && user.id);
    user = next; showAccount();
    if (event === "PASSWORD_RECOVERY") setTimeout(() => openAccount("reset"), 0);
    if (changed && user) setTimeout(async () => { await sync(); if (!el("home").hidden) showHome(false); }, 0);
  });
  if (cameBack.get("error")) setTimeout(() => { // Google was closed or refused
    history.replaceState(null, "", here());
    openAccount(); accountSay("Google sign-in didn't finish. Try again, or use your email.", true);
  }, 0);
  document.addEventListener("visibilitychange", () => { if (document.hidden && user) sync(); });
}
el("login-close").onclick = () => el("login").close();
