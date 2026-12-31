// The home page: a picture and a promise for each topic, your week, and the badges that are next.

const PROMISE = {
  web: "Make a clean page that also works on a phone.",
  js: "Compute a fare, split a bill, and find bugs.",
  git: "Save your work safely, and work with a team.",
  sql: "Keep customers and sales, and find any of them.",
  react: "Build pages that change when people click.",
  mix: "Connect a page to a real database.",
  server: "Take bookings, log people in, and handle a crowd.",
  ship: "Test your app, and put it online safely.",
  solo: "Write a whole program with no starter code.",
  build: "Build a booking system for a clinic, from zero. Patients book, staff manage, and you can show it in an interview."
};

// Small pictures, 160 x 84. The bottom line is the ground.
const ART = {
  web: `<path d="M34 24h92v60H34z" fill="#fff"/><path d="M34 24h92v13H34z" fill="#1c2747"/><g fill="#ff9f7a"><circle cx="42" cy="30.500" r="2.500"/></g><g fill="#fff"><circle cx="50" cy="30.500" r="2.500"/><circle cx="58" cy="30.500" r="2.500"/></g><path d="M44 46h42v7H44z" fill="#1c2747"/><path d="M44 58h34v4H44zM44 66h28v4H44z" fill="#b8c4dc"/><path d="M94 46h23v26H94z" fill="#7fb2ea"/><path d="M94 72l8-12 6 7 4-4 5 9z" fill="#2f5fae"/>`,
  js: `<path d="M48 14h64v70H48z" fill="#1c2747"/><path d="M55 21h50v16H55z" fill="#dfeafa"/><path d="M80 25h4v8h-4zM88 25h11v3H88zM88 30h11v3H88z" fill="#1c2747"/><g fill="#fff"><path d="M55 44h10v9H55zM68.500 44h10v9h-10zM55 57h10v9H55zM68.500 57h10v9h-10zM55 70h10v8H55zM68.500 70h10v8h-10zM82 44h10v9H82zM82 57h10v9H82zM82 70h10v8H82z"/></g><path d="M95.500 44h10v9h-10z" fill="#7fb2ea"/><path d="M95.500 57h10v21h-10z" fill="#ff9f7a"/><circle cx="122" cy="69" r="14" fill="#fff" stroke="#1c2747" stroke-width="3"/><path d="M118 77V61h5a4.500 4.500 0 0 1 0 9h-5M114 64h16M114 67.500h16" fill="none" stroke="#1c2747" stroke-width="2"/>`,
  git: `<g fill="none" stroke-width="7" stroke-linecap="round"><path d="M22 62h116" stroke="#1c2747"/><path d="M46 62c14 0 12-32 28-32h20c16 0 14 32 28 32" stroke="#7fb2ea"/></g><g fill="#fff" stroke="#1c2747" stroke-width="4"><circle cx="34" cy="62" r="8"/><circle cx="82" cy="62" r="8"/><circle cx="128" cy="62" r="8"/></g><g fill="#ff9f7a" stroke="#1c2747" stroke-width="4"><circle cx="74" cy="30" r="8"/><circle cx="98" cy="30" r="8"/></g>`,
  sql: `<g stroke="#1c2747" stroke-width="3"><path d="M50 26v46c0 6 13 10 30 10s30-4 30-10V26z" fill="#7fb2ea"/><path d="M50 42c0 6 13 10 30 10s30-4 30-10M50 57c0 6 13 10 30 10s30-4 30-10" fill="none"/><ellipse cx="80" cy="26" rx="30" ry="10" fill="#fff"/></g><circle cx="118" cy="56" r="13" fill="#fff" fill-opacity=".85" stroke="#1c2747" stroke-width="4"/><path d="M127 66l11 12" stroke="#1c2747" stroke-width="6" stroke-linecap="round"/>`,
  react: `<g fill="none" stroke="#2f5fae" stroke-width="4"><ellipse cx="80" cy="44" rx="44" ry="15"/><ellipse cx="80" cy="44" rx="44" ry="15" transform="rotate(60 80 44)"/><ellipse cx="80" cy="44" rx="44" ry="15" transform="rotate(120 80 44)"/></g><circle cx="80" cy="44" r="8" fill="#1c2747"/><circle cx="124" cy="44" r="5" fill="#ff9f7a"/><circle cx="58" cy="6" r="5" fill="#ff9f7a"/>`,
  mix: `<path d="M56 30h48l-7 42q-1 6-7 6H70q-6 0-7-6z" fill="#fff" stroke="#1c2747" stroke-width="3"/><path d="M61.500 58h37l-2 13q-1 4-5 4H69q-4 0-5-4z" fill="#8f3b22"/><path d="M60 48h40l-1.500 10h-37z" fill="#b9a9ea"/><path d="M58.500 38h43L100 48H60z" fill="#ffdccc"/><path d="M54 32q4-22 26-22t26 22z" fill="#dfeafa" stroke="#1c2747" stroke-width="3"/><circle cx="72" cy="15" r="9" fill="#8a6fd1"/><path d="M92 14l18-11" stroke="#1c2747" stroke-width="4" stroke-linecap="round"/><path d="M66 78h28v6H66z" fill="#1c2747"/>`,
  server: `<path d="M50 12h60v72H50z" fill="#1c2747"/><g fill="#dfeafa"><path d="M56 19h48v15H56zM56 40h48v15H56zM56 61h48v15H56z"/></g><g fill="#2f5fae"><circle cx="64" cy="26.500" r="3"/><circle cx="64" cy="47.500" r="3"/></g><circle cx="64" cy="68.500" r="3" fill="#ff9f7a"/><path d="M76 25h22v3H76zM76 46h22v3H76zM76 67h22v3H76z" fill="#7fb2ea"/><g fill="none" stroke="#1c2747" stroke-width="3" stroke-linecap="round"><path d="M18 48h22M34 42l6 6-6 6M120 48h22M136 42l6 6-6 6"/></g>`,
  ship: `<path d="M62 34v-8q0-8 8-8h20q8 0 8 8v8" fill="none" stroke="#1c2747" stroke-width="6"/><path d="M36 34h88v50H36z" fill="#7fb2ea" stroke="#1c2747" stroke-width="3"/><path d="M36 50h88v5H36z" fill="#1c2747"/><path d="M72 46h16v14H72z" fill="#fff" stroke="#1c2747" stroke-width="3"/><path d="M46 68l6 6 11-11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  solo: `<g fill="none" stroke="#1c2747"><circle cx="80" cy="45" r="32" stroke-width="8"/><path d="M50 40h60M80 50v26" stroke-width="8"/></g><circle cx="80" cy="44" r="11" fill="#ff9f7a" stroke="#1c2747" stroke-width="4"/>`,
  build: `<path d="M30 34h100v50H30z" fill="#fff" stroke="#1c2747" stroke-width="3"/><path d="M24 22h112v13H24z" fill="#1c2747"/><path d="M70 54h20v30H70z" fill="#2f5fae"/><path d="M40 46h20v18H40zM100 46h20v18h-20z" fill="#7fb2ea"/><circle cx="80" cy="20" r="14" fill="#fff" stroke="#1c2747" stroke-width="3"/><path d="M77 11h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="#2f5fae"/>`
};
const artOf = (t) => `<svg viewBox="0 0 160 84" aria-hidden="true">${ART[t]}</svg>`;

