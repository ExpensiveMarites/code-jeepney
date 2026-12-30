// Intermediate (level 2) and Hard (level 3) levels. Real problems, less help.
// "know" is the one new idea a level needs. It shows above the code, because these levels have no lesson step.

const HARDER = [];
const more = (track, kind, list) => list.forEach((l) => HARDER.push({ track, kind, mix: true, steps: ["code", "quiz"], learn: [], example: "", result: "", starter: "", ...l }));

// ---------- Web pages ----------
more("web", "html", [
  {
    id: "web-grid", level: 2, title: "Cards that fit any screen", goal: "Build a card grid without a media query", uses: ["web-5", "web-6", "web-7"],
    know: "<code>display: grid</code> makes rows and columns. <code>repeat(auto-fit, minmax(220px, 1fr))</code> means: as many columns as fit, and each is at least 220px wide.",
    task: "A shop has 4 products in <code>.shop</code>. Show them in <strong>several columns</strong> on a wide screen and in <strong>one column</strong> on a phone, with a <code>gap</code> between them. Use grid.",
    starter: `<style>
  .shop {

  }
  .card { border: 1px solid #ccc; padding: 16px; }
</style>

<div class="shop">
  <div class="card">Adobo</div>
  <div class="card">Sinigang</div>
  <div class="card">Lumpia</div>
  <div class="card">Turon</div>
</div>
`,
    hint: "You need three lines in .shop: display, grid-template-columns and gap.",
    answer: `<style>
  .shop {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
  }
  .card { border: 1px solid #ccc; padding: 16px; }
</style>

<div class="shop">
  <div class="card">Adobo</div>
  <div class="card">Sinigang</div>
  <div class="card">Lumpia</div>
  <div class="card">Turon</div>
</div>`,
    check: async (t) => {
      const s = t.$(".shop"), cols = () => new Set(t.$$(".card").map((c) => Math.round(c.getBoundingClientRect().left))).size;
      if (!s || t.$$(".card").length < 4) return "Keep the shop and its 4 cards.";
      if (t.css(s, "display") !== "grid") return "Use display: grid on .shop.";
      if (cols() < 2) return "On a wide screen, the cards are still in one column.";
      if (!(parseFloat(t.css(s, "column-gap")) > 0)) return "Add a gap between the cards.";
      await t.width(340);
      return cols() === 1 || "On a phone, the cards should be in one column. Does each card have a minimum width?";
    },
    quiz: [
      { q: "What does <code>1fr</code> mean?", a: ["One share of the free space", "One pixel", "One row"], why: "fr is short for fraction, a share of what is left." },
      { q: "When is grid a better choice than flex?", a: ["When you need rows and columns together", "When you have only one button", "Never"], why: "Flex is for one direction. Grid is for two." }]
  },
  {
    id: "web-bug", level: 2, bug: true, title: "Fix it: the page some people can't use", goal: "Repair a form for keyboard and screen reader users", uses: ["web-3"],
    task: "A blind patient says this page is impossible to use. A screen reader can't name the photo or the box, and the keyboard can't reach Book. Fix <strong>3 problems</strong>.",
    starter: `<img src="clinic.jpg">

<p>Phone number</p>
<input type="tel">

<div onclick="book()">Book</div>
`,
    hint: "The photo needs words. The words beside the box must be a label that points to it. A div is not a button.",
    answer: `<img src="clinic.jpg" alt="Front door of the clinic">

<label for="phone">Phone number</label>
<input type="tel" id="phone">

<button>Book</button>`,
    check: (t) => {
      const img = t.$("img"), i = t.$("input"), b = t.$("button");
      if (!img || !(img.getAttribute("alt") || "").trim()) return "The photo has no words. Add an alt that says what it shows.";
      if (!i || !i.labels.length || !i.labels[0].textContent.trim()) return "The box still has no label. Use a label, and connect for with id.";
      return !!b && /book/i.test(b.textContent) || "Make Book a real button, so the keyboard can reach it.";
    },
    quiz: [
      { q: "Why is a real <code>&lt;button&gt;</code> better than a clickable div?", a: ["The keyboard and screen readers can use it", "It loads faster", "It looks better"], why: "A button gets focus, Enter and Space for free." },
      { q: "A photo is only decoration. What should <code>alt</code> be?", a: ["Empty: <code>alt=\"\"</code>", "The file name", "Remove the alt"], why: "An empty alt tells screen readers to skip it." }]
  },
  {
    id: "web-dash", level: 3, title: "Dashboard layout", goal: "Build the layout of an admin page alone", steps: ["code", "explain"], uses: ["web-6", "web-7", "web-grid"],
    task: "Build an admin page: a <code>&lt;header&gt;</code>, a <code>&lt;nav&gt;</code> and a <code>&lt;main&gt;</code>. On a wide screen, the header is on top, and the nav is <strong>on the left of</strong> main. Main must be the wider one. On a phone (under 600px), the nav goes <strong>above</strong> main.",
    hint: "Put nav and main in one div. On a wide screen the div is a grid with 2 columns, like 200px 1fr. In a media query it becomes one column.",
    answer: `<style>
  .page { display: grid; grid-template-columns: 200px 1fr; gap: 16px; }
  @media (max-width: 600px) {
    .page { grid-template-columns: 1fr; }
  }
</style>

<header><h1>Clinic admin</h1></header>
<div class="page">
  <nav><a href="#today">Today</a></nav>
  <main><h2 id="today">Bookings today</h2></main>
</div>`,
    check: async (t) => {
      const box = (s) => t.$(s).getBoundingClientRect();
      for (const s of ["header", "nav", "main"]) if (!t.$(s) || !t.$(s).textContent.trim()) return `I need a ${s} with some words in it.`;
      const n = box("nav"), m = box("main");
      if (n.right > m.left + 1 || n.top >= m.bottom || m.top >= n.bottom) return "On a wide screen, nav should be on the left of main, side by side.";
      if (m.width <= n.width) return "Main should be wider than nav.";
      if (box("header").bottom > n.top + 1) return "The header should be above everything.";
      await t.width(400);
      return box("nav").bottom <= box("main").top + 1 || "On a phone, nav should go above main. Add a media query.";
    },
    explain: ["Interview question: “How do you make a layout work on a phone and on a big screen?”", "I use grid or flex for the layout, and flexible sizes like 1fr. Then I add a media query for small screens, where the columns become one. I check it at real phone sizes."]
  },
  {
    id: "web-badge", level: 3, title: "Copy the design", goal: "Match a designer's picture exactly", uses: ["web-4", "web-5"],
    know: "<code>position: absolute</code> takes a thing out of the line and pins it. It is pinned to the nearest parent that has <code>position: relative</code>.",
    task: "The designer wants a <code>.card</code> that is <strong>300px wide in total</strong>, with <strong>24px padding</strong> and round corners. A <code>.badge</code> with the word <strong>Sale</strong> sits exactly in the <strong>top right corner</strong> of the card.",
    starter: `<style>

</style>

<div class="card">
  <span class="badge">Sale</span>
  <h2>Haircut</h2>
</div>
`,
    hint: "Padding makes a box bigger, unless you use box-sizing: border-box. For the badge: top: 0 and right: 0, and the card needs position: relative.",
    answer: `<style>
  .card {
    position: relative;
    box-sizing: border-box;
    width: 300px;
    padding: 24px;
    border-radius: 12px;
    background: #eef3ff;
  }
  .badge {
    position: absolute;
    top: 0;
    right: 0;
  }
</style>

<div class="card">
  <span class="badge">Sale</span>
  <h2>Haircut</h2>
</div>`,
    check: (t) => {
      const c = t.$(".card"), b = t.$(".badge");
      if (!c || !b || !c.contains(b)) return "Keep the badge inside the card.";
      const x = c.getBoundingClientRect(), y = b.getBoundingClientRect();
      if (t.css(c, "padding-left") !== "24px") return "The padding of the card should be 24px.";
      if (Math.abs(x.width - 300) > 1) return `The card is ${Math.round(x.width)}px wide. It should be 300px with the padding included.`;
      if (!(parseFloat(t.css(c, "border-top-left-radius")) > 0)) return "Make the corners round.";
      return Math.abs(x.right - y.right) <= 2 && Math.abs(x.top - y.top) <= 2 || "The badge is not in the top right corner of the card. What is it pinned to?";
    },
    quiz: [
      { q: "An absolute badge flies to the corner of the whole page. Why?", a: ["Its parent has no <code>position: relative</code>", "The badge is too small", "The page has no body"], why: "It looks for the nearest parent with a position." },
      { q: "Width 300px and padding 24px, but the box is 348px wide. What fixes it?", a: ["<code>box-sizing: border-box</code>", "<code>display: block</code>", "<code>margin: 0</code>"], why: "Then the padding is counted inside the 300px." }]
  }
]);

