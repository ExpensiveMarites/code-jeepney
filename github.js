// The GitHub topic, and a practice Git with real history: clone, pull, conflicts, undo and pull requests.
// Nothing here touches a real repository. Files are only text in memory.

// world: { local: files, repo: [[message, files], ...], theirs: [[message, files], ...], commits: [...], edits: files, cloned: true, url }
// repo is the shared history, theirs is what a teammate already sent, commits is what you saved but didn't send
function gitWorld(world) {
  const commits = [], same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  const g = { commits, refs: {}, seen: {}, server: {}, remotes: {}, prs: [], on: "main", ready: false, inside: true, work: { ...world.local }, index: {}, stash: [], merging: null, forced: false, url: world.url || "https://github.com/lea/clinic" };
  const save = (message, files, parents) => { commits.push({ message, files: { ...files }, parents, id: (0xa1c30 + commits.length * 7919).toString(16) }); return commits.length - 1; };
  const chain = (list, from) => (list || []).reduce((at, [m, f]) => save(m, { ...(at === undefined ? {} : commits[at].files), ...f }, at === undefined ? [] : [at]), from);
  const base = chain(world.repo);
  if (base !== undefined) g.server.main = chain(world.theirs, base);
  if (world.cloned) {
    g.ready = true; g.remotes.origin = g.url; g.seen.main = base; g.refs.main = chain(world.commits, base);
    g.index = { ...commits[g.refs.main].files }; g.work = { ...g.index, ...world.edits };
  } else if (world.repo) g.inside = false;

  g.all = (at) => { const out = new Set(), go = [at]; while (go.length) { const n = go.pop(); if (n === undefined || out.has(n)) continue; out.add(n); go.push(...commits[n].parents); } return out; };
  g.files = (at) => (at === undefined ? {} : commits[at].files);
  g.messages = (at) => [...g.all(at)].sort((a, b) => a - b).map((n) => commits[n].message);
  const head = () => g.refs[g.on], stop = (m) => { throw new Error(m); };
  const ignored = (n) => !(n in g.index) && (g.work[".gitignore"] || "").split("\n").map((x) => x.trim().replace(/^\/|\/$/g, "")).filter(Boolean).some((p) => n === p || n.startsWith(p + "/") || (p[0] === "*" && n.endsWith(p.slice(1))));
  const names = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((n) => a[n] !== b[n]);
  const changed = () => names(g.index, g.work).filter((n) => !ignored(n)), staged = () => names(g.files(head()), g.index);
  const clean = () => !changed().some((n) => n in g.index) && !staged().length && !g.merging;
  const show = (at) => { const mine = Object.keys(g.work).filter((n) => !(n in g.index)).map((n) => [n, g.work[n]]); g.index = { ...g.files(at) }; g.work = { ...Object.fromEntries(mine), ...g.index }; };
  const find = (w) => { const m = /^HEAD(?:~(\d+)|(\^))?$/.exec(w || ""); if (m) { let at = head(); for (let i = 0; i < (m[2] ? 1 : +(m[1] || 0)); i++) at = at === undefined ? at : commits[at].parents[0]; return at; } const n = commits.findIndex((c) => c.id === w); return n < 0 ? undefined : n; };

  function mergeIn(from, name, log) {
    if (!clean()) stop("You have changes that are not saved. Commit them, or put them away with git stash.");
    const mine = g.all(head()), theirs = g.all(from);
    if (mine.has(from)) { log("Already up to date"); return; }
    if (theirs.has(head())) { g.refs[g.on] = from; show(from); log(`Updated ${g.on}: ${commits[from].message}`); return; }
    const root = Math.max(...[...mine].filter((n) => theirs.has(n)), -1), o = root < 0 ? {} : g.files(root), a = g.files(head()), b = g.files(from), out = { ...a }, bad = [];
    for (const n of names(o, b)) {
      if (a[n] === o[n] || a[n] === b[n]) { if (n in b) out[n] = b[n]; else delete out[n]; }
      else { bad.push(n); out[n] = `<<<<<<< HEAD\n${a[n] || ""}\n=======\n${b[n] || ""}\n>>>>>>> ${name}`; }
    }
    g.index = { ...out }; g.work = { ...g.work, ...out };
    if (bad.length) { bad.forEach((n) => { g.index[n] = a[n]; }); g.merging = { from, bad, name }; bad.forEach((n) => log(`CONFLICT in ${n}\n${out[n]}`)); return; }
    g.refs[g.on] = save(`Merge ${name}`, out, [head(), from]); log(`Merged ${name} into ${g.on}`);
  }

  g.run = (s, log) => {
    const w = (s.match(/"[^"]*"|'[^']*'|\S+/g) || []).map((x) => x.replace(/^(["'])(.*)\1$/, "$2"));
    if (w[0] === "echo") {
      const m = /^echo\s+(?:"([^"]*)"|'([^']*)'|(.*?))\s*(>>?)\s*(\S+)$/.exec(s); if (!m) stop("Write it like this: echo \"new text\" > file.txt");
      if (!g.inside) stop("Go inside the project folder first: cd and the name of the folder.");
      const t = m[1] ?? m[2] ?? m[3], n = m[5]; g.work[n] = m[4] === ">>" && g.work[n] ? g.work[n] + "\n" + t : t; log(`Wrote ${n}`); return;
    }
    if (w[0] === "cd") { if (!g.cloned || w[1] !== g.url.split("/").pop()) stop(`There is no folder named ${w[1] || "?"} here.`); g.inside = true; log(`Now in ${w[1]}`); return; }
    if (w[0] === "gh") {
      if (w[1] !== "pr" || w[2] !== "create") stop("Here you can use: gh pr create --title \"...\" --body \"...\"");
      const get = (k) => { const i = w.findIndex((x) => x === "--" + k || x === "-" + k[0]); return i < 0 ? "" : w[i + 1] || ""; };
      if (g.on === "main") stop("A pull request comes from your branch, not from main. Make a branch first.");
      if (g.server[g.on] === undefined) stop(`GitHub doesn't have the branch ${g.on} yet. Push it first.`);
      if (!get("title")) stop("Give the pull request a title: --title \"...\"");
      g.prs.push({ from: g.on, title: get("title"), body: get("body") }); log(`Pull request opened: ${get("title")}`); return;
    }
    if (w[0] !== "git") stop(`I don't know this command: ${s}`);
    const c = w[1], a = w.slice(2);
    if (c === "clone") {
      if (g.ready) stop("You already have this project."); if (!a[0]) stop("Write the address of the project after git clone.");
      if (a[0].replace(/\.git$/, "") !== g.url) stop(`I can't find ${a[0]}. Check the address.`);
      g.ready = g.cloned = true; g.remotes.origin = g.url; g.seen.main = g.refs.main = g.server.main; g.work = {}; show(g.refs.main); log(`Copied into the folder ${g.url.split("/").pop()}`); return;
    }
    if (!g.inside) stop(g.cloned ? "The project is in its own folder. Go inside with cd first." : "You don't have the project yet. Get it with git clone.");
    if (c === "init") { g.ready = true; log("Git now watches this folder"); return; }
    if (!g.ready) stop("Git doesn't watch this folder yet. Start with git init.");
    if (c === "status") { const x = staged(), y = changed(); log(`On ${g.on}. ${x.length ? "Ready to save: " + x.join(", ") + ". " : ""}${y.length ? "Changed: " + y.join(", ") : x.length ? "" : "Nothing changed"}`.trim()); }
    else if (c === "log") log([...g.all(head())].sort((x, y) => y - x).map((n) => `${commits[n].id} ${commits[n].message}`).join("\n") || "No commits yet");
    else if (c === "add") {
      if (!a.length) stop("Tell Git what to add: a file name, or a dot for all files.");
      const list = a[0] === "." || a[0] === "-A" ? changed() : a;
      for (const n of list) {
        if (ignored(n)) stop(`${n} is in .gitignore, so Git skips it.`);
        if (!(n in g.work) && !(n in g.index)) stop(`I can't find a file named ${n}.`);
        if (/^<<<<<<< /m.test(g.work[n] || "")) stop(`${n} still has the conflict marks. Write the correct text first.`);
        if (n in g.work) g.index[n] = g.work[n]; else delete g.index[n];
        if (g.merging) g.merging.bad = g.merging.bad.filter((x) => x !== n);
      }
      log(staged().length ? `Ready to save: ${staged().join(", ")}` : "Nothing new to add");
    } else if (c === "commit") {
      const m = /-a?m\s+(["'])(.+)\1\s*$/.exec(s); if (!m) stop("Add a message in quotes, like git commit -m \"Add menu\"");
      if (/\s-am\s/.test(s)) changed().filter((n) => n in g.index).forEach((n) => { if (/^<<<<<<< /m.test(g.work[n] || "")) stop(`${n} still has the conflict marks. Write the correct text first.`); g.index[n] = g.work[n]; if (g.work[n] === undefined) delete g.index[n]; if (g.merging) g.merging.bad = g.merging.bad.filter((x) => x !== n); });
      if (g.merging && g.merging.bad.length) stop(`Fix the conflict in ${g.merging.bad.join(", ")} first, then git add it.`);
      if (!g.merging && !staged().length) stop("Nothing is ready to save. Use git add first.");
      g.refs[g.on] = save(m[2], g.index, [head(), g.merging ? g.merging.from : undefined].filter((x) => x !== undefined)); g.merging = null; log(`Saved on ${g.on}: ${m[2]}`);
    } else if (c === "switch" || c === "checkout") {
      const make = a[0] === "-c" || a[0] === "-b", n = make ? a[1] : a[0]; if (!n) stop("Write the name of the branch.");
      if (g.merging) stop("Finish the merge first.");
      if (make) { if (n in g.refs) stop(`The branch ${n} already exists.`); g.refs[n] = head(); g.on = n; log(`New branch: ${n}`); return; }
      if (!(n in g.refs)) stop(`There is no branch named ${n}. Use -c to make a new one.`);
      if (n !== g.on && !clean() && !same(g.files(head()), g.files(g.refs[n]))) stop("Your unsaved changes could be lost. Commit them, or put them away with git stash.");
      const keepWork = same(g.files(head()), g.files(g.refs[n])); g.on = n; if (!keepWork) show(g.refs[n]); log(`Now on: ${n}`);
    } else if (c === "branch") log(Object.keys(g.refs).map((n) => (n === g.on ? "* " : "  ") + n).join("\n"));
    else if (c === "merge") { const at = a[0] && a[0].startsWith("origin/") ? g.seen[a[0].slice(7)] : g.refs[a[0]]; if (at === undefined) stop(`There is no branch named ${a[0] || "?"}.`); mergeIn(at, a[0], log); }
    else if (c === "remote") { if (a[0] !== "add") { log(Object.entries(g.remotes).map((x) => x.join(" ")).join("\n") || "No remote yet"); return; } if (!a[1] || !a[2]) stop("Write a name and an address: git remote add origin https://..."); g.remotes[a[1]] = a[2]; log(`${a[1]} is ${a[2]}`); }
    else if (c === "fetch" || c === "pull") {
      if (!g.remotes.origin) stop("There is no remote yet. Add it with git remote add origin and the address.");
      Object.assign(g.seen, g.server); log("Got the news from GitHub");
      if (c === "pull") { const n = a.filter((x) => x[0] !== "-")[1] || g.on; if (g.seen[n] === undefined) stop(`GitHub doesn't have the branch ${n}.`); mergeIn(g.seen[n], `origin/${n}`, log); }
    } else if (c === "push") {
      const f = a.filter((x) => x[0] === "-"), p = a.filter((x) => x[0] !== "-"), n = p[1] || g.on, r = p[0] || "origin";
      if (!g.remotes[r]) stop(`Git doesn't know "${r}" yet. Add it with git remote add origin and the address.`);
      if (g.remotes[r].replace(/\.git$/, "") !== g.url) stop(`I can't find ${g.remotes[r]}. Check the address.`);
      if (g.refs[n] === undefined) stop(`There are no commits on ${n} yet.`);
      if (g.server[n] === undefined && !p[1]) stop(`GitHub doesn't know the branch ${n} yet. Use: git push -u origin ${n}`);
      if (g.server[n] !== undefined && !g.all(g.refs[n]).has(g.server[n])) { if (f.some((x) => x.startsWith("--force") || x === "-f")) g.forced = true; else stop("REJECTED: GitHub has commits that you don't have yet. Get them first with git pull."); }
      g.server[n] = g.seen[n] = g.refs[n]; log(`Sent ${n} to GitHub`);
    } else if (c === "restore") {
      const st = a[0] === "--staged", list = st ? a.slice(1) : a; if (!list.length) stop("Write the name of the file.");
      for (const n of list) { const from = st ? g.files(head()) : g.index; if (!(n in from) && !st) stop(`Git has no saved version of ${n}.`); if (st) { if (n in from) g.index[n] = from[n]; else delete g.index[n]; } else g.work[n] = from[n]; }
      log(st ? `Not ready anymore: ${list.join(", ")}` : `Back to the saved version: ${list.join(", ")}`);
    } else if (c === "revert") {
      if (!clean()) stop("Save or remove your other changes first."); const at = find(a.find((x) => x[0] !== "-")); if (at === undefined || !g.all(head()).has(at)) stop("I can't find that commit. Copy its id from git log --oneline.");
      const now = { ...g.files(head()) }, after = g.files(at), before = g.files(commits[at].parents[0]);
      for (const n of names(before, after)) { if (now[n] !== after[n]) stop(`${n} changed again after that commit, so this would be a conflict.`); if (n in before) now[n] = before[n]; else delete now[n]; }
      g.refs[g.on] = save(`Revert "${commits[at].message}"`, now, [head()]); show(head()); log(`Undone with a new commit: Revert "${commits[at].message}"`);
    } else if (c === "reset") {
      const at = find(a.find((x) => x[0] !== "-") || "HEAD"); if (at === undefined) stop("I can't find that commit.");
      g.refs[g.on] = at; if (a.includes("--hard")) show(at); else if (!a.includes("--soft")) g.index = { ...g.files(at) }; log(`${g.on} is back at: ${commits[at].message}`);
    } else if (c === "stash") {
      if (a[0] === "pop") { const x = g.stash.pop(); if (!x) stop("Nothing was put away."); for (const [n, t] of Object.entries(x)) if (t === null) delete g.work[n]; else g.work[n] = t; log(`Your changes are back: ${Object.keys(x).join(", ")}`); }
      else { const old = g.files(head()), list = names(old, g.work).filter((n) => n in old); if (!list.length) stop("There is nothing to put away."); g.stash.push(Object.fromEntries(list.map((n) => [n, g.work[n] ?? null]))); list.forEach((n) => { g.work[n] = g.index[n] = old[n]; }); log(`Put away: ${list.join(", ")}`); }
    } else if (c === "rm") {
      const keepIt = a.includes("--cached"), list = a.filter((x) => x[0] !== "-"); if (!list.length) stop("Write the name of the file.");
      for (const n of list) { if (!(n in g.index)) stop(`Git doesn't follow ${n}.`); delete g.index[n]; if (!keepIt) delete g.work[n]; } log(keepIt ? `Git stops following ${list.join(", ")}. The file stays on your computer.` : `Deleted ${list.join(", ")}`);
    } else stop(`This practice Git doesn't know "git ${c || ""}". Check the spelling.`);
  };
  return g;
}

