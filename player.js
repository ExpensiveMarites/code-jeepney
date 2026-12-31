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

// A jeepney driver, with the towel on the shoulder
function face(pick = (k) => look(k)) {
  const hair = pick("hair")[0], skin = pick("skin")[1], shirt = pick("shirt")[1], dark = "#231a24", ink = "#1c2747";
  const back = { Long: `<path d="M24 46q-3-32 26-32t26 32q0 18 6 30H18q6-12 6-30z" fill="${dark}"/>`, Curly: `<g fill="${dark}"><circle cx="26" cy="42" r="9"/><circle cx="74" cy="42" r="9"/><circle cx="27" cy="54" r="7"/><circle cx="73" cy="54" r="7"/></g>` }[hair] || "";
  const top = {
    Short: `<path d="M27 45q-5-25 14-30 21-7 31 7 6 9 1 23-2-9-7-13-13 2-25-4-8 5-9 11-3 1-5 6z" fill="${dark}"/><path d="M38 21q9-6 20-3" stroke="#57475c" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
    Long: `<path d="M27 48q-3-31 23-31t23 31q-3-14-13-20-7 10-22 11-8 2-11 9z" fill="${dark}"/><path d="M40 23q8-4 17-2" stroke="#57475c" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
    Curly: `<g fill="${dark}"><circle cx="31" cy="31" r="9"/><circle cx="40" cy="22" r="10"/><circle cx="53" cy="19" r="10"/><circle cx="65" cy="24" r="10"/><circle cx="71" cy="34" r="8"/><circle cx="48" cy="28" r="8"/></g>`,
    Cap: `<path d="M27 44l2-10h42l2 10q-2-5-5-6H32q-3 1-5 6z" fill="${dark}"/><path d="M25 35q-1-22 25-22t25 22q-25-7-50 0z" fill="#fff"/><path d="M41 14q-5 8-5 18l28 0q0-10-5-18-9-2-18 0z" fill="var(--jeep, #7fb2ea)"/><path d="M22 37q28-13 56 0 2 3-2 4-26-8-52 0-4-1-2-4z" fill="${ink}"/>`
  }[hair];
  return `<svg viewBox="7 10 86 86" aria-hidden="true"><path d="M0 0h100v100H0z" fill="#b5d2f3"/>${back}
    <path d="M10 104q0-25 27-29h26q27 4 27 29z" fill="${shirt}"/>
    <path d="M41 62h18v14q-9 11-18 0z" fill="${skin}"/><path d="M41 67q9 8 18 0v4q-9 8-18 0z" fill="#1c2747" opacity=".16"/>
    <path d="M37 75l4-3 9 11-7 7zM63 75l-4-3-9 11 7 7z" fill="#fff" opacity=".92"/>
    <path d="M66 76l12 4-1 24H65z" fill="#fff"/><path d="M65.500 90h12M65.500 94h12" stroke="#7fb2ea" stroke-width="2"/>
    <circle cx="27" cy="50" r="5.500" fill="${skin}"/><circle cx="73" cy="50" r="5.500" fill="${skin}"/>
    <path d="M28 42q0-20 22-20t22 20v8q0 20-22 20T28 50z" fill="${skin}"/>
    <g fill="#ff7f5c" opacity=".3"><ellipse cx="36" cy="56" rx="5" ry="3.500"/><ellipse cx="64" cy="56" rx="5" ry="3.500"/></g>${top}
    <g fill="none" stroke="${dark}" stroke-linecap="round"><path d="M35.500 43.500q4-3 8-1M56.500 42.500q4-2 8 1" stroke-width="2.800"/><path d="M50 49q3 5-1 6" stroke-width="2" opacity=".45"/></g>
    <g fill="${dark}"><ellipse cx="40.500" cy="50" rx="2.800" ry="3.400"/><ellipse cx="59.500" cy="50" rx="2.800" ry="3.400"/></g><g fill="#fff"><circle cx="41.500" cy="48.800" r="1"/><circle cx="60.500" cy="48.800" r="1"/></g>
    <path d="M41 59q9 3 18 0-1 8-9 8t-9-8z" fill="#7d2b2b"/><path d="M42.500 59.500q7.500 2 15 0l-.8 2.500q-6.700 1.500-13.400 0z" fill="#fff"/></svg>`;
}

function paint() {
  document.documentElement.style.setProperty("--jeep", look("jeep")[1]);
  Street.color(look("jeep")[1]);
  document.querySelectorAll(".my-face").forEach((n) => { n.innerHTML = face(); });
  drawMe();
}
// The header shows your name, and says it when your progress is not safe online
function drawMe() {
  if (typeof xp === "undefined") return; // The login can answer before game.js is ready. The home screen draws it then.
  const state = el("account-state").textContent;
  el("me-label").textContent = game.me ? myName() : "My profile";
  el("me-btn").setAttribute("aria-label", `My profile${game.me ? ", " + myName() : ""}${state ? ". " + state : ""}`); // On small phones the state is hidden
  el("me-rank").textContent = /^Not/.test(state) ? state : game.me ? state || RANKS.filter((r) => xp() >= r.xp).pop().name : "See your progress";
  if (el("profile").open) drawProfile();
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
  el("account").hidden = !cloud || !!user; // Signed in: the account is inside your profile
  el("me-account").hidden = !user;
  el("account-state").textContent = user && state ? state : "";
  drawMe();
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
  el("me-account").onclick = () => { el("profile").close(); openAccount(); };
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