// A small road for each topic. Your jeepney moves when you finish a level.
const roadOf = (done, all) => `<span class="t-road" style="--at:${all ? done / all : 0}" aria-hidden="true"><i></i>${jeepSvg()}</span>`;

const startLevel = (i) => (game.me ? openLevel(i) : editDriver(() => openLevel(i)));
function nextButton(list, here) {
  const next = list.find((l) => !isDone(l) && isOpen(LESSONS.indexOf(l))) || list.find((l) => !isDone(l));
  if (!next) return make("p", "t-next all", "Finished! Ang galing mo.");
  const b = make("button", "t-next" + (here ? " here" : ""), `<span><small>${here ? "You are here" : "Next level"}</small><b></b></span><span aria-hidden="true">&rarr;</span>`);
  b.querySelector("b").textContent = next.title;
  b.onclick = () => startLevel(LESSONS.indexOf(next));
  return b;
}

// ---------- Your ride: this week and the next badges ----------
function drawRide() {
  const now = new Date(), key = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-"), monday = (now.getDay() + 6) % 7;
  let sum = 0;
  el("week").replaceChildren(...["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - monday + i), n = game.days[key(d)] || 0; sum += n;
    return make("li", [n && "did", i === monday && "today"].filter(Boolean).join(" "), `<span>${name}</span><b>${n || (i > monday ? "" : "0")}</b>`);
  }));
  const left = DAILY - (game.days[today()] || 0);
  el("week-say").textContent = `${sum} ${sum === 1 ? "level" : "levels"} this week. ${left > 0 ? `${left} more to reach today's goal.` : "Today's goal is done!"}`;
  const soon = BADGES.filter((b) => !game.badges[b.id]).slice(0, 3);
  el("soon").replaceChildren(...(soon.length ? soon.map((b) => make("li", "", `<span class="medal">${icon(b.icon)}</span><span><strong>${b.name}</strong>${b.how}</span>`)) : [make("li", "", "You have every badge!")]));
}