// ---------- JavaScript ----------
more("js", "js", [
  {
    id: "js-group", level: 2, title: "Group the sales", goal: "Turn a long list into totals per person", uses: ["js-loop", "js-9"],
    know: "An object can be a box with many labels. <code>totals[name]</code> reads the label that is inside the variable <code>name</code>.",
    task: "Write <code>totalsByDriver(trips)</code>. For <code>[{ driver: \"Jose\", income: 300 }, ...]</code>, return one object with the <strong>total of each driver</strong>, like <code>{ Jose: 500, Rosa: 250 }</code>.",
    starter: `function totalsByDriver(trips) {

}

console.log(totalsByDriver([
  { driver: "Jose", income: 300 },
  { driver: "Rosa", income: 250 },
  { driver: "Jose", income: 200 }
]));
`,
    hint: "Start with an empty object. The first time you see a driver, the total is undefined, so use (totals[trip.driver] || 0).",
    answer: `function totalsByDriver(trips) {
  const totals = {};
  for (const trip of trips) {
    totals[trip.driver] = (totals[trip.driver] || 0) + trip.income;
  }
  return totals;
}

console.log(totalsByDriver([
  { driver: "Jose", income: 300 },
  { driver: "Rosa", income: 250 },
  { driver: "Jose", income: 200 }
]));`,
    check: `const r = totalsByDriver([{ driver: "Ana", income: 100 }, { driver: "Ben", income: 40 }, { driver: "Ana", income: 60 }]);
      if (!r || typeof r !== "object" || Array.isArray(r)) return "Return an object, like { Ana: 160, Ben: 40 }.";
      if (Number.isNaN(r.Ana)) return "Ana's total is NaN. The first time, there is no total yet. Start from 0.";
      if (r.Ana !== 160) return "Ana earned 100 and 60, so her total should be 160. I got " + JSON.stringify(r.Ana) + ".";
      if (r.Ben !== 40) return "Ben's total should be 40.";
      return Object.keys(totalsByDriver([])).length === 0 || "With no trips, return an empty object.";`,
    quiz: [
      { q: "<code>const key = \"Ana\";</code> How do you read Ana's total?", a: ["<code>totals[key]</code>", "<code>totals.key</code>", "<code>totals(key)</code>"], why: "totals.key looks for a label that is really called key." },
      { q: "What is <code>undefined + 5</code>?", a: ["<code>NaN</code>", "5", "\"undefined5\""], why: "That is why we start from 0." }]
  },
  {
    id: "js-top", level: 2, title: "Top three sellers", goal: "Sort a list without breaking the original", uses: ["js-11", "js-12"],
    know: "<code>sort((a, b) => b.sold - a.sold)</code> puts big numbers first. But <code>sort</code> changes the <strong>original list</strong>, so copy it first: <code>[...list]</code>.",
    task: "Write <code>topThree(dishes)</code>. Return only the <strong>names</strong> of the 3 dishes with the most <code>sold</code>, best first. The list you receive must <strong>not change</strong>.",
    starter: `function topThree(dishes) {

}

console.log(topThree([
  { name: "Adobo", sold: 9 },
  { name: "Turon", sold: 30 },
  { name: "Lumpia", sold: 12 },
  { name: "Bulalo", sold: 100 }
]));
`,
    hint: "Four small steps: copy, sort, slice(0, 3), map to the names.",
    answer: `function topThree(dishes) {
  return [...dishes]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 3)
    .map((dish) => dish.name);
}

console.log(topThree([
  { name: "Adobo", sold: 9 },
  { name: "Turon", sold: 30 },
  { name: "Lumpia", sold: 12 },
  { name: "Bulalo", sold: 100 }
]));`,
    check: `const list = [{ name: "A", sold: 9 }, { name: "B", sold: 30 }, { name: "C", sold: 100 }, { name: "D", sold: 12 }], before = JSON.stringify(list), r = topThree(list);
      if (!Array.isArray(r)) return "Return a list of names.";
      if (r.length !== 3) return "Return 3 names. I got " + r.length + ".";
      if (typeof r[0] !== "string") return "Return only the names, not the whole objects.";
      if (r.join() !== "C,B,D") return "The best three are C, B, D, but I got " + r.join(", ") + ".";
      return JSON.stringify(list) === before || "The original list changed its order. Copy it before you sort.";`,
    quiz: [
      { q: "What does <code>[9, 30, 100].sort()</code> give?", a: ["<code>[100, 30, 9]</code>", "<code>[9, 30, 100]</code>", "An error"], why: "Without a function, sort compares them as text, and \"1\" comes before \"3\"." },
      { q: "Why copy a list before you sort it?", a: ["Other code may still need the old order", "Sort is faster on copies", "Lists can be sorted only once"], why: "Changing shared data causes bugs that are hard to find." }]
  },
  {
    id: "js-together", level: 2, lib: true, title: "Do slow things together", goal: "Make an app three times faster", uses: ["srv-7"],
    know: "<code>await</code> waits for one job. <code>Promise.all([a(), b()])</code> starts all the jobs at once and waits until every one is done.",
    task: "<code>loadPage</code> loads three things one after another, so it takes about 180 ms. They don't need each other. Load them <strong>at the same time</strong> and return the same object.",
    starter: `async function getUser() { await sleep(60); return "Ken"; }
async function getTrips() { await sleep(60); return 12; }
async function getNews() { await sleep(60); return "New route!"; }

async function loadPage() {
  const user = await getUser();
  const trips = await getTrips();
  const news = await getNews();
  return { user, trips, news };
}

const start = Date.now();
console.log(await loadPage());
console.log(Date.now() - start, "ms");
`,
    hint: "const [user, trips, news] = await Promise.all([ ... ]); Call the three functions inside the list.",
    answer: `async function getUser() { await sleep(60); return "Ken"; }
async function getTrips() { await sleep(60); return 12; }
async function getNews() { await sleep(60); return "New route!"; }

async function loadPage() {
  const [user, trips, news] = await Promise.all([getUser(), getTrips(), getNews()]);
  return { user, trips, news };
}

const start = Date.now();
console.log(await loadPage());
console.log(Date.now() - start, "ms");`,
    pick: ["loadPage"],
    check: async (t) => {
      let start = Date.now(), r = await t.pick.loadPage(), ms = Date.now() - start;
      if (!r || r.user !== "Ken" || r.trips !== 12 || r.news !== "New route!") return "The result should still be { user, trips, news } with the same values.";
      if (ms < 50) return "Too fast! Keep the three get functions as they are.";
      // A busy phone can be slow once, so keep the best of a few tries. One by one always needs 180 ms.
      for (let i = 0; i < 6 && ms >= 140; i++) { start = Date.now(); await t.pick.loadPage(); ms = Math.min(ms, Date.now() - start); }
      return ms < 140 || `It still takes ${ms} ms, so the jobs still wait for each other.`;
    },
    quiz: [
      { q: "Three jobs take 1, 2 and 3 seconds. How long does <code>Promise.all</code> take?", a: ["About 3 seconds", "6 seconds", "1 second"], why: "It takes as long as the slowest one." },
      { q: "When must you NOT run two jobs together?", a: ["When the second needs the first one's answer", "When both are slow", "When both use fetch"], why: "For example, you need the user's id before you can load the user's orders." }]
  },
  {
    id: "js-bug2", level: 3, lib: true, bug: true, title: "Fix it: the report that says 0", goal: "Find a bug in code that waits", uses: ["js-loop", "js-together"],
    task: "Every night, this report says the income is <strong>0</strong>. The data is fine and there is no error. Find out why, and fix <code>report</code>.",
    starter: `async function getFare(id) {
  await sleep(10);
  return id * 10;
}

async function report(ids) {
  let total = 0;
  ids.forEach(async (id) => {
    total += await getFare(id);
  });
  return total;
}

console.log(await report([1, 2, 3]));   // should be 60
`,
    hint: "forEach doesn't wait. It starts the jobs, and the next line returns right away. Which loop can wait?",
    answer: `async function getFare(id) {
  await sleep(10);
  return id * 10;
}

async function report(ids) {
  let total = 0;
  for (const id of ids) {
    const fare = await getFare(id);
    total += fare;
  }
  return total;
}

console.log(await report([1, 2, 3]));   // should be 60`,
    pick: ["report"],
    check: async (t) => {
      const r = await t.pick.report([1, 2, 3, 4]);
      if (r === 0) return "Still 0. The function returns before any fare arrives.";
      if (r === 40) return "Only the last fare was counted. Two jobs read the old total at the same time. Wait for the fare first, and then add it.";
      if (r !== 100) return "report([1, 2, 3, 4]) should be 100, but I got " + JSON.stringify(r) + ".";
      return await t.pick.report([]) === 0 || "With no ids, the total should be 0.";
    },
    quiz: [
      { q: "Which loop waits for <code>await</code>?", a: ["<code>for (const x of list)</code>", "<code>list.forEach(async ...)</code>", "Both"], why: "forEach ignores the promise that your function gives back." },
      { q: "An async function has no <code>await</code> in front of its call. What do you get?", a: ["A promise, not the answer", "The answer", "<code>null</code>"], why: "The answer arrives later. await opens the promise." }]
  },
  {
    id: "js-debounce", level: 3, lib: true, title: "Stop searching on every letter", goal: "Write debounce, a favorite interview task", steps: ["code", "explain"], uses: ["js-6", "srv-12"],
    know: "<code>setTimeout(fn, ms)</code> runs a function later and gives a timer. <code>clearTimeout(timer)</code> cancels it.",
    task: "A search box calls the server for every letter. Write <code>debounce(fn, ms)</code>. It returns a <strong>new function</strong>. That function waits until nobody has called it for <code>ms</code>, then runs <code>fn</code> <strong>one time</strong> with the <strong>last</strong> value.",
    starter: `function debounce(fn, ms) {

}

const search = debounce((word) => console.log("Searching:", word), 50);
search("a");
search("ad");
search("adobo");
await sleep(100);
`,
    hint: "Keep let timer outside the function you return. Every call cancels the old timer and starts a new one.",
    answer: `function debounce(fn, ms) {
  let timer;
  return (...values) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...values), ms);
  };
}

const search = debounce((word) => console.log("Searching:", word), 50);
search("a");
search("ad");
search("adobo");
await sleep(100);`,
    pick: ["debounce"],
    check: async (t) => {
      const nap = (ms) => new Promise((r) => setTimeout(r, ms)), got = [], f = t.pick.debounce((x) => got.push(x), 40);
      if (typeof f !== "function") return "debounce should return a new function.";
      f("a"); f("ad"); f("adobo");
      if (got.length) return "It ran right away. It should wait first.";
      await nap(90);
      if (!got.length) return "I waited, but fn never ran.";
      if (got.length > 1) return `It ran ${got.length} times. Cancel the old timer on every call.`;
      if (got[0] !== "adobo") return "It should run with the last value, adobo. I got " + JSON.stringify(got[0]) + ".";
      f("turon"); await nap(90);
      return got.length === 2 && got[1] === "turon" || "It should work again for the next search.";
    },
    explain: ["Interview question: “What is debounce, and when do you use it?”", "Debounce waits until the calls stop, and then runs the function once. I use it for a search box, so the server gets one request for the word and not one for every letter. The timer lives in a closure, and each call clears the old one."]
  },
  {
    id: "js-retry", level: 3, lib: true, title: "Try again, but not forever", goal: "Survive a server that fails sometimes", uses: ["srv-9", "js-debounce"],
    task: "The payment server fails sometimes. Write <code>retry(job, times)</code>. Run <code>job()</code> and return its answer. If it throws an error, try again, up to <code>times</code> tries <strong>in total</strong>. When the last try fails, <strong>throw that error</strong>.",
    starter: `async function retry(job, times) {

}

let n = 0;
const pay = async () => {
  n++;
  if (n < 3) throw new Error("Server is busy");
  return "Paid";
};
console.log(await retry(pay, 5), "after", n, "tries");
`,
    hint: "Use a for loop with try and catch inside. In the catch, throw the error only if this was the last try.",
    answer: `async function retry(job, times) {
  for (let i = 1; i <= times; i++) {
    try {
      return await job();
    } catch (error) {
      if (i === times) throw error;
    }
  }
}

let n = 0;
const pay = async () => {
  n++;
  if (n < 3) throw new Error("Server is busy");
  return "Paid";
};
console.log(await retry(pay, 5), "after", n, "tries");`,
    pick: ["retry"],
    check: async (t) => {
      let n = 0; const { retry } = t.pick, job = (bad) => async () => { n++; if (n <= bad) throw new Error("try " + n); return "ok"; };
      let a; try { a = await retry(job(2), 4); } catch (e) { return "It gave up too early. It had 4 tries, and the 3rd one works. Do you await the job inside try?"; }
      if (a !== "ok") return "Return the answer of the job.";
      if (n !== 3) return `The 3rd try worked, but the job ran ${n} times. Stop after a success.`;
      n = 0; let e = null; try { await retry(job(99), 3); } catch (x) { e = x; }
      if (!e) return "All the tries failed, but nobody found out. Throw the last error.";
      if (n !== 3) return `With 3 tries, the job should run 3 times, but it ran ${n} times.`;
      return e.message === "try 3" || "Throw the error from the last try.";
    },
    quiz: [
      { q: "Why wait longer between each new try?", a: ["The busy server gets time to recover", "It saves memory", "JavaScript requires it"], why: "This is called backoff. Without it, retries can make the problem worse." },
      { q: "Which request is dangerous to retry without a plan?", a: ["Pay 500 pesos", "Read the menu", "Check the time"], why: "The first try may have worked, so the person could pay two times." }]
  },
  {
    id: "js-slots", level: 3, title: "Free times of the clinic", goal: "Solve a real booking problem", steps: ["order", "code", "explain"], uses: ["js-loop", "js-12"],
    plan: ["Start at the opening time", "Work out when this visit would end", "Compare it with every booking", "Save the time if nothing overlaps", "Move to the next time, until closing"],
    task: "Times are in minutes: 540 is 9:00. Write <code>freeTimes(open, close, length, booked)</code>. Try every start from <code>open</code>, moving by <code>length</code>. Return the starts that <strong>fit before closing</strong> and <strong>don't overlap</strong> a booking like <code>{ start: 570, end: 600 }</code>. A visit may start exactly when another ends.",
    starter: `function freeTimes(open, close, length, booked) {

}

// 9:00 to 12:00, visits of 60 minutes. Someone is booked 9:30 to 10:00.
console.log(freeTimes(540, 720, 60, [{ start: 570, end: 600 }]));   // [600, 660]
`,
    hint: "Two times overlap when: start < b.end and end > b.start. Use booked.some( ) to look for one.",
    answer: `function freeTimes(open, close, length, booked) {
  const free = [];
  for (let start = open; start + length <= close; start += length) {
    const end = start + length;
    const taken = booked.some((b) => start < b.end && end > b.start);
    if (!taken) free.push(start);
  }
  return free;
}

// 9:00 to 12:00, visits of 60 minutes. Someone is booked 9:30 to 10:00.
console.log(freeTimes(540, 720, 60, [{ start: 570, end: 600 }]));   // [600, 660]`,
    check: `const r = (...a) => { const x = freeTimes(...a); return Array.isArray(x) ? x.join() : String(x); };
      if (r(540, 660, 60, []) === "undefined") return "Return a list of free times.";
      if (r(540, 660, 60, []) !== "540,600") return "From 540 to 660 with no bookings, I expect 540, 600. I got " + r(540, 660, 60, []) + ".";
      if (r(540, 650, 60, []) !== "540") return "A visit at 600 would end at 660, after closing at 650. Don't offer it.";
      if (r(540, 720, 60, [{ start: 600, end: 660 }]) !== "540,660") return "Someone is booked 600 to 660, so 540 and 660 are free. I got " + r(540, 720, 60, [{ start: 600, end: 660 }]) + ".";
      if (r(540, 720, 60, [{ start: 570, end: 580 }]) !== "600,660") return "A short booking in the middle of a visit also makes it taken. Check 570 to 580.";
      return r(540, 720, 60, [{ start: 500, end: 800 }]) === "" || "A booking can cover the whole day. Then nothing is free.";`,
    explain: ["How do you check if two times overlap, and why is it better than checking if they are equal?", "Two times overlap when the first starts before the second ends, and ends after the second starts. Checking only equal starts misses visits that begin in the middle of another one, and that causes double bookings."]
  }
]);