function runGitHub(l, source) {
  const logs = [], g = gitWorld(l.world);
  try {
    for (const raw of source.split("\n")) { const s = raw.trim(); if (s && s[0] !== "#") g.run(s, (x) => logs.push(x)); }
    return { logs, value: l.check(g) };
  } catch (e) { return { logs, value: e.message }; }
}

for (const l of LESSONS) if (l.id === "git-1" || l.id === "git-2") l.track = "git";

HARDER.length = 0;
const CLINIC = "https://github.com/lea/clinic";
more("git", "git", [
  {
    id: "gh-start", level: 1, title: "Put your project on GitHub", goal: "Send your first project online", uses: ["git-1"], world: { local: { "index.html": "Hello", "style.css": "body {}" } },
    know: "<strong>Git</strong> is the tool on your computer. <strong>GitHub</strong> is the website that keeps a copy. <code>git init</code> starts Git in a folder. <code>git remote add origin ADDRESS</code> tells Git where the copy lives. <code>git push -u origin main</code> sends it the first time.",
    task: `Your project is only on your laptop. If it breaks, everything is gone! You made an empty repository on GitHub: <code>${CLINIC}</code>. Start Git, save <strong>all</strong> files with a message, connect it, and send <code>main</code>.`,
    starter: "git init\n", hint: "Five commands: init, add ., commit -m \"...\", remote add origin and the address, then push -u origin main.",
    answer: `git init\ngit add .\ngit commit -m "Start the clinic website"\ngit remote add origin ${CLINIC}\ngit push -u origin main`,
    check: (g) => g.refs.main === undefined ? "Nothing is saved yet. Use git add, then git commit." : g.server.main === undefined ? "It is saved on your laptop, but GitHub doesn't have it yet. Connect it and push." : Object.keys(g.files(g.server.main)).length === 2 || "Send both files. Use git add .",
    quiz: [
      { q: "What is the difference between Git and GitHub?", a: ["Git keeps the history, GitHub keeps a copy online for the team", "They are the same", "GitHub is the new Git"], why: "Git works without internet. GitHub adds sharing, reviews and issues." },
      { q: "What is <code>origin</code>?", a: ["The short name for the address on GitHub", "Your first commit", "A branch"], why: "So you don't need to type the long address each time." }]
  },
  {
    id: "gh-clone", level: 1, title: "Join a project", goal: "Get a project, change it, and send it back", uses: ["git-1"], url: CLINIC, world: { repo: [["Start", { "README.md": "Clinc website", "app.js": "start()" }]] },
    know: "<code>git clone ADDRESS</code> copies a whole project to your computer, with its history. Then <code>cd</code> goes inside the folder. Here, <code>echo \"text\" &gt; file</code> writes a file, in place of your editor.",
    task: `First day at work! Copy <code>${CLINIC}</code> and go inside its folder. The README says <strong>Clinc</strong>. Write <code>Clinic website</code> in <code>README.md</code>, save it with a message, and push.`,
    starter: "", hint: "clone, cd clinic, echo \"Clinic website\" > README.md, add, commit, push.",
    answer: `git clone ${CLINIC}\ncd clinic\necho "Clinic website" > README.md\ngit add README.md\ngit commit -m "Fix a typo in the README"\ngit push`,
    check: (g) => !g.cloned ? "Copy the project first with git clone." : g.work["README.md"] !== "Clinic website" ? "README.md should say: Clinic website" : g.files(g.server.main)["README.md"] !== "Clinic website" ? "GitHub still has the old README. Add, commit and push." : !!g.files(g.server.main)["app.js"] || "app.js is gone! Keep the other files.",
    quiz: [
      { q: "How is <code>git clone</code> different from downloading a ZIP?", a: ["You also get the history and the connection to GitHub", "It is only slower", "It deletes the original"], why: "So you can pull, push and look at old versions." },
      { q: "After you clone, how often do you clone again?", a: ["Never, git pull brings the news", "Every morning", "After every commit"], why: "One clone, then pull." }]
  },
  {
    id: "gh-ignore", level: 1, title: "Files that stay home", goal: "Choose what never goes to GitHub", uses: ["git-1", "gh-start"], world: { cloned: true, repo: [["Start", { "app.js": "start()" }]], edits: { "app.js": "start(3000)", ".env": "DB_PASSWORD=mango", "node_modules/react.js": "lots of code" } },
    know: "The file <code>.gitignore</code> lists what Git must skip, one name on each line. <code>echo \"name\" &gt;&gt; .gitignore</code> adds a line at the end.",
    task: "You are about to save your work, but the folder has a <strong>password</strong> in <code>.env</code> and thousands of files in <code>node_modules</code>. Make Git skip both. Then save everything else and push.",
    starter: "git status\n", hint: "Two echo lines, one for .env and one for node_modules. After that, git add . is safe.",
    answer: "echo \".env\" >> .gitignore\necho \"node_modules\" >> .gitignore\ngit add .\ngit commit -m \"Set the port and ignore private files\"\ngit push",
    check: (g) => { const f = g.files(g.server.main), all = [...g.all(g.server.main)].some((n) => ".env" in g.commits[n].files); if (all) return "The password is on GitHub now! Ignore .env before you add."; if ("node_modules/react.js" in f) return "node_modules is on GitHub. Ignore it before you add."; if (!f[".gitignore"]) return "Save and push .gitignore too, so your team skips the same files."; if (!/^\/?\.env$/m.test(f[".gitignore"]) || !/^\/?node_modules\/?$/m.test(f[".gitignore"])) return ".gitignore should have .env and node_modules, each on its own line."; return f["app.js"] === "start(3000)" || "Your change in app.js is not on GitHub yet."; },
    quiz: [
      { q: "Why don't we save <code>node_modules</code>?", a: ["Anyone can get it again with npm install", "It is a secret", "GitHub deletes it"], why: "package.json already has the list." },
      { q: "You added <code>.env</code> to .gitignore, but it was already committed. What happens?", a: ["Git still follows it", "It disappears from GitHub", "Git deletes it"], why: ".gitignore works only for files that Git doesn't follow yet. A later level shows the fix." }]
  },
  {
    id: "gh-map", level: 1, title: "Find your way on GitHub", goal: "Know what each part of GitHub is for", steps: ["order", "quiz"], uses: ["git-2"],
    plan: ["Pick an issue and say that you will do it", "Make a branch for it", "Commit your work and push the branch", "Open a pull request that says which issue it closes", "Fix what the reviewer asks for", "Merge it, and delete the branch"],
    task: "A <strong>repository</strong> is one project. <strong>Issues</strong> are its to-do list and bug reports. <strong>Pull requests</strong> are changes that wait for a review. <strong>Actions</strong> are robots that test and deploy. This is how a team uses them. Put one normal work day in order.",
    quiz: [
      { q: "You found a bug in someone's project, but you can't fix it. What do you do?", a: ["Open an issue, with the steps to see the bug", "Delete the repository", "Give it a star"], why: "Good steps help others fix it fast." },
      { q: "What should a README tell people first?", a: ["What the project does and how to run it", "Your life story", "All of the code"], why: "It is the first thing everyone sees, also a client." },
      { q: "Your repository is <strong>public</strong>. Who can read the code?", a: ["Everyone on the internet", "Only you", "Only your followers"], why: "They can read it, but only people you invite can push to it." }]
  },
  {
    id: "gh-pull", level: 2, title: "Your push was rejected", goal: "Work with teammates without losing their code", uses: ["gh-clone"], world: { cloned: true, repo: [["Start", { "home.js": "home", "menu.js": "menu" }]], theirs: [["Marco: new menu", { "menu.js": "new menu" }]], commits: [["Add a map", { "map.js": "map" }]] },
    know: "<code>git pull</code> gets the new commits from GitHub and joins them with yours. If your own Git asks how to join them, use <code>git pull --no-rebase</code>. Never use <code>--force</code> on a shared branch: it <strong>erases</strong> your teammate's work.",
    task: "You saved a commit, but Marco pushed first. Run the starter and read the message. Then get Marco's work, and send yours. Both must be on GitHub.",
    starter: "git push\n", hint: "Pull first, then push. Remove the first line, because it stops there.",
    answer: "git pull\ngit push", check: (g) => { const m = g.messages(g.server.main); if (g.forced || !m.includes("Marco: new menu")) return "You erased Marco's work! Don't use --force. Pull first."; return m.includes("Add a map") || "Your map is not on GitHub yet."; },
    quiz: [
      { q: "What is the difference between <code>git fetch</code> and <code>git pull</code>?", a: ["fetch only gets the news, pull also joins it with your work", "They are the same", "pull sends your work"], why: "fetch is safe when you want to look first." },
      { q: "When is a good time to pull?", a: ["Before you start to work, and before you push", "Once a year", "Only after a conflict"], why: "Small updates are easier to join than big ones." }]
  },
  {
    id: "gh-pr", level: 2, title: "Open a pull request", goal: "Ask your team to review your work", steps: ["code", "quiz", "explain"], uses: ["git-2", "gh-map"], world: { cloned: true, repo: [["Start", { "app.js": "start()" }]], edits: { "reminder.js": "send a text" } },
    know: "<code>gh</code> is GitHub's own command line tool. <code>gh pr create --title \"...\" --body \"...\"</code> opens a pull request. You can also do it with a button on the website. The words <code>Closes #12</code> in the body close issue 12 when it is merged.",
    task: "Issue <strong>#12</strong> asks for text reminders, and you wrote <code>reminder.js</code>. Make a branch <code>reminders</code>, save the file there, push the branch, and open a pull request. The body must say <code>Closes #12</code>. Don't touch <code>main</code>.",
    starter: "", hint: "switch -c reminders, add, commit, push -u origin reminders, then gh pr create with --title and --body.",
    answer: "git switch -c reminders\ngit add reminder.js\ngit commit -m \"Send a text one day before the visit\"\ngit push -u origin reminders\ngh pr create --title \"Add text reminders\" --body \"Sends a text one day before. Closes #12\"",
    check: (g) => { if (g.messages(g.server.main).length > 1 || g.messages(g.refs.main).length > 1) return "main changed. Do the work on the branch reminders."; if (!("reminders" in g.refs)) return "Make the branch reminders first."; if (!g.files(g.server.reminders)["reminder.js"]) return "GitHub doesn't have reminder.js on your branch yet."; const p = g.prs.find((x) => x.from === "reminders"); if (!p) return "Now open the pull request with gh pr create."; return /closes #12\b/i.test(p.body) || "Write Closes #12 in the --body."; },
    quiz: [
      { q: "The reviewer asks for a change. What do you do?", a: ["Commit it on the same branch and push", "Open a second pull request", "Push to main"], why: "The pull request updates by itself." },
      { q: "Which pull request gets reviewed fastest?", a: ["A small one about one thing", "One with 3,000 lines", "One with no title"], why: "Nobody can review 3,000 lines well." }],
    explain: ["Interview question: “What makes a good pull request?”", "It is small and does one thing. The title says what changes, and the body says why, how to test it, and which issue it closes. I read my own changes first, and I check that the tests pass. When a reviewer asks for something, I fix it or I explain my reason kindly."]
  },
  {
    id: "gh-conflict", level: 2, title: "Two people, one line", goal: "Fix a merge conflict calmly", uses: ["gh-pull"], world: { cloned: true, repo: [["Start", { "hours.txt": "Open 8 to 5", "app.js": "start()" }]], theirs: [["Marco: open on Saturday", { "hours.txt": "Open 8 to 5, also Saturday" }]], commits: [["Close later", { "hours.txt": "Open 8 to 7" }]] },
    know: "A <strong>conflict</strong> means that two people changed the same line, and Git can't choose. It shows both: yours is under <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code>, theirs is under <code>=======</code>. You write the correct text, then <code>add</code> and <code>commit</code>.",
    task: "You wrote that the clinic closes at <strong>7</strong>. Marco wrote that it also opens on <strong>Saturday</strong>. Both are true! Pull, and write <code>Open 8 to 7, also Saturday</code> in <code>hours.txt</code>. Then finish the merge and push.",
    starter: "git pull\n", hint: "After the pull: echo \"Open 8 to 7, also Saturday\" > hours.txt. Then add, commit and push.",
    answer: "git pull\necho \"Open 8 to 7, also Saturday\" > hours.txt\ngit add hours.txt\ngit commit -m \"Join the new hours\"\ngit push",
    check: (g) => { if (g.forced) return "You erased Marco's work with --force. Join both changes."; if (g.merging) return "The merge isn't finished. Write the correct text in hours.txt, then add and commit."; const t = g.files(g.server.main)["hours.txt"]; if (!g.messages(g.server.main).includes("Close later")) return "Your work is not on GitHub yet. Finish the merge, then push."; return t === "Open 8 to 7, also Saturday" || `On GitHub, hours.txt says: ${t}. It should say: Open 8 to 7, also Saturday`; },
    quiz: [
      { q: "You don't understand your teammate's part of a conflict. What do you do?", a: ["Ask them before you choose", "Delete their part", "Keep both and hope"], why: "One question is faster than a bug." },
      { q: "How do you get fewer conflicts?", a: ["Small branches, and pull often", "Work on main only", "Never talk to the team"], why: "The longer a branch lives, the more it differs." }]
  },
  {
    id: "gh-undo", level: 2, title: "Undo without panic", goal: "Choose the right way to go back", uses: ["git-1", "gh-pull"], world: { cloned: true, repo: [["Start", { "price.js": "price = 500", "home.js": "home" }], ["Change the price", { "price.js": "price = 5" }], ["Add a photo", { "photo.js": "photo" }]], edits: { "home.js": "oops, my cat walked here" } },
    know: "Not saved yet? <code>git restore FILE</code> goes back to the last saved version. Already pushed? <code>git revert ID</code> makes a <strong>new</strong> commit that undoes the old one, so nobody's history breaks. <code>git log --oneline</code> shows the ids. On your computer, <code>--no-edit</code> after revert skips the text editor.",
    task: "Two problems! Your cat typed in <code>home.js</code>, and it is not saved yet: get the good version back. And the commit <strong>Change the price</strong> made everything cost 5 pesos. It is already on GitHub, so <strong>revert</strong> it and push. Keep the photo.",
    starter: "git log --oneline\n", hint: "First git restore home.js. Then run it, and copy the id beside Change the price. git revert with that id, then push.",
    answer: "git restore home.js\ngit revert HEAD~1\ngit push",
    check: (g) => { const f = g.files(g.server.main), m = g.messages(g.server.main); if (g.work["home.js"] !== "home") return "home.js still has what the cat typed. Restore it."; if (g.forced || !m.includes("Change the price")) return "You changed the shared history. Your team would have problems. Use revert."; if (f["price.js"] !== "price = 500") return "The price on GitHub is still 5. Revert that commit, then push."; return !!f["photo.js"] || "The photo is gone. Undo only the commit about the price."; },
    quiz: [
      { q: "The bad commit is already on GitHub, and others pulled it. Which one is safe?", a: ["git revert", "git reset --hard and force push", "Delete the repository"], why: "revert adds to the history. reset changes it for everyone." },
      { q: "Your last commit is not pushed yet, and its message is wrong. What helps?", a: ["git commit --amend", "git clone", "git push"], why: "amend replaces your last commit. Use it only before you push." }]
  },
  {
    id: "gh-stash", level: 2, title: "Drop everything, it's urgent!", goal: "Pause your work and fix something else", uses: ["git-2", "gh-undo"], world: { cloned: true, repo: [["Start", { "login.js": "broken", "chart.js": "chart" }]], edits: { "chart.js": "chart, half done" } },
    know: "<code>git stash</code> puts your unsaved changes in a drawer, and your files are clean again. <code>git stash pop</code> takes them back out.",
    task: "You are in the middle of a chart when your boss calls: the login is broken! Put your chart away. Write <code>fixed</code> in <code>login.js</code>, save it, and push. Then bring your chart back. The half-done chart must <strong>not</strong> go to GitHub.",
    starter: "", hint: "stash, echo \"fixed\" > login.js, add, commit, push, stash pop.",
    answer: "git stash\necho \"fixed\" > login.js\ngit add login.js\ngit commit -m \"Fix the login\"\ngit push\ngit stash pop",
    check: (g) => { const f = g.files(g.server.main); if (f["login.js"] !== "fixed") return "The login on GitHub is still broken."; if (f["chart.js"] !== "chart") return "The half-done chart is on GitHub! Put it away first."; if (g.stash.length) return "Your chart is still in the drawer. Bring it back."; return g.work["chart.js"] === "chart, half done" || "Your work on the chart is lost."; },
    quiz: [
      { q: "What else could you do with half-done work?", a: ["Commit it on your own branch", "Email it to yourself", "Leave it on main"], why: "Many developers prefer this, because a stash is easy to forget." },
      { q: "Where is a stash kept?", a: ["Only on your computer", "On GitHub", "In the browser"], why: "If the laptop breaks, the stash is gone too." }]
  },
  {
    id: "gh-fork", level: 2, title: "Help a project you don't own", goal: "Send your first change to open source", steps: ["order", "quiz"], uses: ["gh-pr", "gh-map"],
    plan: ["Read CONTRIBUTING, and find an issue marked good first issue", "Fork the project (your own copy on GitHub)", "Clone your fork to your computer", "Make a branch, and commit the change", "Push the branch to your fork", "Open a pull request to the original project"],
    task: "You use a free tool, and you see a mistake in it. You can't push to it, because it isn't yours. So you make a <strong>fork</strong>: your own copy on GitHub. This is how thousands of strangers build things together. Put the steps in order.",
    quiz: [
      { q: "What is the difference between a fork and a clone?", a: ["A fork is a copy on GitHub, a clone is a copy on your computer", "They are the same", "A fork is only for companies"], why: "You usually need both: fork, then clone your fork." },
      { q: "What do people often name the original project?", a: ["upstream", "origin", "main"], why: "origin is your fork. You pull news from upstream." },
      { q: "A project has <strong>no license</strong>. Can you use its code in your client's app?", a: ["Not without asking the owner", "Yes, it is public", "Yes, if you give it a star"], why: "Public means you can read it. A license, like MIT, tells you what you may do." }]
  },
  {
    id: "gh-profile", level: 2, title: "A profile that gets you hired", goal: "Show clients what you can do", steps: ["order", "quiz", "explain"], uses: ["gh-map", "gh-ignore"],
    plan: ["What the app does, in one sentence", "A picture and a link to try it", "The problem it solves, and for who", "What it is built with", "How to run it on your computer", "What you would do next"],
    task: "A client opens your GitHub for one minute. They won't read the code, but they will read the <strong>README</strong>. Put the parts of a good project README in order.",
    quiz: [
      { q: "What do you pin on your profile?", a: ["Your 3 or 4 best finished projects", "Every practice file", "Nothing"], why: "A few finished projects say more than 40 empty ones." },
      { q: "Your project copies a tutorial. What makes it yours?", a: ["Change it to solve a real problem, and say what you added", "Change the colors only", "Hide that it is from a tutorial"], why: "Clients ask what you did. An honest answer is easy to give." },
      { q: "What must you check before you make a repository public?", a: ["No keys or private data, also in the old commits", "That it has 100 stars", "That it is perfect"], why: "People can read the whole history." }],
    explain: ["Interview question: “Tell me about a project on your GitHub.”", "I say what problem it solves and for who. Then I explain one hard thing, like two people booking the same time, and how I fixed it. I say what I used and why, and what I would improve. I choose a project that I really understand, so I can answer any question about it."]
  },
  {
    id: "gh-secret", level: 3, title: "You pushed a password", goal: "Clean up a leaked secret the right way", steps: ["order", "code", "quiz", "explain"], uses: ["gh-ignore", "env-1"], world: { cloned: true, repo: [["Start", { "app.js": "start()", ".env": "PAY_KEY=abc123" }]] },
    know: "<code>git rm --cached FILE</code> makes Git stop following a file, but keeps it on your computer.",
    plan: ["Turn off the old key, and make a new one", "Check if someone already used it", "Make Git stop following the file", "Add it to .gitignore, commit and push", "Tell the team what happened"],
    task: "A payment key in <code>.env</code> is on GitHub! Bots look for keys all day. Plan what to do first. Then in the code step: make Git <strong>stop following</strong> <code>.env</code>, keep the file on your computer, ignore it from now on, and push.",
    starter: "", hint: "git rm --cached .env, echo \".env\" >> .gitignore, add .gitignore, commit, push.",
    answer: "git rm --cached .env\necho \".env\" >> .gitignore\ngit add .gitignore\ngit commit -m \"Stop following .env\"\ngit push",
    check: (g) => { const f = g.files(g.server.main); if (!(".env" in g.work)) return "Your app needs .env on your computer. Use --cached, so that the file stays."; if (".env" in f) return "GitHub's newest version still has .env."; if (!/^\/?\.env$/m.test(f[".gitignore"] || "")) return "Add .env to .gitignore and push it, so it can't happen again."; return f["app.js"] === "start()" || "app.js should stay the same."; },
    quiz: [
      { q: "You removed <code>.env</code> and pushed. Is the old key safe now?", a: ["No, it is still in the old commits", "Yes", "Yes, after one day"], why: "That is why turning off the key always comes first." },
      { q: "Where can GitHub Actions keep a secret?", a: ["In the repository's Secrets settings", "In the workflow file", "In the README"], why: "The robot can use it, but nobody can read it in the code." }],
    explain: ["Interview question: “You pushed an API key. What do you do?”", "First I turn off the key and make a new one, because someone may already have it. I check the logs for strange use. Then I remove the file from Git, add it to .gitignore, and put the new key in environment variables. I tell the team right away. Deleting the line is not enough, because the history still has it."]
  },
  {
    id: "gh-action", level: 3, title: "Build the robot", goal: "Read and order a GitHub Actions file", steps: ["order", "quiz", "explain"], uses: ["ship-ci", "gh-pr"],
    plan: ["on: pull_request (when it starts)", "jobs: test: runs-on: ubuntu-latest (a clean computer)", "uses: actions/checkout (get the code)", "uses: actions/setup-node (install Node)", "run: npm ci (install the packages)", "run: npm test (run the tests)"],
    task: "GitHub reads files in <code>.github/workflows</code>. Each file tells a robot <strong>when</strong> to start and <strong>what</strong> to do. Put the parts of this file in order, so that every pull request gets tested.",
    quiz: [
      { q: "The robot says <code>npm test</code> failed, but it works on your computer. What do you check first?", a: ["What is different: a file you didn't push, or a missing variable", "Nothing, ignore the robot", "Your internet speed"], why: "The robot starts with a clean computer, so it finds what you forgot." },
      { q: "How do you stop people from merging code that fails?", a: ["Protect main: tests and one review are required", "Ask them nicely", "Delete the button"], why: "It is called branch protection, or a ruleset, in the settings." },
      { q: "Your pull request has 14 small commits like “fix” and “oops”. How do you keep main clean?", a: ["Squash and merge, so it becomes one commit", "Delete the repository", "Force push to main"], why: "Main then has one clear commit for each change." }],
    explain: ["Interview question: “Merge or rebase? What is the difference?”", "Merge joins two branches and keeps the history as it really happened, sometimes with an extra merge commit. Rebase moves my commits on top of the newest main, so the history is one straight line. I rebase only my own branch, before others use it, because it makes new commits. On a shared branch, I merge."]
  },
  {
    id: "gh-day", level: 3, title: "A full day on the team", goal: "Do the whole GitHub flow alone", steps: ["code", "explain"], uses: ["gh-pull", "gh-pr", "gh-conflict"], world: { cloned: true, repo: [["Start", { "menu.txt": "Home, Book", "app.js": "start()" }]], theirs: [["Marco: add Doctors", { "menu.txt": "Home, Book, Doctors" }]] },
    task: "Your job is issue <strong>#31</strong>: add <strong>Contact</strong> to the menu. (1) Make the branch <code>contact</code>. (2) Write <code>Home, Book, Contact</code> in <code>menu.txt</code> and commit. (3) Marco changed the menu on GitHub while you worked, so bring the newest <code>main</code> into <strong>your branch</strong>. (4) The menu must be <code>Home, Book, Doctors, Contact</code>. (5) Push your branch and open a pull request that closes the issue. <code>main</code> stays as Marco left it.",
    starter: "", hint: "On your branch, git pull origin main brings Marco's work and shows the conflict. Write the correct menu, add, commit, push -u origin contact, and gh pr create.",
    answer: "git switch -c contact\necho \"Home, Book, Contact\" > menu.txt\ngit add menu.txt\ngit commit -m \"Add Contact to the menu\"\ngit pull origin main\necho \"Home, Book, Doctors, Contact\" > menu.txt\ngit add menu.txt\ngit commit -m \"Keep both Doctors and Contact\"\ngit push -u origin contact\ngh pr create --title \"Add Contact to the menu\" --body \"Closes #31\"",
    check: (g) => { if (g.messages(g.server.main).at(-1) !== "Marco: add Doctors") return "main changed on GitHub. Only the pull request should change it."; if (!("contact" in g.refs)) return "Make the branch contact first."; if (g.merging) return "The conflict isn't finished. Write the menu, then add and commit."; if (g.server.contact === undefined) return "GitHub doesn't have your branch yet."; if (!g.messages(g.server.contact).includes("Marco: add Doctors")) return "Your branch on GitHub doesn't have Marco's work. Bring main into it."; const t = g.files(g.server.contact)["menu.txt"]; if (t !== "Home, Book, Doctors, Contact") return `On your branch, the menu says: ${t}`; const p = g.prs.find((x) => x.from === "contact"); return !p ? "Open the pull request." : /closes #31\b/i.test(p.body) || "Write Closes #31 in the --body."; },
    explain: ["Interview question: “How do you work with Git in a team?”", "I pull the newest main and make a branch for one task. I make small commits with clear messages. Before I ask for a review, I bring main into my branch and fix conflicts there, so main never breaks. I push, open a pull request that names the issue, and answer the review. After the merge, I delete the branch."]
  }
]);

for (const l of HARDER) {
  if (l.quiz) QUIZ[l.id] = l.quiz;
  if (l.explain) EXPLAIN[l.id] = l.explain;
  GOALS[l.id] = l.goal;
  LESSONS.push(l);
}
LESSONS.sort((a, b) => TRACKS.indexOf(a.track) - TRACKS.indexOf(b.track) || a.level - b.level);

INTERVIEW.push(...[
  ["git", "What is the difference between Git and GitHub?", "Git is a tool on my computer that keeps the history of my code. GitHub is a website that keeps a copy online, and adds team tools like pull requests, issues and Actions."],
  ["git", "What is the difference between git fetch and git pull?", "fetch gets the new commits, but doesn't change my files. pull does a fetch, and then joins the news with my branch."],
  ["git", "How do you fix a merge conflict?", "I read both sides and ask my teammate if something is unclear. I write the correct text, remove the marks, run the app and the tests, and then commit."],
  ["git", "What is the difference between git revert and git reset?", "revert makes a new commit that undoes an old one, so it is safe after a push. reset moves my branch back, so I use it only for commits that I didn't push."],
  ["git", "How do you keep secrets out of GitHub?", "I keep them in .env, add that file to .gitignore, and set the real values on the server. If a secret leaks, I turn it off first, because the history keeps it."]
].map(([topic, q, a], i) => ({ id: "iv-git-" + i, topic, q, a })));