// ---------- My profile: your name, rank, progress and badges ----------
function drawProfile() {
  const total = xp(), s = stats(), rank = RANKS.filter((r) => total >= r.xp).pop(), up = RANKS[RANKS.indexOf(rank) + 1];
  const got = BADGES.filter((b) => game.badges[b.id]), state = el("account-state").textContent;
  el("pro-jeep").innerHTML = jeepSvg();
  el("pro-name").textContent = game.me ? myName() : "My profile";
  el("pro-rank").textContent = rank.name + (state ? `. ${state}` : "");
  el("pro-edit").textContent = game.me ? "Edit profile" : "Add your name";
  el("pro-road").innerHTML = roadOf(up ? total - rank.xp : 1, up ? up.xp - rank.xp : 1);
  el("pro-next").textContent = up ? `${up.xp - total} XP more to become ${up.name}.` : "You reached the highest rank!";
  el("pro-facts").innerHTML = [["Levels done", `${s.finished} <small>of ${LESSONS.length}</small>`], ["XP", total], ["Days played", s.days], ["Badges", `${got.length} <small>of ${BADGES.length}</small>`]]
    .map(([name, n]) => `<div><dt>${name}</dt><dd>${n}</dd></div>`).join("");
  el("pro-topics").innerHTML = Object.entries(LINES).map(([t, [name]]) => {
    const list = onLine(t), n = list.filter(isDone).length;
    return `<li><span>${name}</span><small>${n} of ${list.length}</small><i style="--at:${n / list.length}" aria-hidden="true"></i></li>`;
  }).join("");
  el("pro-badges").hidden = !got.length; el("pro-none").hidden = !!got.length;
  el("pro-badges").replaceChildren(...got.map((b) => make("li", "", `<span class="medal">${icon(b.icon)}</span><strong>${b.name}</strong>`)));
  el("pro-none").textContent = got.length ? "" : `No badge yet. Your first one can be ${BADGES[0].name}: ${BADGES[0].how}.`;
}
function openProfile() { drawProfile(); el("profile").showModal(); el("profile").scrollTop = 0; }
el("pro-close").onclick = () => el("profile").close();
el("pro-edit").onclick = () => {
  el("profile").close();
  editDriver(() => { if (!el("home").hidden) showHome(false); openProfile(); }); // Stay on the same page, and see the new profile
};