// ---------- Database ----------
const SHOP = `CREATE TABLE buyers (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO buyers (name) VALUES ('Ana'), ('Ben'), ('Carla');
CREATE TABLE sales (id INTEGER PRIMARY KEY, buyer_id INTEGER, item TEXT, price INTEGER);
INSERT INTO sales (buyer_id, item, price) VALUES (1, 'Shirt', 300), (1, 'Shoes', 900), (2, 'Cap', 150);`;
const VISITS = `CREATE TABLE visits (id INTEGER PRIMARY KEY, doctor TEXT, patient TEXT, day TEXT, status TEXT);
INSERT INTO visits (doctor, patient, day, status) VALUES ('Cruz', 'Lea', '2027-01-05', 'done'), ('Cruz', 'Marco', '2027-01-06', 'cancelled'), ('Reyes', 'Lea', '2027-02-10', 'done'), ('Cruz', 'Nina', '2027-02-11', 'done'), ('Reyes', 'Marco', '2027-01-20', 'done');`;
more("sql", "sql", [
  {
    id: "sql-left", level: 2, title: "Who never bought?", goal: "Keep people who have no match", seed: SHOP, uses: ["sql-9", "sql-11"],
    know: "<code>JOIN</code> drops rows without a match. <code>LEFT JOIN</code> keeps every row of the first table. <code>COUNT(sales.id)</code> counts only the real matches.",
    task: "Show the <code>name</code> of <strong>every buyer</strong> and <strong>how many</strong> sales they have. Carla bought nothing, so she must show <strong>0</strong>. Sort by name.",
    hint: "FROM buyers LEFT JOIN sales ON ..., then GROUP BY buyers.id. COUNT(*) would give Carla 1, so count sales.id.",
    answer: "SELECT buyers.name, COUNT(sales.id)\nFROM buyers\nLEFT JOIN sales ON sales.buyer_id = buyers.id\nGROUP BY buyers.id\nORDER BY buyers.name;",
    check: (t) => {
      if (t.cols.length !== 2) return "Show two columns: the name and the number of sales.";
      if (!t.rows.some((r) => r[0] === "Carla")) return "Carla is missing. A normal JOIN drops people without sales.";
      if (t.rows.find((r) => r[0] === "Carla")[1] === 1) return "Carla shows 1, but she bought nothing. Count sales.id, not *.";
      if (!same(t.rows, [["Ana", 2], ["Ben", 1], ["Carla", 0]])) return "I expect Ana 2, Ben 1 and Carla 0, in this order.";
      return same(t.again("INSERT INTO buyers (name) VALUES ('Abe');")[0], ["Abe", 0]) || "It should also work when a new buyer signs up.";
    },
    quiz: [
      { q: "You need all patients, also those with no booking. Which join?", a: ["<code>LEFT JOIN</code> from patients", "<code>JOIN</code>", "No join can do this"], why: "The left table keeps all its rows." },
      { q: "What is in the columns of the second table when there is no match?", a: ["NULL, which means empty", "0", "The last row"], why: "COUNT of a column skips NULL, so you get 0." }]
  },
  {
    id: "sql-having", level: 2, title: "Only the big buyers", goal: "Filter totals, not rows", seed: SHOP, uses: ["sql-9", "sql-11"],
    know: "<code>WHERE</code> filters rows <strong>before</strong> they are grouped. <code>HAVING</code> filters the groups <strong>after</strong>.",
    task: "Show the <code>name</code> and the <strong>total spent</strong> of every buyer who spent <strong>500 or more</strong>.",
    hint: "The order is: SELECT, FROM, JOIN, GROUP BY, HAVING. In HAVING you can use SUM(sales.price).",
    answer: "SELECT buyers.name, SUM(sales.price)\nFROM buyers\nJOIN sales ON sales.buyer_id = buyers.id\nGROUP BY buyers.id\nHAVING SUM(sales.price) >= 500;",
    check: (t) => {
      if (!same(t.rows, [["Ana", 1200]])) return t.rows.some((r) => r[0] === "Ana" && r[1] === 900) ? "Ana spent 1200 in total. WHERE removed her shirt before the total. Use HAVING." : "I expect only Ana with 1200.";
      return same(t.again("INSERT INTO sales (buyer_id, item, price) VALUES (3, 'Sock', 250), (3, 'Belt', 250);").map((r) => r[1]).sort(), [1200, 500]) || "Carla buys two things for 250. Her total is exactly 500, so she should show too.";
    },
    quiz: [
      { q: "Show days with more than 10 bookings. Where does the 10 go?", a: ["<code>HAVING COUNT(*) > 10</code>", "<code>WHERE COUNT(*) > 10</code>", "<code>ORDER BY 10</code>"], why: "The count exists only after grouping." },
      { q: "You want totals, but only for cancelled bookings. Where does that filter go?", a: ["<code>WHERE</code>, before grouping", "<code>HAVING</code>", "<code>LIMIT</code>"], why: "It is about each row, so filter early. It is also faster." }]
  },
  {
    id: "sql-sub", level: 2, title: "More than average", goal: "Use one question inside another", seed: SHOP, uses: ["sql-2", "sql-9"],
    know: "A <strong>subquery</strong> is a SELECT in brackets. The database runs it first, and uses its answer in the bigger question.",
    task: "Show the <code>item</code> and <code>price</code> of every sale that costs <strong>more than the average price</strong>. Prices change, so don't type the average yourself.",
    hint: "WHERE price > (SELECT AVG(price) FROM sales)",
    answer: "SELECT item, price\nFROM sales\nWHERE price > (SELECT AVG(price) FROM sales);",
    check: (t) => {
      if (!same(t.rows, [["Shoes", 900]])) return "The average is 450, so only Shoes with 900 should show.";
      const r = t.again("INSERT INTO sales (buyer_id, item, price) VALUES (2, 'Ring', 9000);");
      return same(r, [["Ring", 9000]]) || "I added a ring for 9000. Now the average is higher, but your answer didn't follow it.";
    },
    quiz: [
      { q: "Which part runs first?", a: ["The SELECT inside the brackets", "The SELECT outside", "Both together"], why: "The outside needs its answer." },
      { q: "Why not write <code>WHERE price > AVG(price)</code>?", a: ["WHERE looks at one row, and has no average yet", "AVG is not real SQL", "It works fine"], why: "The average needs all the rows first." }]
  },
  {
    id: "sql-case", level: 3, title: "The boss wants a report", goal: "Count different things in one query", seed: VISITS, uses: ["sql-9", "sql-having"],
    know: "<code>CASE WHEN status = 'done' THEN 1 ELSE 0 END</code> is an if inside SQL. Put it in <code>SUM( )</code> and you count only the done ones.",
    task: "Make one row for each <code>doctor</code>, with <strong>three columns</strong>: the doctor, how many visits are <code>done</code>, and how many are <code>cancelled</code>. Sort by doctor.",
    hint: "Use SUM(CASE ... END) two times, with a comma between them. GROUP BY doctor.",
    answer: "SELECT doctor,\n  SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END),\n  SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END)\nFROM visits\nGROUP BY doctor\nORDER BY doctor;",
    check: (t) => {
      if (t.cols.length !== 3) return "I need 3 columns: doctor, done and cancelled.";
      if (t.rows.length !== 2) return "I need one row for each doctor. Group them.";
      if (!same(t.rows, [["Cruz", 2, 1], ["Reyes", 2, 0]])) return "I expect Cruz 2 and 1, and Reyes 2 and 0. The 0 should be a number, not empty.";
      return same(t.again("INSERT INTO visits (doctor, patient, day, status) VALUES ('Abad', 'Omar', '2027-03-01', 'cancelled');")[0], ["Abad", 0, 1]) || "A new doctor with one cancelled visit should show 0 and 1.";
    },
    quiz: [
      { q: "What does <code>SUM(CASE WHEN paid = 1 THEN price ELSE 0 END)</code> give?", a: ["The total of the paid ones only", "The number of rows", "The highest price"], why: "Unpaid rows add 0." },
      { q: "Why make the report in SQL and not load all rows into JavaScript?", a: ["The database sends only a few rows, so it is fast", "JavaScript can't add", "SQL is more secure"], why: "With a million visits, moving them all is slow." }]
  },
  {
    id: "sql-latest", level: 3, title: "The last visit of everyone", goal: "Solve a classic SQL interview problem", steps: ["code", "explain"], seed: VISITS, uses: ["sql-sub", "sql-9"],
    task: "For <strong>each patient</strong>, show the <code>patient</code>, <code>day</code> and <code>doctor</code> of their <strong>latest</strong> visit only. Sort by patient. The doctor must be the one from that same visit.",
    hint: "Think of each row and ask: is this day the MAX(day) for this patient? Give the outside table a short name, like v, and compare inside a subquery.",
    answer: "SELECT v.patient, v.day, v.doctor\nFROM visits v\nWHERE v.day = (SELECT MAX(day) FROM visits WHERE patient = v.patient)\nORDER BY v.patient;",
    check: (t) => {
      if (t.cols.length !== 3) return "Show 3 columns: patient, day and doctor.";
      if (t.rows.length !== 3) return `There are 3 patients, but I see ${t.rows.length} rows. Each patient needs exactly one.`;
      if (!same(t.rows, [["Lea", "2027-02-10", "Reyes"], ["Marco", "2027-01-20", "Reyes"], ["Nina", "2027-02-11", "Cruz"]])) return "Check Lea: her latest visit is 2027-02-10 with Reyes. Sort by patient.";
      const lea = t.again("INSERT INTO visits (doctor, patient, day, status) VALUES ('Tan', 'Lea', '2027-05-01', 'done');")[0];
      return same(lea, ["Lea", "2027-05-01", "Tan"]) || "I gave Lea a newer visit with Tan, but it doesn't show.";
    },
    explain: ["Interview question: “How do you get the latest row for each customer?”", "For every row, I compare its date with the highest date of the same customer, using a subquery with MAX. Then only the latest row stays, and all its columns belong together. ROW_NUMBER() with PARTITION BY customer is another good way."]
  },
  {
    id: "sql-overlap", level: 3, title: "Find the double bookings", goal: "Join a table with itself", uses: ["sql-11", "js-slots"],
    seed: `CREATE TABLE bookings (id INTEGER PRIMARY KEY, doctor TEXT, patient TEXT, starts INTEGER, ends INTEGER);
INSERT INTO bookings (doctor, patient, starts, ends) VALUES ('Cruz', 'Lea', 540, 600), ('Cruz', 'Marco', 570, 630), ('Reyes', 'Nina', 540, 600), ('Cruz', 'Omar', 630, 660);`,
    know: "A table can join itself. Give it two short names: <code>FROM bookings a JOIN bookings b ON ...</code>",
    task: "The clinic has angry patients. Find every pair with the <strong>same doctor</strong> at <strong>overlapping times</strong>. Show the two patients, the smaller id first. Each pair must show <strong>one time</strong>. When one visit starts exactly when another ends, it is fine.",
    hint: "ON needs four rules: same doctor, a.id < b.id, a.starts < b.ends, and b.starts < a.ends.",
    answer: "SELECT a.patient, b.patient\nFROM bookings a\nJOIN bookings b\n  ON a.doctor = b.doctor\n  AND a.id < b.id\n  AND a.starts < b.ends\n  AND b.starts < a.ends;",
    check: (t) => {
      const list = (rows) => rows.map((r) => r.join("+")).sort().join();
      if (t.rows.some((r) => r[0] === r[1])) return "A booking is matched with itself. Compare the ids.";
      if (list(t.rows) === "Lea+Marco,Marco+Lea") return "The same pair shows two times. Use a.id < b.id.";
      if (t.rows.some((r) => r.includes("Nina"))) return "Nina has another doctor, so she is fine. Compare the doctors.";
      if (t.rows.some((r) => r.includes("Omar"))) return "Omar starts exactly when Marco ends. That is allowed.";
      if (list(t.rows) !== "Lea+Marco") return "I expect one pair: Lea and Marco.";
      return list(t.again("INSERT INTO bookings (doctor, patient, starts, ends) VALUES ('Reyes', 'Pia', 550, 560);")) === "Lea+Marco,Nina+Pia" || "I added Pia inside the time of Nina, with the same doctor. That is a double booking too.";
    },
    quiz: [
      { q: "Why <code>a.id < b.id</code> and not <code>a.id != b.id</code>?", a: ["So each pair shows only one time", "It is easier to read", "The ids must be sorted"], why: "With != you get Lea and Marco, and also Marco and Lea." },
      { q: "Which column helps the database find bookings faster with an index?", a: ["The one you search with often, like doctor", "Every column", "Only the name"], why: "An index speeds up reading, but it makes saving a little slower." }]
  }
]);

// ---------- React ----------
more("react", "react", [
  {
    id: "react-form2", level: 2, title: "A form that helps people", goal: "Show clear errors in a form", uses: ["react-7", "react-9"],
    task: "Finish the sign-up form. On click: if the name is empty, show <strong>Please type your name</strong>. If the phone doesn't have <strong>11 digits</strong>, show <strong>Phone needs 11 digits</strong>. If both are fine, show <strong>Welcome</strong> with the name, and no errors.",
    starter: `import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function signUp() {

  }

  return (
    <div>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <button onClick={signUp}>Sign up</button>
    </div>
  );
}
`,
    hint: "Keep a list of errors in state. In signUp, make an empty list, push every problem you find, and save it. /^\\d{11}$/.test(phone) checks for exactly 11 digits.",
    answer: `import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState([]);
  const [done, setDone] = useState(false);

  function signUp() {
    const found = [];
    if (!name.trim()) found.push("Please type your name");
    if (!/^\\d{11}$/.test(phone)) found.push("Phone needs 11 digits");
    setErrors(found);
    setDone(found.length === 0);
  }

  return (
    <div>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <button onClick={signUp}>Sign up</button>
      {errors.map((error) => <p key={error}>{error}</p>)}
      {done && <p>Welcome {name}</p>}
    </div>
  );
}`,
    check: async (t) => {
      const [n, p] = t.$$("input"), b = t.$("button"), has = (w) => t.host.textContent.includes(w), N = "Please type your name", P = "Phone needs 11 digits";
      if (!n || !p || !b) return "Keep the two boxes and the button.";
      if (has(N) || has(P)) return "Don't show errors before the person clicks.";
      await t.click(b);
      if (!has(N) || !has(P)) return "With empty boxes, both errors should show.";
      await t.type(n, "Ken"); await t.type(p, "12345"); await t.click(b);
      if (has(N)) return "The name is filled in now, but its error is still there.";
      if (!has(P)) return "12345 is too short. The phone error should show.";
      await t.type(p, "0917123456x"); await t.click(b);
      if (!has(P)) return "0917123456x has a letter in it. Accept only digits.";
      await t.type(p, "09171234567"); await t.click(b);
      return has("Welcome") && has("Ken") && !has(P) || "With a good name and phone, show Welcome and the name, and no errors.";
    },
    quiz: [
      { q: "The page checks the form. Must the server check it too?", a: ["Yes, always", "No, once is enough", "Only for phones"], why: "Anyone can skip the page and send a request directly." },
      { q: "Which error message is best?", a: ["Phone needs 11 digits", "Invalid input", "Error 400"], why: "It tells the person how to fix it." }]
  },
  {
    id: "react-stale", level: 2, bug: true, title: "Fix it: only one is added", goal: "Understand how state really updates", uses: ["react-4", "react-5"],
    task: "The button <strong>Add 3</strong> should add three passengers, but it adds only <strong>one</strong>. Keep the three <code>setCount</code> lines, and fix them.",
    starter: `import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return (
    <div>
      <p>Passengers: {count}</p>
      <button onClick={addThree}>Add 3</button>
    </div>
  );
}
`,
    hint: "In all three lines, count is still 0. You can give setCount a function. It receives the newest value: (old) => old + 1.",
    answer: `import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((old) => old + 1);
    setCount((old) => old + 1);
    setCount((old) => old + 1);
  }

  return (
    <div>
      <p>Passengers: {count}</p>
      <button onClick={addThree}>Add 3</button>
    </div>
  );
}`,
    check: async (t) => {
      const n = () => (t.host.textContent.match(/Passengers:\s*(-?\d+)/) || [])[1];
      if ((t.source.match(/setCount\(/g) || []).length < 3) return "Keep three setCount lines. The goal is to learn why they fail.";
      if (n() !== "0") return "Start at Passengers: 0.";
      await t.click(t.$("button"));
      if (n() === "1") return "Still 1. Each line says: make it 0 + 1.";
      if (n() !== "3") return "After one click it should be 3, but it is " + n() + ".";
      await t.click(t.$("button"));
      return n() === "6" || "After the second click it should be 6.";
    },
    quiz: [
      { q: "Right after <code>setCount(5)</code>, what is <code>count</code> on the next line?", a: ["Still the old value", "5", "undefined"], why: "The new value arrives when React draws the component again." },
      { q: "When should you use <code>setCount((old) => old + 1)</code>?", a: ["When the new value depends on the old one", "Never", "Only with text"], why: "Then you always start from the newest value." }]
  },
  {
    id: "react-cart", level: 3, title: "Shopping cart", goal: "Build a cart with quantities and a total", steps: ["order", "code", "explain"], uses: ["react-7", "react-9", "js-group"],
    plan: ["Decide the state: how many of each dish", "Add one when a dish is clicked", "Show only the dishes with 1 or more", "Take one away when Remove is clicked", "Work out the total from the state"],
    task: "Build an order page for <strong>Adobo (80)</strong> and <strong>Turon (20)</strong>. Buttons <code>Add Adobo</code> and <code>Add Turon</code>. Each dish in the cart is <strong>one</strong> <code>&lt;li&gt;</code> that shows its name and quantity, like <strong>Adobo x 2</strong>, and has a button <code>Remove Adobo</code> that takes away <strong>one</strong>. At 0, the line goes away. Always show <strong>Total: 180</strong> with the real number.",
    starter: `import { useState } from "react";

const menu = [
  { name: "Adobo", price: 80 },
  { name: "Turon", price: 20 }
];

function App() {

}
`,
    hint: "The state can be one object: { Adobo: 2, Turon: 1 }. Don't keep the total in state. Work it out from the cart, so it can never be wrong.",
    answer: `import { useState } from "react";

const menu = [
  { name: "Adobo", price: 80 },
  { name: "Turon", price: 20 }
];

function App() {
  const [cart, setCart] = useState({});

  function change(name, amount) {
    setCart((old) => ({ ...old, [name]: (old[name] || 0) + amount }));
  }

  const inCart = menu.filter((dish) => cart[dish.name] > 0);
  const total = inCart.reduce((sum, dish) => sum + dish.price * cart[dish.name], 0);

  return (
    <div>
      {menu.map((dish) => (
        <button key={dish.name} onClick={() => change(dish.name, 1)}>Add {dish.name}</button>
      ))}
      <ul>
        {inCart.map((dish) => (
          <li key={dish.name}>
            {dish.name} x {cart[dish.name]}
            <button onClick={() => change(dish.name, -1)}>Remove {dish.name}</button>
          </li>
        ))}
      </ul>
      <p>Total: {total}</p>
    </div>
  );
}`,
    check: async (t) => {
      const b = (w) => t.$$("button").find((x) => x.textContent.trim() === w), li = () => t.$$("li"), total = () => (t.host.textContent.match(/Total:\s*(\d+)/) || [])[1];
      if (!b("Add Adobo") || !b("Add Turon")) return "I need the buttons Add Adobo and Add Turon.";
      if (total() !== "0") return "An empty cart should show Total: 0.";
      if (li().length) return "The cart should start empty.";
      await t.click(b("Add Adobo")); await t.click(b("Add Adobo")); await t.click(b("Add Turon"));
      if (li().length !== 2) return `Adobo two times and Turon one time should make 2 lines, not ${li().length}.`;
      if (!/Adobo\s*x\s*2/.test(li()[0].textContent)) return "The line should say Adobo x 2.";
      if (total() !== "180") return "2 Adobo and 1 Turon cost 180, but the page says " + total() + ".";
      if (!b("Remove Adobo") || !b("Remove Turon")) return "Each line needs its Remove button.";
      await t.click(b("Remove Adobo"));
      if (total() !== "100" || li().length !== 2) return "Remove should take away only one Adobo. Then the total is 100.";
      await t.click(b("Remove Turon"));
      return li().length === 1 && total() === "80" || "At 0, the line should go away, and the total should be 80.";
    },
    explain: ["Why is the total not in state?", "The total can be worked out from the cart. If I keep it in its own state, I must update two things every time, and one day they won't match. So I keep only the cart in state, and calculate the total when the page draws."]
  },
  {
    id: "react-load", level: 3, title: "When the internet fails", goal: "Handle loading, errors and trying again", uses: ["srv-8", "srv-9"],
    setup: `let n = 0; const app = express(); app.get("/api/routes", (req, res) => { n++; if (n === 1) return res.status(500).json({ error: "Down" }); res.json([{ id: 1, name: "Imus" }, { id: 2, name: "Dasma" }]); });`,
    task: "This page crashes when the server fails. Show <strong>Loading...</strong> while it waits. If the server fails, show <strong>Something went wrong</strong> and a button <code>Try again</code> that really tries again. When it works, show the routes. Here, the server fails the first time.",
    starter: `import { useState, useEffect } from "react";

function App() {
  const [routes, setRoutes] = useState([]);

  async function load() {
    const res = await fetch("/api/routes");
    setRoutes(await res.json());
  }

  useEffect(() => { load(); }, []);

  return (
    <ul>
      {routes.map((route) => <li key={route.id}>{route.name}</li>)}
    </ul>
  );
}
`,
    hint: "Add a state named status: loading, error or ready. fetch doesn't throw for a 500, so check res.ok yourself. Set loading again at the start of load.",
    answer: `import { useState, useEffect } from "react";

function App() {
  const [routes, setRoutes] = useState([]);
  const [status, setStatus] = useState("loading");

  async function load() {
    setStatus("loading");
    try {
      const res = await fetch("/api/routes");
      if (!res.ok) throw new Error("Server error");
      setRoutes(await res.json());
      setStatus("ready");
    } catch (error) {
      setStatus("error");
    }
  }

  useEffect(() => { load(); }, []);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") {
    return (
      <div>
        <p>Something went wrong</p>
        <button onClick={load}>Try again</button>
      </div>
    );
  }
  return (
    <ul>
      {routes.map((route) => <li key={route.id}>{route.name}</li>)}
    </ul>
  );
}`,
    check: async (t) => {
      const has = (w) => t.host.textContent.includes(w);
      if (!has("Something went wrong")) return "The server failed, but the page doesn't say so. Check res.ok.";
      if (has("Loading")) return "Loading... should go away when the answer comes.";
      const b = t.$("button"); if (!b || !/try again/i.test(b.textContent)) return "Add a Try again button.";
      b.click(); await t.wait(2);
      if (!has("Loading")) return "After Try again, show Loading... while the page waits.";
      await t.wait(80);
      if (t.calls() !== 2) return `The page called the server ${t.calls()} times. It should be 2: one at the start, one for Try again.`;
      return t.$$("li").length === 2 && !has("Something went wrong") || "After Try again, the 2 routes should show, and the error should go away.";
    },
    quiz: [
      { q: "The server answers 500. Does <code>fetch</code> throw an error?", a: ["No, you must check <code>res.ok</code>", "Yes, always", "Only in React"], why: "fetch throws only when there is no answer at all." },
      { q: "Which screens does a page with data need?", a: ["Loading, error, empty and ready", "Only ready", "Ready and error"], why: "Real people see all four." }]
  },
  {
    id: "react-undo", level: 3, title: "Undo and redo", goal: "Manage harder state with a reducer", steps: ["code", "explain"], uses: ["react-stale", "react-cart"],
    know: "<code>const [state, dispatch] = useReducer(reducer, start)</code>. You send an action with <code>dispatch(\"add\")</code>, and <code>reducer(state, action)</code> returns the <strong>new</strong> state. All the rules are in one place.",
    task: "Make a counter that shows <strong>Riders: 0</strong>, with the buttons <code>Add</code>, <code>Undo</code> and <code>Redo</code>. Undo goes one step back, and Redo goes one step forward. After Undo, a new <code>Add</code> <strong>clears</strong> the redo steps. Undo at the start does nothing.",
    starter: `import { useReducer } from "react";

const start = { past: [], now: 0, next: [] };

function reducer(state, action) {
  return state;
}

function App() {
  const [state, dispatch] = useReducer(reducer, start);

  return (
    <div>
      <p>Riders: {state.now}</p>
      <button onClick={() => dispatch("add")}>Add</button>
      <button onClick={() => dispatch("undo")}>Undo</button>
      <button onClick={() => dispatch("redo")}>Redo</button>
    </div>
  );
}
`,
    hint: "add: put now at the end of past, and empty next. undo: take the last of past, and put now at the front of next. redo is the opposite. Always make new lists.",
    answer: `import { useReducer } from "react";

const start = { past: [], now: 0, next: [] };

function reducer(state, action) {
  const { past, now, next } = state;
  if (action === "add") {
    return { past: [...past, now], now: now + 1, next: [] };
  }
  if (action === "undo" && past.length > 0) {
    return { past: past.slice(0, -1), now: past[past.length - 1], next: [now, ...next] };
  }
  if (action === "redo" && next.length > 0) {
    return { past: [...past, now], now: next[0], next: next.slice(1) };
  }
  return state;
}

function App() {
  const [state, dispatch] = useReducer(reducer, start);

  return (
    <div>
      <p>Riders: {state.now}</p>
      <button onClick={() => dispatch("add")}>Add</button>
      <button onClick={() => dispatch("undo")}>Undo</button>
      <button onClick={() => dispatch("redo")}>Redo</button>
    </div>
  );
}`,
    check: async (t) => {
      const n = () => (t.host.textContent.match(/Riders:\s*(-?\d+)/) || [])[1], go = async (w) => { const b = t.$$("button").find((x) => x.textContent.trim() === w); if (!b) throw new Error(`The button ${w} is missing`); await t.click(b); return n(); };
      if (n() !== "0") return "Start with Riders: 0.";
      if (await go("Undo") !== "0") return "Undo at the start should do nothing.";
      await go("Add"); if (await go("Add") !== "2") return "Two clicks on Add should give 2.";
      if (await go("Undo") !== "1") return "Undo should go back to 1.";
      if (await go("Undo") !== "0") return "A second Undo should go back to 0.";
      if (await go("Redo") !== "1") return "Redo should go forward to 1.";
      if (await go("Add") !== "2") return "Add should give 2 now.";
      if (await go("Redo") !== "2") return "A new Add should clear the redo steps, so Redo does nothing.";
      return await go("Undo") === "1" || "Undo should still work after that.";
    },
    explain: ["Interview question: “When do you use useReducer and not useState?”", "I use useState for simple values. When one action changes several things together, or there are many rules, I use useReducer. All the changes are in one function, so it is easy to read and easy to test."]
  }
]);

// ---------- Mix them ----------
more("mix", "js", [
  {
    id: "mix-stock", level: 3, title: "Never sell what you don't have", goal: "Protect the stock when people buy", steps: ["order", "code", "explain"], uses: ["mix-2", "sql-7", "js-find"],
    seed: `CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, stock INTEGER);
INSERT INTO products (name, stock) VALUES ('Mask', 5), ('Gloves', 1);
CREATE TABLE sold (id INTEGER PRIMARY KEY, product_id INTEGER, amount INTEGER);`,
    plan: ["Refuse a bad amount", "Find the product", "Refuse if the stock is too low", "Lower the stock", "Save the sale"],
    task: "Write <code>sell(id, amount)</code>. Return <code>\"No such product\"</code>, <code>\"Bad amount\"</code> (under 1) or <code>\"Not enough stock\"</code> when something is wrong, and change <strong>nothing</strong>. If all is fine, lower the <code>stock</code>, add a row to <code>sold</code>, and return <code>\"Sold\"</code>.",
    starter: `function sell(id, amount) {

}

console.log(sell(1, 2));
console.log(sell(2, 5));
console.log(db("SELECT * FROM products"));
`,
    hint: "db always gives a list, so the product is db(...)[0]. Do all the checks first, and only then UPDATE and INSERT.",
    answer: `function sell(id, amount) {
  if (!(amount >= 1)) return "Bad amount";
  const product = db("SELECT * FROM products WHERE id = ?", [id])[0];
  if (!product) return "No such product";
  if (product.stock < amount) return "Not enough stock";

  db("UPDATE products SET stock = stock - ? WHERE id = ?", [amount, id]);
  db("INSERT INTO sold (product_id, amount) VALUES (?, ?)", [id, amount]);
  return "Sold";
}

console.log(sell(1, 2));
console.log(sell(2, 5));
console.log(db("SELECT * FROM products"));`,
    pick: ["sell"],
    check: async (t) => {
      const { sell } = t.pick, reset = () => { t.db("UPDATE products SET stock = 5 WHERE id = 1"); t.db("UPDATE products SET stock = 1 WHERE id = 2"); t.db("DELETE FROM sold"); };
      const stock = (id) => t.db("SELECT stock FROM products WHERE id = ?", [id])[0].stock, sold = () => t.db("SELECT * FROM sold");
      reset(); const a = sell(1, 2);
      if (a !== "Sold") return "sell(1, 2) should return Sold, but I got " + JSON.stringify(a) + ".";
      if (stock(1) !== 3) return "There were 5 masks and 2 were sold. The stock should be 3, but it is " + stock(1) + ".";
      if (stock(2) !== 1) return "The stock of another product changed too. Add WHERE id = ?.";
      if (sold().length !== 1 || sold()[0].product_id !== 1 || sold()[0].amount !== 2) return "Save the sale in the sold table, with product_id and amount.";
      if (sell(2, 1) !== "Sold") return "Selling the very last one should work.";
      if (sell(2, 1) !== "Not enough stock" || stock(2) !== 0) return "There are no gloves left. Return Not enough stock, and don't go under 0.";
      if (sell(99, 1) !== "No such product") return "For id 99, return No such product.";
      if (sell(1, -5) !== "Bad amount") return "Someone tried to buy -5 to get more stock! Return Bad amount.";
      return stock(1) === 3 && sold().length === 2 || "Something changed even though the sale was refused.";
    },
    explain: ["Interview question: “Two people buy the last item at the same time. What can go wrong?”", "Both can see stock 1, and both buy, so the stock becomes -1. To stop it, I check and lower the stock in one step: UPDATE products SET stock = stock - 1 WHERE id = ? AND stock >= 1. Then I look at how many rows changed. A transaction keeps the sale and the stock together."]
  },
  {
    id: "mix-report", level: 3, kind: "react", title: "Income dashboard", goal: "Build a report page from raw data", steps: ["code", "explain"], uses: ["mix-4", "sql-9", "react-9"],
    seed: `CREATE TABLE trips (id INTEGER PRIMARY KEY, route TEXT, day TEXT, income INTEGER);
INSERT INTO trips (route, day, income) VALUES ('Imus', 'Mon', 500), ('Dasma', 'Mon', 300), ('Imus', 'Tue', 700), ('Bacoor', 'Tue', 250);`,
    task: "Build a dashboard from the table <code>trips</code>. Make one button for <strong>each route</strong> in the database, and a button <code>All</code>. Show one <code>&lt;li&gt;</code> for each trip of the picked route, and <strong>Income: 1750</strong> with the real total of what is shown. Start with All.",
    starter: `import { useState } from "react";

function App() {

}
`,
    hint: "SELECT DISTINCT route FROM trips gives each route once. Keep only the picked route in state, and work out the list and the total from it.",
    answer: `import { useState } from "react";

function App() {
  const [picked, setPicked] = useState("All");
  const routes = db("SELECT DISTINCT route FROM trips ORDER BY route");
  const all = db("SELECT * FROM trips");
  const trips = picked === "All" ? all : all.filter((trip) => trip.route === picked);
  const income = trips.reduce((sum, trip) => sum + trip.income, 0);

  return (
    <div>
      <button onClick={() => setPicked("All")}>All</button>
      {routes.map((r) => (
        <button key={r.route} onClick={() => setPicked(r.route)}>{r.route}</button>
      ))}
      <h2>Income: {income}</h2>
      <ul>
        {trips.map((trip) => <li key={trip.id}>{trip.route}, {trip.day}: {trip.income}</li>)}
      </ul>
    </div>
  );
}`,
    check: async (t) => {
      const b = (w) => t.$$("button").find((x) => x.textContent.trim() === w), n = () => (t.host.textContent.match(/Income:\s*(\d+)/) || [])[1], li = () => t.$$("li").length;
      for (const w of ["All", "Imus", "Dasma", "Bacoor"]) if (!b(w)) return `I can't find the button ${w}.`;
      if (t.$$("button").length !== 4) return "Imus has two trips, but it needs only one button. Use DISTINCT.";
      if (li() !== 4 || n() !== "1750") return "At the start, show all 4 trips and Income: 1750.";
      await t.click(b("Imus")); if (li() !== 2 || n() !== "1200") return "For Imus, show 2 trips and Income: 1200.";
      t.q("INSERT INTO trips (route, day, income) VALUES ('Bacoor', 'Wed', 50)");
      await t.click(b("Bacoor")); if (n() !== "300") return "I added a new Bacoor trip of 50. Income should be 300, so read the numbers from the database.";
      await t.click(b("All")); return li() === 5 || "All should show every trip again.";
    },
    explain: ["What do you keep in state here, and what do you calculate?", "I keep only the picked route in state. The trips come from the database, and the list and the total are calculated from both. One small piece of state means fewer bugs."]
  }
]);

// ---------- Backend ----------
more("server", "js", [
  {
    id: "srv-page", level: 2, lib: true, title: "A million rows, page by page", goal: "Send big lists in small pages", uses: ["srv-1", "srv-4", "sql-4"],
    seed: "CREATE TABLE trips (id INTEGER PRIMARY KEY, route TEXT);\nINSERT INTO trips (route) VALUES ('Imus'), ('Dasma'), ('Bacoor'), ('Silang'), ('Naic');",
    know: "In SQL, <code>LIMIT 2 OFFSET 4</code> means: skip 4 rows, then give 2. From <code>/trips?page=3</code> you read <code>req.query.page</code>, and it is always <strong>text</strong>.",
    task: "Make <code>GET /trips?page=2</code> with <strong>2 trips on each page</strong>, sorted by id. Answer <code>{ items, page, pages }</code>, where <code>pages</code> is the number of pages. Without a page, use 1. If the page is not a whole number of 1 or more, answer <strong>400</strong>.",
    starter: `const app = express();
const SIZE = 2;

app.get("/trips", (req, res) => {

});

console.log(await request("GET", "/trips?page=2"));
`,
    hint: "Skip (page - 1) * SIZE rows. The number of pages is Math.ceil(total / SIZE). Number.isInteger helps with the check.",
    answer: `const app = express();
const SIZE = 2;

app.get("/trips", (req, res) => {
  const page = Number(req.query.page || 1);
  if (!Number.isInteger(page) || page < 1) {
    return res.status(400).json({ error: "Page must be 1 or more" });
  }
  const items = db("SELECT * FROM trips ORDER BY id LIMIT ? OFFSET ?", [SIZE, (page - 1) * SIZE]);
  const total = db("SELECT COUNT(*) AS n FROM trips")[0].n;
  res.json({ items, page, pages: Math.ceil(total / SIZE) });
});

console.log(await request("GET", "/trips?page=2"));`,
    check: async (t) => {
      const g = (q) => t.request("GET", "/trips" + q), ids = (r) => ((r.body && r.body.items) || []).map((x) => x.id).join();
      const two = await g("?page=2");
      if (two.status !== 200 || !two.body || !Array.isArray(two.body.items)) return "Answer with { items, page, pages }.";
      if (ids(two) !== "3,4") return "Page 2 should have the trips 3 and 4. I got " + (ids(two) || "nothing") + ".";
      if (two.body.page !== 2) return "page should be the number 2, not text.";
      if (two.body.pages !== 3) return "5 trips with 2 on a page make 3 pages. I got " + two.body.pages + ".";
      if (ids(await g("")) !== "1,2") return "Without a page, send the first page.";
      if (ids(await g("?page=3")) !== "5") return "The last page has only trip 5.";
      for (const bad of ["0", "-1", "abc", "1.5"]) if ((await g("?page=" + bad)).status !== 400) return `page=${bad} should get 400.`;
      return true;
    },
    quiz: [
      { q: "Why not send all the rows?", a: ["It is slow and uses a lot of memory", "JSON has a limit of 100 rows", "SQL can't do it"], why: "A phone doesn't need a million rows to show 20." },
      { q: "With 10 on a page, how many rows do you skip for page 4?", a: ["30", "40", "4"], why: "(4 - 1) x 10." }]
  },
  {
    id: "srv-inject", level: 2, lib: true, bug: true, title: "Fix it: the search that leaks data", goal: "Close a real security hole", uses: ["srv-4", "mix-2"],
    seed: "CREATE TABLE patients (id INTEGER PRIMARY KEY, name TEXT, phone TEXT);\nINSERT INTO patients (name, phone) VALUES ('Lea', '0917'), ('Marco', '0918'), ('Bea', '0919');",
    task: "A hacker typed <code>x' OR '1'='1</code> in the search and got <strong>every patient</strong>. This is <strong>SQL injection</strong>. Fix the search. Also, <code>sort</code> may be only <code>name</code> or <code>id</code>. For anything else, answer <strong>400</strong>.",
    starter: `const app = express();

app.get("/patients", (req, res) => {
  const { name, sort = "id" } = req.query;
  const rows = db("SELECT * FROM patients WHERE name = '" + name + "' ORDER BY " + sort);
  res.json(rows);
});

const trick = encodeURIComponent("x' OR '1'='1");
console.log(await request("GET", "/patients?name=" + trick));
`,
    hint: "Values go in with ? and a list. A column name can't use ?, so compare sort with a list of allowed names first.",
    answer: `const app = express();

app.get("/patients", (req, res) => {
  const { name, sort = "id" } = req.query;
  if (!["id", "name"].includes(sort)) {
    return res.status(400).json({ error: "You can sort by id or name" });
  }
  const rows = db("SELECT * FROM patients WHERE name = ? ORDER BY " + sort, [name]);
  res.json(rows);
});

const trick = encodeURIComponent("x' OR '1'='1");
console.log(await request("GET", "/patients?name=" + trick));`,
    check: async (t) => {
      const g = (n, s) => t.request("GET", "/patients?name=" + encodeURIComponent(n) + (s ? "&sort=" + encodeURIComponent(s) : ""));
      const lea = await g("Lea"); if (lea.status !== 200 || lea.body.length !== 1) return "A normal search for Lea should still find 1 patient.";
      let r; try { r = await g("x' OR '1'='1"); } catch (e) { return "The trick now breaks the server. Use ? for the name."; }
      if (r.status === 200 && r.body.length) return `The trick still leaks ${r.body.length} patients. Use ? for the name.`;
      try { r = await g("O'Brien"); } catch (e) { return "A real name like O'Brien breaks the server. Use ? for the name."; }
      let s; try { s = await g("Lea", "phone; DROP TABLE patients"); } catch (e) { return "A strange sort goes straight into the SQL. Check it first."; }
      if (s.status !== 400) return "A strange sort should get 400.";
      return (await g("Lea", "name")).status === 200 || "Sorting by name should still work.";
    },
    quiz: [
      { q: "Why does <code>?</code> stop SQL injection?", a: ["The value can never become part of the command", "It hides the value", "It deletes quotes"], why: "The database gets the command and the value separately." },
      { q: "Where else can bad input come from?", a: ["Headers, links and files too", "Only from forms", "Only from hackers"], why: "Everything that comes from outside must be checked." }]
  },
  {
    id: "srv-cache2", level: 2, lib: true, title: "A cache that doesn't lie", goal: "Keep a cache fast and also correct", uses: ["srv-13"],
    seed: "CREATE TABLE dishes (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO dishes (name) VALUES ('Adobo'), ('Turon');",
    task: "The menu is read thousands of times. Keep the answer of <code>readMenu()</code> in a cache for <strong>100 ms</strong>. When a new dish is saved, the next <code>GET</code> must show it <strong>right away</strong>. Don't change <code>readMenu</code>.",
    starter: `const app = express();
const stats = { reads: 0 };

function readMenu() {
  stats.reads++;
  return db("SELECT * FROM dishes");
}

app.get("/menu", (req, res) => {
  res.json(readMenu());
});

app.post("/menu", (req, res) => {
  db("INSERT INTO dishes (name) VALUES (?)", [req.body.name]);
  res.status(201).json({ name: req.body.name });
});

await request("GET", "/menu");
await request("GET", "/menu");
console.log("Reads:", stats.reads);
`,
    hint: "Keep let cache = null outside the routes. Save { menu, until: Date.now() + 100 }. In POST, set cache back to null.",
    answer: `const app = express();
const stats = { reads: 0 };
let cache = null;

function readMenu() {
  stats.reads++;
  return db("SELECT * FROM dishes");
}

app.get("/menu", (req, res) => {
  if (!cache || Date.now() > cache.until) {
    cache = { menu: readMenu(), until: Date.now() + 100 };
  }
  res.json(cache.menu);
});

app.post("/menu", (req, res) => {
  db("INSERT INTO dishes (name) VALUES (?)", [req.body.name]);
  cache = null;
  res.status(201).json({ name: req.body.name });
});

await request("GET", "/menu");
await request("GET", "/menu");
console.log("Reads:", stats.reads);`,
    pick: ["stats"],
    check: async (t) => {
      const s = t.pick.stats, g = () => t.request("GET", "/menu"), nap = (ms) => new Promise((r) => setTimeout(r, ms));
      await nap(130); s.reads = 0; await g(); await g(); await g();
      if (s.reads === 0) return "After 100 ms the cache is old. Read the menu again.";
      if (s.reads !== 1) return `3 quick requests read the database ${s.reads} times. It should be 1.`;
      const p = await t.request("POST", "/menu", { name: "Bulalo" }); if (p.status !== 201) return "Saving a dish should still answer 201.";
      if (!(await g()).body.some((d) => d.name === "Bulalo")) return "Bulalo was saved, but the menu still shows the old list. Clear the cache in POST.";
      s.reads = 0; await nap(130); await g();
      return s.reads === 1 || "After 100 ms, read the menu again.";
    },
    quiz: [
      { q: "What is a stale cache?", a: ["A saved answer that is no longer true", "An empty cache", "A slow cache"], why: "People see old data." },
      { q: "Which answer should NOT be cached for everyone?", a: ["My bookings", "The menu", "The list of routes"], why: "Another person could see your private data." }]
  },
  {
    id: "srv-window", level: 3, lib: true, title: "A fair speed limit", goal: "Limit requests by time, not forever", uses: ["srv-12"],
    task: "This limit blocks a person <strong>forever</strong> after 3 requests. Make it fair: each <code>req.ip</code> can make <strong>3 requests in any 100 ms</strong>. After that, answer <strong>429</strong>. When the old requests are older than 100 ms, the person can continue.",
    starter: `const app = express();
const hits = {};

function limit(req, res, next) {
  hits[req.ip] = (hits[req.ip] || 0) + 1;
  if (hits[req.ip] > 3) return res.status(429).json({ error: "Slow down" });
  next();
}

app.use(limit);
app.get("/", (req, res) => res.json("Hello"));

for (let i = 0; i < 4; i++) console.log((await request("GET", "/")).status);
await sleep(120);
console.log("Later:", (await request("GET", "/")).status);
`,
    hint: "Keep a list of times for each ip, not a count. First keep only the times of the last 100 ms. Then look at how many are left.",
    answer: `const app = express();
const hits = {};

function limit(req, res, next) {
  const now = Date.now();
  const recent = (hits[req.ip] || []).filter((time) => now - time < 100);
  if (recent.length >= 3) {
    hits[req.ip] = recent;
    return res.status(429).json({ error: "Slow down" });
  }
  hits[req.ip] = [...recent, now];
  next();
}

app.use(limit);
app.get("/", (req, res) => res.json("Hello"));

for (let i = 0; i < 4; i++) console.log((await request("GET", "/")).status);
await sleep(120);
console.log("Later:", (await request("GET", "/")).status);`,
    check: async (t) => {
      const go = async (ip) => (await t.request("GET", "/", {}, { ip })).status, nap = (ms) => new Promise((r) => setTimeout(r, ms)), a = [];
      for (let i = 0; i < 4; i++) a.push(await go("5.5.5.5"));
      if (a.join() !== "200,200,200,429") return "4 quick requests should give 200, 200, 200, 429. I got " + a.join(", ") + ".";
      if (await go("6.6.6.6") !== 200) return "Another person was blocked too.";
      await nap(130);
      if (await go("5.5.5.5") !== 200) return "I waited more than 100 ms, but I am still blocked.";
      // Any 100 ms, not a clock that starts again: 1 request, a pause, 2 more, a pause, then 2 more
      await go("7.7.7.7"); await nap(70); await go("7.7.7.7"); await go("7.7.7.7"); await nap(45);
      const b = [await go("7.7.7.7"), await go("7.7.7.7")];
      return b.join() === "200,429" || "The limit is for any 100 ms. Remember the time of each request, not only the first one.";
    },
    quiz: [
      { q: "You have 3 servers. Each keeps its own counts in memory. What goes wrong?", a: ["One person gets 3 times the limit", "Nothing", "The servers stop"], why: "That is why real apps keep the counts in one shared place, like Redis." },
      { q: "What should the 429 answer also tell the person?", a: ["When to try again", "The password", "How many users are online"], why: "The Retry-After header does that." }]
  },
  {
    id: "srv-twice", level: 3, lib: true, title: "The double click problem", goal: "Never book or charge a person two times", steps: ["code", "explain"], uses: ["srv-3", "js-retry"],
    seed: "CREATE TABLE bookings (id INTEGER PRIMARY KEY, name TEXT);",
    know: "The page sends a secret name with each action, in the header <code>idempotency-key</code>. If the same key comes again, it is the <strong>same</strong> action, not a new one.",
    task: "The internet was slow, so Lea pressed Book two times and got two bookings. Fix <code>POST /bookings</code>: when a key was already used, save nothing, and send the <strong>same answer as the first time</strong>. Without a key, answer <strong>400</strong>.",
    starter: `const app = express();

app.post("/bookings", (req, res) => {
  const row = db("INSERT INTO bookings (name) VALUES (?) RETURNING id, name", [req.body.name])[0];
  res.status(201).json(row);
});

const key = { "idempotency-key": "abc" };
console.log(await request("POST", "/bookings", { name: "Lea" }, key));
console.log(await request("POST", "/bookings", { name: "Lea" }, key));
`,
    hint: "Keep an object of answers: answers[key] = row. Read the key from req.headers[\"idempotency-key\"]. Look there before you save.",
    answer: `const app = express();
const answers = {};

app.post("/bookings", (req, res) => {
  const key = req.headers["idempotency-key"];
  if (!key) return res.status(400).json({ error: "The key is missing" });
  if (answers[key]) return res.status(201).json(answers[key]);

  const row = db("INSERT INTO bookings (name) VALUES (?) RETURNING id, name", [req.body.name])[0];
  answers[key] = row;
  res.status(201).json(row);
});

const key = { "idempotency-key": "abc" };
console.log(await request("POST", "/bookings", { name: "Lea" }, key));
console.log(await request("POST", "/bookings", { name: "Lea" }, key));`,
    check: async (t) => {
      const n = () => t.db("SELECT id FROM bookings").length, p = (name, k) => t.request("POST", "/bookings", { name }, k ? { "idempotency-key": k } : {});
      const x = n(), a = await p("Nina", "k1"), b = await p("Nina", "k1");
      if (n() === x) return "The first booking was not saved.";
      if (n() !== x + 1) return "The same key made two bookings.";
      if (a.status !== 201 || b.status !== a.status || JSON.stringify(a.body) !== JSON.stringify(b.body)) return "The second answer should be the same as the first, with the same id.";
      const c = await p("Nina", "k2"); if (n() !== x + 2 || c.body.id === a.body.id) return "A new key is a new booking, even with the same name.";
      return (await p("Omar")).status === 400 && n() === x + 2 || "Without a key, answer 400 and save nothing.";
    },
    explain: ["Interview question: “How do you stop a customer from paying two times?”", "The page makes one key for each payment and sends it with the request. The server remembers the key and its answer. If the same key comes again, it sends the old answer and doesn't charge again. In a real app I save the key in the database with UNIQUE, so it also works with many servers."]
  },
  {
    id: "srv-money", level: 3, lib: true, title: "Send money safely", goal: "Use a transaction: all or nothing", uses: ["srv-9", "srv-mix1"],
    seed: "CREATE TABLE wallets (id INTEGER PRIMARY KEY, name TEXT, balance INTEGER CHECK (balance >= 0));\nINSERT INTO wallets (name, balance) VALUES ('Ana', 500), ('Ben', 100);",
    know: "<code>db(\"BEGIN\")</code> starts a transaction. <code>db(\"COMMIT\")</code> keeps all the changes. <code>db(\"ROLLBACK\")</code> takes them all back.",
    task: "<code>POST /send</code> takes money from one wallet and gives it to another. When the second wallet doesn't exist, the money <strong>disappears</strong>. Make it all or nothing. For a wrong wallet, too little money, or an amount under 1, answer <strong>400</strong> and change nothing. The table refuses a balance under 0 with an error.",
    starter: `const app = express();

app.post("/send", (req, res) => {
  const { from, to, amount } = req.body;
  db("UPDATE wallets SET balance = balance - ? WHERE id = ?", [amount, from]);
  db("UPDATE wallets SET balance = balance + ? WHERE id = ?", [amount, to]);
  res.json({ ok: true });
});

console.log(await request("POST", "/send", { from: 1, to: 99, amount: 200 }));
console.log(db("SELECT * FROM wallets"));
`,
    hint: "Refuse a bad amount first. Then BEGIN, and use try and catch. Check that both wallets exist and throw an error if not. COMMIT at the end of try, ROLLBACK in catch.",
    answer: `const app = express();

app.post("/send", (req, res) => {
  const { from, to, amount } = req.body;
  if (!(amount >= 1)) return res.status(400).json({ error: "Bad amount" });

  db("BEGIN");
  try {
    const found = db("SELECT id FROM wallets WHERE id IN (?, ?)", [from, to]);
    if (found.length !== 2) throw new Error("Wrong wallet");
    db("UPDATE wallets SET balance = balance - ? WHERE id = ?", [amount, from]);
    db("UPDATE wallets SET balance = balance + ? WHERE id = ?", [amount, to]);
    db("COMMIT");
    res.json({ ok: true });
  } catch (error) {
    db("ROLLBACK");
    res.status(400).json({ error: error.message });
  }
});

console.log(await request("POST", "/send", { from: 1, to: 99, amount: 200 }));
console.log(db("SELECT * FROM wallets"));`,
    check: async (t) => {
      const all = () => t.db("SELECT balance FROM wallets ORDER BY id").map((w) => w.balance).join(), p = async (from, to, amount) => { try { return (await t.request("POST", "/send", { from, to, amount })).status; } catch (e) { return "a crash"; } };
      t.db("UPDATE wallets SET balance = 500 WHERE id = 1"); t.db("UPDATE wallets SET balance = 100 WHERE id = 2");
      if (await p(1, 2, 200) !== 200 || all() !== "300,300") return "Sending 200 from Ana to Ben should give 300 and 300. I see " + all() + ".";
      let s = await p(1, 99, 100); if (all() !== "300,300") return "Wallet 99 doesn't exist, and the money disappeared."; if (s !== 400) return `For a wallet that doesn't exist, answer 400. I got ${s}.`;
      s = await p(1, 2, 9999); if (all() !== "300,300") return "Ana doesn't have 9999, but a balance changed."; if (s !== 400) return `With too little money, answer 400. I got ${s}.`;
      s = await p(98, 2, 50); if (all() !== "300,300" || s !== 400) return "A sender that doesn't exist made free money for Ben!";
      s = await p(1, 2, -100); if (all() !== "300,300" || s !== 400) return "Sending -100 steals money from Ben! Check the amount.";
      return await p(2, 1, 300) === 200 && all() === "600,0" || "After an error, sending should still work. Did you ROLLBACK?";
    },
    quiz: [
      { q: "The server loses power after the first UPDATE, before COMMIT. What happens?", a: ["Nothing changed, the money is safe", "The money is gone", "Both changes are saved"], why: "Without COMMIT, the database takes it back." },
      { q: "Which job needs a transaction?", a: ["Lower the stock and save the sale", "Read the menu", "Show one user"], why: "Two changes that must happen together." }]
  },
  {
    id: "srv-jobs", level: 3, lib: true, title: "The email that never arrives", goal: "Build a queue that handles failure", steps: ["order", "code", "explain"], uses: ["srv-14", "js-retry"],
    plan: ["Take the first job from the queue", "Try to send it", "If it fails, count the try", "Under 3 tries: put it back at the end", "At 3 tries: move it to the failed list"],
    task: "One bad email address stops the whole worker, and everyone after it gets nothing. Fix <code>worker</code>: when a job fails, count it in <code>job.tries</code> and put it at the <strong>end</strong> of the queue. After <strong>3 failed tries</strong>, move it to <code>failed</code>, so a person can look at it.",
    starter: `const queue = [];
const failed = [];
const seen = {};

async function send(to) {
  seen[to] = (seen[to] || 0) + 1;
  if (to.startsWith("bad")) throw new Error("No such address");
  if (to.startsWith("busy") && seen[to] === 1) throw new Error("Server is busy");
  await sendEmail(to);
}

async function worker() {
  while (queue.length > 0) {
    const job = queue.shift();
    await send(job.to);
  }
}

queue.push({ to: "bad-1", tries: 0 }, { to: "lea", tries: 0 });
try { await worker(); } catch (error) { console.log("Worker stopped:", error.message); }
console.log("Still waiting:", queue.length, "Failed:", failed.length);
`,
    hint: "Put try and catch around send. In the catch: job.tries++, then an if with two ways: failed.push(job) or queue.push(job).",
    answer: `const queue = [];
const failed = [];
const seen = {};

async function send(to) {
  seen[to] = (seen[to] || 0) + 1;
  if (to.startsWith("bad")) throw new Error("No such address");
  if (to.startsWith("busy") && seen[to] === 1) throw new Error("Server is busy");
  await sendEmail(to);
}

async function worker() {
  while (queue.length > 0) {
    const job = queue.shift();
    try {
      await send(job.to);
    } catch (error) {
      job.tries++;
      if (job.tries >= 3) failed.push(job);
      else queue.push(job);
    }
  }
}

queue.push({ to: "bad-1", tries: 0 }, { to: "lea", tries: 0 });
try { await worker(); } catch (error) { console.log("Worker stopped:", error.message); }
console.log("Still waiting:", queue.length, "Failed:", failed.length);`,
    pick: ["queue", "failed", "worker", "seen"],
    check: async (t) => {
      const { queue, failed, worker, seen } = t.pick; queue.length = failed.length = t.sent.length = 0;
      queue.push({ to: "bad-x", tries: 0 }, { to: "busy-y", tries: 0 }, { to: "omar", tries: 0 });
      try { await worker(); } catch (e) { return "One bad address still stops the worker. Catch the error."; }
      if (!t.sent.includes("omar")) return "Omar did not get an email.";
      if (!t.sent.includes("busy-y")) return "busy-y fails the first time only. Put the job back, and try again.";
      if (seen["bad-x"] !== 3) return `bad-x was tried ${seen["bad-x"]} times. It should be 3.`;
      if (failed.length !== 1 || failed[0].to !== "bad-x") return "After 3 tries, bad-x should be in the failed list.";
      if (t.sent[0] !== "omar") return "Omar had to wait for a failed job. Put failed jobs at the end of the line.";
      return queue.length === 0 || "The queue should be empty at the end.";
    },
    explain: ["Interview question: “A job in your queue keeps failing. What do you do?”", "I catch the error so the worker continues with the next job. I try the failed job again later, with a limit, and I wait a bit longer each time. After the last try, it goes to a dead letter queue. I get an alert, look at the reason, and run it again when it is fixed."]
  }
]);

// ---------- Tools of the job ----------
more("ship", "js", [
  {
    id: "test-2", level: 3, lib: true, title: "Tests that catch sneaky bugs", goal: "Test the edges, not only the easy case", uses: ["test-1", "js-slots"],
    setup: "function overlaps(a, b) { return a.start < b.end && a.end > b.start; }",
    task: "<code>overlaps(a, b)</code> says if two bookings are at the same time. A booking is <code>{ start: 1, end: 3 }</code>. It is correct now. Write tests that will <strong>catch</strong> another developer who breaks it. I will break it in <strong>4 ways</strong>.",
    starter: `test("same time", () => {
  expect(overlaps({ start: 1, end: 3 }, { start: 1, end: 3 })).toBe(true);
});
`,
    hint: "Think of these pairs: far apart (before and after), one ends exactly when the other starts, a small one inside a big one, and only a part that is shared.",
    answer: `test("same time", () => {
  expect(overlaps({ start: 1, end: 3 }, { start: 1, end: 3 })).toBe(true);
});

test("a is before b", () => {
  expect(overlaps({ start: 1, end: 2 }, { start: 5, end: 6 })).toBe(false);
});

test("a is after b", () => {
  expect(overlaps({ start: 5, end: 6 }, { start: 1, end: 2 })).toBe(false);
});

test("b starts when a ends", () => {
  expect(overlaps({ start: 1, end: 3 }, { start: 3, end: 5 })).toBe(false);
});

test("b is inside a", () => {
  expect(overlaps({ start: 1, end: 9 }, { start: 3, end: 5 })).toBe(true);
});`,
    check: async (t) => {
      if (!t.tests.length) return "Write at least one test.";
      const bad = t.tests.find((x) => !x.ok); if (bad) return `The function is correct here, but your test “${bad.name}” fails. Check what you expect.`;
      const ways = [["a.start < b.end", "I removed the check for bookings that come before."], ["a.end > b.start", "I removed the check for bookings that come after."], ["a.start <= b.end && a.end >= b.start", "I made it wrong when one ends exactly when the other starts."], ["a.start === b.start", "I now compare only the start times. Think of a small booking inside a big one."]];
      for (const [code, say] of ways) if (!(await t.again(`function overlaps(a, b) { return ${code}; }`)).some((x) => !x.ok)) return say + " Your tests didn't notice.";
      return true;
    },
    quiz: [
      { q: "All your tests pass. Is the code perfect?", a: ["No, only the cases you tested are proven", "Yes", "Yes, if you have 100 tests"], why: "So pick cases that are different from each other." },
      { q: "A customer reports a bug. What do you write first?", a: ["A test that fails because of the bug", "A new feature", "An apology only"], why: "When the test passes, the bug is fixed, and it can't come back quietly." }]
  },
  {
    id: "ship-2", level: 3, title: "The site is down!", goal: "Stay calm and fix a broken website", steps: ["order", "quiz", "explain"], uses: ["ship-1", "git-2", "srv-9"],
    plan: ["Check that it is really down, and for who", "Tell the team and the customers", "Put the last good version back online", "Read the logs to find the cause", "Fix it in a branch, with a test", "Put the fix online and watch it", "Write down what happened, so it won't happen again"],
    task: "It is 6 pm on Friday. You put a new version online, and 5 minutes later every page shows <strong>500</strong>. Put the steps in the best order.",
    quiz: [
      { q: "What comes first when a new version breaks the site?", a: ["Go back to the last good version", "Find the perfect fix", "Restart your computer"], why: "People need the site now. You can look for the cause after." },
      { q: "Where do you look for the reason of a 500?", a: ["The server logs", "The CSS", "The domain name"], why: "500 means the server failed. The log has the error and the line." },
      { q: "The page works for you but not for the customer. What do you check?", a: ["What is different: device, account, data", "Nothing, it works", "Only the internet"], why: "Try to make the same problem happen on your side." }],
    explain: ["Interview question: “Tell me what you do when production goes down.”", "First I check how big the problem is, and I tell the team. If a new version caused it, I roll back so people can work again. Then I read the logs, find the cause, and fix it in a branch with a test. After it is online, I watch it, and I write down what we learned, without blaming anyone."]
  }
]);

// ---------- Code alone ----------
more("solo", "js", [
  {
    id: "solo-csv", level: 3, title: "Read an Excel file", goal: "Turn raw text into clean data", steps: ["code", "explain"], uses: ["js-loop", "js-group"],
    task: "A client sends a CSV file. Write <code>readCsv(text)</code>. The first line has the names of the columns. Return a <strong>list of objects</strong>. Remove extra spaces, skip empty lines, and turn number text like <code>\"80\"</code> into a <strong>number</strong>. Words stay text, and an empty value stays <code>\"\"</code>.",
    starter: `// readCsv("name,price\\nAdobo,80")  gives  [{ name: "Adobo", price: 80 }]
`,
    hint: "Split on \"\\n\" to get the lines, and split each line on the comma. Number(\"\") is 0, so be careful with empty values.",
    answer: `function readCsv(text) {
  const lines = text.split("\\n").filter((line) => line.trim() !== "");
  if (lines.length === 0) return [];
  const names = lines[0].split(",").map((name) => name.trim());

  return lines.slice(1).map((line) => {
    const values = line.split(",").map((value) => value.trim());
    const row = {};
    names.forEach((name, i) => {
      const value = values[i] || "";
      row[name] = value === "" || isNaN(value) ? value : Number(value);
    });
    return row;
  });
}

console.log(readCsv("name,price\\nAdobo,80"));`,
    check: `if (typeof readCsv !== "function") return "Make a function named readCsv.";
      const s = (x) => JSON.stringify(readCsv(x)), a = s("name,price\\nAdobo,80\\nTuron,20");
      if (a === undefined) return "Return the list.";
      if (a === '[{"name":"Adobo","price":"80"},{"name":"Turon","price":"20"}]') return "Very close! The price is still text. Turn it into a number.";
      if (a !== '[{"name":"Adobo","price":80},{"name":"Turon","price":20}]') return "For two dishes I expect two objects with name and price. I got " + a + ".";
      if (s("name , price\\n Adobo , 80 ") !== '[{"name":"Adobo","price":80}]') return "Remove the extra spaces, also in the column names.";
      if (s("name,price\\nAdobo,80\\n\\n") !== '[{"name":"Adobo","price":80}]') return "Skip the empty lines.";
      if (s("name,price\\nAdobo,") !== '[{"name":"Adobo","price":""}]') return "An empty price should stay empty. It should not become 0.";
      return s("name,price") === "[]" || "A file with only the first line should give an empty list.";`,
    explain: ["What was the hardest case, and how did you find it?", "The empty value was the hardest, because Number(\"\") gives 0, and then a missing price looks like a free dish. I found it by asking what strange things a real file can have: spaces, empty lines and missing values."]
  },
  {
    id: "solo-route", level: 3, title: "The shortest ride", goal: "Solve a graph problem from real interviews", steps: ["order", "code", "explain"], uses: ["js-loop", "srv-14"],
    plan: ["Start a line with the first place, at 0 rides", "Take the next place from the line", "If it is the destination, return its rides", "Add its neighbors that you have not seen, with 1 more ride", "If the line is empty, there is no way: return -1"],
    task: "Write <code>fewestRides(roads, from, to)</code>. <code>roads</code> is a list of pairs like <code>[[\"Imus\", \"Bacoor\"], [\"Bacoor\", \"Manila\"]]</code>, and you can ride <strong>both ways</strong>. Return the <strong>smallest number of rides</strong>. If there is no way, return <code>-1</code>.",
    hint: "This is called breadth-first search. Use a queue of [place, rides], and a Set of places you have already seen, so you don't go in circles.",
    answer: `function fewestRides(roads, from, to) {
  const line = [[from, 0]];
  const seen = new Set([from]);

  while (line.length > 0) {
    const [place, rides] = line.shift();
    if (place === to) return rides;
    for (const [a, b] of roads) {
      const next = a === place ? b : b === place ? a : null;
      if (next && !seen.has(next)) {
        seen.add(next);
        line.push([next, rides + 1]);
      }
    }
  }
  return -1;
}

const roads = [["Imus", "Bacoor"], ["Bacoor", "Manila"], ["Imus", "Dasma"]];
console.log(fewestRides(roads, "Dasma", "Manila"));`,
    check: `if (typeof fewestRides !== "function") return "Make a function named fewestRides.";
      const r = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["A", "X"], ["X", "E"], ["Y", "Z"]], f = (a, b) => fewestRides(r, a, b);
      if (f("A", "B") === undefined) return "Return the number of rides.";
      if (f("A", "B") !== 1) return "A to B is 1 ride. I got " + f("A", "B") + ".";
      if (f("B", "A") !== 1) return "You can also ride back: B to A is 1 ride.";
      if (f("A", "A") !== 0) return "If you are already there, the answer is 0.";
      if (f("A", "E") !== 2) return "A to E is 2 rides through X, but I got " + f("A", "E") + ". Did you take the long way?";
      return f("A", "Z") === -1 || "There is no road from A to Z, so return -1.";`,
    explain: ["Why does a queue give the shortest way?", "A queue is first in, first out. So I visit all the places that are 1 ride away, then all that are 2 rides away, and so on. The first time I reach the destination, it is with the fewest rides. The Set stops me from going in circles."]
  }
]);

// ---------- Clinic app ----------
more("build", "js", [
  {
    id: "app-8", level: 3, lib: true, project: true, title: "The waiting list", goal: "Add a hard feature to a working system", steps: ["order", "code", "explain"], uses: ["app-4", "srv-14", "srv-money"],
    seed: "CREATE TABLE bookings (id INTEGER PRIMARY KEY, name TEXT, slot TEXT UNIQUE);\nCREATE TABLE waiting (id INTEGER PRIMARY KEY, name TEXT, slot TEXT);\nINSERT INTO bookings (name, slot) VALUES ('Lea', '09:00');",
    plan: ["On POST, look if the time is taken", "Free: save the booking, answer 201", "Taken: save the person in waiting, answer 202", "On DELETE, find the booking, or answer 404", "Delete it, and find who waited first for that time", "Give that person the booking, and take them off the list"],
    task: "Your clinic is popular now! <code>POST /bookings</code> with <code>name</code> and <code>slot</code>: if the time is free, book it (<strong>201</strong>). If it is taken, put the person in <code>waiting</code> (<strong>202</strong>). <code>DELETE /bookings/:id</code>: cancel it, and the person who <strong>waited first for that time</strong> gets it automatically. An id that doesn't exist gets <strong>404</strong>.",
    starter: `const app = express();

app.post("/bookings", (req, res) => {

});

app.delete("/bookings/:id", (req, res) => {

});

await request("POST", "/bookings", { name: "Marco", slot: "09:00" });
await request("DELETE", "/bookings/1");
console.log(db("SELECT * FROM bookings"));
`,
    hint: "In DELETE, read the booking before you delete it, because you still need its slot. The first in line: WHERE slot = ? ORDER BY id LIMIT 1.",
    answer: `const app = express();

app.post("/bookings", (req, res) => {
  const { name, slot } = req.body;
  const taken = db("SELECT id FROM bookings WHERE slot = ?", [slot])[0];
  if (taken) {
    db("INSERT INTO waiting (name, slot) VALUES (?, ?)", [name, slot]);
    return res.status(202).json({ status: "waiting" });
  }
  db("INSERT INTO bookings (name, slot) VALUES (?, ?)", [name, slot]);
  res.status(201).json({ status: "booked" });
});

app.delete("/bookings/:id", (req, res) => {
  const booking = db("SELECT * FROM bookings WHERE id = ?", [req.params.id])[0];
  if (!booking) return res.status(404).json({ error: "Not found" });

  db("DELETE FROM bookings WHERE id = ?", [booking.id]);
  const first = db("SELECT * FROM waiting WHERE slot = ? ORDER BY id LIMIT 1", [booking.slot])[0];
  if (first) {
    db("INSERT INTO bookings (name, slot) VALUES (?, ?)", [first.name, first.slot]);
    db("DELETE FROM waiting WHERE id = ?", [first.id]);
  }
  res.json({ ok: true });
});

await request("POST", "/bookings", { name: "Marco", slot: "09:00" });
await request("DELETE", "/bookings/1");
console.log(db("SELECT * FROM bookings"));`,
    check: async (t) => {
      const p = async (name, slot) => (await t.request("POST", "/bookings", { name, slot })).status, at = (s) => t.db("SELECT * FROM bookings WHERE slot = ?", [s])[0], wait = (s) => t.db("SELECT name FROM waiting WHERE slot = ? ORDER BY id", [s]).map((x) => x.name).join();
      let s = await p("Ana", "13:00"); if (s !== 201 || !at("13:00")) return "13:00 is free, so book it and answer 201. I got " + s + ".";
      s = await p("Ben", "13:00"); if (s !== 202) return "13:00 is taken now, so answer 202. I got " + s + ".";
      await p("Carla", "13:00"); await p("Dan", "14:00"); await p("Eli", "14:00");
      if (wait("13:00") !== "Ben,Carla") return "Ben and Carla should be waiting for 13:00.";
      const d = await t.request("DELETE", "/bookings/" + at("13:00").id); if (d.status !== 200) return "Cancel should answer 200. I got " + d.status + ".";
      if (!at("13:00")) return "Ana cancelled, but nobody got her time.";
      if (at("13:00").name !== "Ben") return "Ben waited first, but " + at("13:00").name + " got the time.";
      if (wait("13:00") !== "Carla") return "Ben has a booking now. Take him off the waiting list.";
      if (at("14:00").name !== "Dan" || wait("14:00") !== "Eli") return "The other time, 14:00, should not change.";
      return (await t.request("DELETE", "/bookings/9999")).status === 404 || "For an id that doesn't exist, answer 404.";
    },
    explain: ["Interview question: “Tell me about a hard feature you built.”", "I added a waiting list to a booking system. When a time is taken, the person goes in a line. When someone cancels, the first person in the line gets the time. The hard part was the order: I read the booking before I delete it, and I would put the three changes in one transaction, so a crash can't lose anyone. Next, I would send the new patient a message with a queue."]
  }
]);

// ---------- Sort everything into place ----------
for (const l of HARDER) {
  if (l.quiz) QUIZ[l.id] = l.quiz;
  if (l.explain) EXPLAIN[l.id] = l.explain;
  GOALS[l.id] = l.goal;
  LESSONS.push(l);
}
{
  // Checkpoints, projects and the later lines were already a step up
  const from = { web: "web-page", js: "js-12", sql: "sql-clinic", react: "react-bug", mix: "mix-4", server: "srv-mix1", ship: "test-1", solo: "solo-1", build: "app-1" };
  const up = {};
  for (const l of LESSONS) {
    if (l.level) continue;
    if (l.id === from[l.track]) up[l.track] = true;
    l.level = up[l.track] ? 2 : 1;
  }
}
LESSONS.sort((a, b) => TRACKS.indexOf(a.track) - TRACKS.indexOf(b.track) || a.level - b.level);
RANKS[2].xp = 3500; RANKS[3].xp = 9000;
BADGES.push({ id: "hard", name: "Hari ng Diskarte", how: "Finish 10 Hard levels", icon: "star", got: () => LESSONS.filter((l) => l.level === 3 && isDone(l)).length >= 10 });

INTERVIEW.push(...[
  ["js", "What is a closure?", "A function remembers the variables from the place where it was made, even after that place is finished. For example, debounce returns a function that still remembers its timer."],
  ["js", "What is the event loop?", "JavaScript does one thing at a time. Slow work, like a request, waits outside. When it is done, its callback goes in a line, and the event loop runs it when the current code is finished."],
  ["react", "Why does a component render again, and how do you make it faster?", "It renders when its state or props change, or when its parent renders. First I measure. Then I move state closer to where it is used, and I use memo or useMemo only where it really helps."],
  ["sql", "What is an index, and what does it cost?", "An index is like the index of a book: the database finds rows without reading the whole table. It makes reading faster, but every save must also update it, and it uses space."],
  ["sql", "What is a transaction?", "A group of changes that all happen, or none of them. For example, when I send money, I take from one wallet and add to the other. If one fails, both are taken back."],
  ["server", "Two people book the same time at the same moment. How do you stop it?", "I put UNIQUE on the time in the database, so the second save fails. The server catches that error and answers 409. A check in code alone is not enough, because both requests can check before one saves."],
  ["server", "How would you make a slow API faster?", "I measure first to find the slow part. Often it is the database, so I look for a missing index or a query inside a loop. Then I add pages, a cache for common answers, and a queue for slow work."],
  ["server", "How does an app grow from 100 users to 1 million?", "Step by step. Servers without state behind a load balancer, a cache and a CDN for common things, queues for slow jobs, and read copies of the database. I measure each time, and fix the slowest part first."]
].map(([topic, q, a], i) => ({ id: "iv-hard-" + i, topic, q, a })));
