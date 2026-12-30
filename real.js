// More real-world levels: TypeScript, routing, sessions, tokens, payments, live updates, Docker and system design.
// They use the same helper as hard.js, and are sorted into place at the end.
HARDER.length = 0;

more("js", "js", [
  {
    id: "ts-1", level: 2, ts: true, title: "TypeScript: say what you expect", goal: "Catch mistakes before the code runs", uses: ["js-6"],
    know: "TypeScript is JavaScript with <strong>types</strong>. <code>function add(a: number, b: number): number</code> says what goes in and what comes out. Your editor then warns you while you type. This game runs your code and reads your types, but the full check happens in a real editor.",
    task: "A customer got a total of <strong>8020</strong>, because 80 came as text: \"80\" + 20. Write <code>total(price, fee)</code> that returns the sum. Say that both are <code>number</code>, and that it <strong>returns</strong> a <code>number</code>.",
    starter: `function total(price, fee) {
  return price + fee;
}

console.log(total("80", 20));
`,
    hint: "Write : number after each name inside the brackets, and one more after the closing bracket. Then send 80 as a number, without quotes.",
    answer: `function total(price: number, fee: number): number {
  return price + fee;
}

console.log(total(80, 20));`,
    check: `const s = written.replace(/\\s+/g, "");
      if (total(80, 20) !== 100) return "total(80, 20) should be 100.";
      if (!/total\\(\\w+:number,\\w+:number\\)/.test(s)) return "Write : number after price and after fee.";
      if (!/total\\([^)]*\\):number/.test(s)) return "Also say what it returns: a number, after the closing bracket.";
      return !/total\\(["']/.test(s) || "The last line still sends text. Real TypeScript would show a red line there. Send 80.";`,
    quiz: [
      { q: "When does TypeScript find a wrong type?", a: ["While you write and build", "When the customer clicks", "Never"], why: "That is the point: you see it before anyone else." },
      { q: "Do types still exist when the browser runs the code?", a: ["No, they are removed first", "Yes", "Only on phones"], why: "So data from outside, like a form or an API, must still be checked." }]
  },
  {
    id: "ts-2", level: 2, ts: true, title: "TypeScript: describe your data", goal: "Give your data a clear shape", uses: ["ts-1", "js-find"],
    know: "<code>type Dish = { name: string; price: number }</code> describes an object. <code>\"new\" | \"paid\"</code> means: only one of these two texts.",
    task: "Someone saved an order with the status <code>\"payed\"</code>, and nobody noticed. Make a type <code>Order</code> with <code>id</code> (number), <code>customer</code> (string) and <code>status</code>, which can be only <code>\"new\"</code>, <code>\"paid\"</code> or <code>\"done\"</code>. Then write <code>unpaid(orders: Order[])</code>: it returns the orders that are still new.",
    starter: `type Order = {

};

function unpaid(orders) {

}

console.log(unpaid([{ id: 1, customer: "Lea", status: "new" }]));
`,
    hint: "status: \"new\" | \"paid\" | \"done\"; For the function, use filter. It returns Order[].",
    answer: `type Order = {
  id: number;
  customer: string;
  status: "new" | "paid" | "done";
};

function unpaid(orders: Order[]): Order[] {
  return orders.filter((order) => order.status === "new");
}

console.log(unpaid([{ id: 1, customer: "Lea", status: "new" }]));`,
    check: `const s = written.replace(/\\s+/g, "").replace(/'/g, '"'), t = (s.match(/(?:typeOrder=|interfaceOrder)\\{([^}]*)\\}/) || [])[1];
      if (t === undefined) return "Make a type named Order.";
      if (!/id:number/.test(t)) return "In Order, id should be a number.";
      if (!/customer:string/.test(t)) return "In Order, customer should be a string.";
      if (/status:string/.test(t)) return "status: string still allows \\"payed\\". List the three texts that are allowed.";
      for (const w of ["new", "paid", "done"]) if (!t.includes('"' + w + '"')) return "status should also allow " + w + ".";
      if (!/unpaid\\(\\w+:(Order\\[\\]|Array<Order>)/.test(s)) return "Say that orders is a list of Order: Order[].";
      const r = unpaid([{ id: 1, status: "new" }, { id: 2, status: "paid" }, { id: 3, status: "new" }]);
      return Array.isArray(r) && r.map((x) => x.id).join() === "1,3" || "unpaid should return only the orders with the status new.";`,
    quiz: [
      { q: "What does <code>nickname?: string</code> mean?", a: ["It can be missing", "It is a question", "It must be long"], why: "TypeScript will remind you to check it before you use it." },
      { q: "Why avoid the type <code>any</code>?", a: ["It turns the checking off", "It is slow", "It works only with numbers"], why: "With any, you are back to plain JavaScript." }]
  },
  {
    id: "js-money", level: 2, title: "The missing centavo", goal: "Split a bill without losing money", uses: ["js-loop", "js-12"],
    know: "In JavaScript, <code>0.1 + 0.2</code> is not exactly <code>0.3</code>. So real apps count money in the <strong>smallest coin</strong>: 100 pesos is 10000 centavos.",
    task: "Write <code>split(centavos, people)</code>. Return a list with the share of each person. All shares must be <strong>whole numbers</strong>, and together <strong>exactly</strong> the total. The first people pay the extra centavos. 10000 for 3 people is <code>[3334, 3333, 3333]</code>.",
    starter: `function split(centavos, people) {

}

console.log(split(10000, 3));
`,
    hint: "The normal share is Math.floor(centavos / people). What is left over is centavos % people. That many people pay 1 more.",
    answer: `function split(centavos, people) {
  const share = Math.floor(centavos / people);
  const extra = centavos % people;
  const shares = [];
  for (let i = 0; i < people; i++) {
    shares.push(i < extra ? share + 1 : share);
  }
  return shares;
}

console.log(split(10000, 3));`,
    check: `const r = (a, b) => { const x = split(a, b); return Array.isArray(x) ? x.join() : String(x); };
      if (r(9000, 3) !== "3000,3000,3000") return "9000 for 3 people should be 3000 each. I got " + r(9000, 3) + ".";
      if (r(10000, 3) === "3333,3333,3333") return "One centavo is missing! 3 x 3333 is 9999.";
      if (r(10000, 3) !== "3334,3333,3333") return "10000 for 3 people should be 3334, 3333, 3333. I got " + r(10000, 3) + ".";
      if (r(11, 4) !== "3,3,3,2") return "11 for 4 people should be 3, 3, 3, 2. I got " + r(11, 4) + ".";
      return r(500, 1) === "500" || "One person pays everything.";`,
    quiz: [
      { q: "How should a database save 80.50 pesos?", a: ["As 8050 centavos, a whole number", "As the text \"80.50\"", "As the decimal 80.5 in JavaScript"], why: "Whole numbers never lose small parts. DECIMAL in SQL is also safe." },
      { q: "What is <code>10 % 3</code>?", a: ["1", "3.33", "3"], why: "% gives what is left after dividing." }]
  },
  {
    id: "js-xss", level: 2, title: "A comment that attacks", goal: "Stop code that hides in text", uses: ["js-6", "srv-4"],
    know: "If you put a stranger's text into your page as HTML, their <code>&lt;script&gt;</code> can run for everyone. This attack is called <strong>XSS</strong>. The fix: change the special signs, so the browser shows them and doesn't run them.",
    task: "Write <code>safeText(text)</code>. Change <code>&amp;</code> to <code>&amp;amp;</code>, <code>&lt;</code> to <code>&amp;lt;</code>, <code>&gt;</code> to <code>&amp;gt;</code> and <code>\"</code> to <code>&amp;quot;</code>, <strong>everywhere</strong> in the text.",
    starter: `function safeText(text) {

}

console.log(safeText('<script>steal()</script>'));
`,
    hint: "text.replaceAll(\"&\", \"&amp;\") changes every one. Do the & first. If you do it last, it breaks the ones you already made.",
    answer: `function safeText(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

console.log(safeText('<script>steal()</script>'));`,
    check: `const r = safeText('<b>"Hi" & bye</b>');
      if (r === undefined) return "Return the safe text.";
      if (r.includes("&amp;lt;")) return "The & was changed last, so it broke &lt;. Change & first.";
      if (r.includes("<")) return "There is still a < in the text. Change all of them, not only the first.";
      if (r !== "&lt;b&gt;&quot;Hi&quot; &amp; bye&lt;/b&gt;") return "I expected &lt;b&gt;&quot;Hi&quot; &amp; bye&lt;/b&gt; but got " + r;
      return safeText("Good food") === "Good food" || "Normal text should stay the same.";`,
    quiz: [
      { q: "Does React protect you when you write <code>{comment}</code>?", a: ["Yes, it shows it as text", "No, never", "Only in Chrome"], why: "React does this work for you. The danger is dangerouslySetInnerHTML." },
      { q: "What can an XSS attack do?", a: ["Act as the person who is signed in", "Break the monitor", "Only change colors"], why: "The attacker's code runs inside your page, with that person's access." }]
  }
]);

more("sql", "sql", [{
  id: "sql-migrate", level: 3, title: "Change a table that is in use", goal: "Update a live database without losing data", steps: ["order", "code", "explain"], uses: ["sql-6", "sql-10"],
  seed: `CREATE TABLE patients (id INTEGER PRIMARY KEY, name TEXT, last_visit TEXT);
INSERT INTO patients (name, last_visit) VALUES ('Lea', '2026-11-02'), ('Marco', '2023-04-15'), ('Nina', '2026-08-20');`,
  know: "<code>ALTER TABLE x ADD COLUMN y TEXT NOT NULL DEFAULT 'z'</code> adds a column, and gives old rows a value. <code>CREATE INDEX name ON table (column)</code> makes searching that column fast. A change like this is called a <strong>migration</strong>.",
  plan: ["Make a backup", "Add the new column with a default value", "Fill in the old rows", "Add an index for the new searches", "Check the data", "Put the new code online"],
  task: "The clinic is open and has real patients. Without deleting anything: add a column <code>status</code> that is <code>'active'</code> by default and never empty. Set it to <code>'old'</code> for patients whose <code>last_visit</code> is before <code>'2025-01-01'</code>. Then make an index on <code>status</code>.",
  hint: "Three commands, each with a semicolon: ALTER TABLE, UPDATE with WHERE, and CREATE INDEX.",
  answer: "ALTER TABLE patients ADD COLUMN status TEXT NOT NULL DEFAULT 'active';\n\nUPDATE patients SET status = 'old' WHERE last_visit < '2025-01-01';\n\nCREATE INDEX patients_status ON patients (status);",
  check: (t) => {
    const cols = t.q("PRAGMA table_info(patients)"), c = cols.find((x) => x.name === "status");
    if (!c) return "The patients table has no status column yet.";
    if (/drop\s+table/i.test(t.source)) return "Never drop a table with real patients in it. Use ALTER TABLE.";
    if (!c.notnull) return "status can still be empty. Add NOT NULL.";
    if (!/active/.test(c.dflt_value || "")) return "New patients should be active by default. Add DEFAULT 'active'.";
    const s = t.q("SELECT name, status FROM patients ORDER BY id").map((r) => r.name + " " + r.status).join();
    if (s !== "Lea active,Marco old,Nina active") return "Only Marco's last visit was before 2025. I see: " + (s || "no patients") + ".";
    const on = t.q("PRAGMA index_list(patients)").some((i) => t.q(`PRAGMA index_info(${i.name})`).some((x) => x.name === "status"));
    return on || "Now add the index on status.";
  },
  explain: ["Interview question: “How do you change a database that people are using?”", "I write the change as a migration file, so everyone runs the same steps. I make a backup and try it on a copy first. I add new things before I remove old things, so the old code still works while the new version goes online. After that, I check the data."]
}]);

more("react", "react", [
  {
    id: "react-route", level: 2, title: "Many pages, one app", goal: "Understand how page routing works", uses: ["react-5", "js-find"],
    know: "In a React app, a <strong>router</strong> looks at the address and picks a component. <code>/trips/2</code> has a part that changes, the id. Tools like React Router and Next.js do this for you. Here you build a small one, so you know what they do.",
    task: "Keep the address in state, starting at <code>/</code>. On <code>/</code>, show the heading <strong>All trips</strong> and a button for each trip with its name. A click goes to <code>/trips/</code> and the id. There, show the <strong>name as the heading</strong>, <strong>Fare: 15</strong> with the real fare, and a button <code>Back</code>. The button <code>Old link</code> goes to <code>/trips/99</code>: show <strong>Page not found</strong> and <code>Back</code>.",
    starter: `import { useState } from "react";

const trips = [
  { id: 1, name: "Imus", fare: 15 },
  { id: 2, name: "Dasma", fare: 25 }
];

function App() {
  const [path, setPath] = useState("/");

  return (
    <div>
      <h1>All trips</h1>
      <button onClick={() => setPath("/trips/99")}>Old link</button>
    </div>
  );
}
`,
    hint: "If path is \"/\", return the list page. If not, take the id with Number(path.split(\"/\")[2]) and look for the trip with find. No trip means Page not found.",
    answer: `import { useState } from "react";

const trips = [
  { id: 1, name: "Imus", fare: 15 },
  { id: 2, name: "Dasma", fare: 25 }
];

function App() {
  const [path, setPath] = useState("/");

  if (path === "/") {
    return (
      <div>
        <h1>All trips</h1>
        {trips.map((trip) => (
          <button key={trip.id} onClick={() => setPath("/trips/" + trip.id)}>{trip.name}</button>
        ))}
        <button onClick={() => setPath("/trips/99")}>Old link</button>
      </div>
    );
  }

  const id = Number(path.split("/")[2]);
  const trip = trips.find((t) => t.id === id);
  return (
    <div>
      <h1>{trip ? trip.name : "Page not found"}</h1>
      {trip && <p>Fare: {trip.fare}</p>}
      <button onClick={() => setPath("/")}>Back</button>
    </div>
  );
}`,
    check: async (t) => {
      const b = (w) => t.$$("button").find((x) => x.textContent.trim() === w), h = () => (t.$("h1") || { textContent: "" }).textContent.trim();
      if (h() !== "All trips") return "Start on the page with the heading All trips.";
      for (const [name, fare] of [["Imus", "15"], ["Dasma", "25"]]) {
        if (!b(name)) return `I can't find the button ${name} on the first page.`;
        await t.click(b(name));
        if (h() !== name) return `After a click on ${name}, the heading should be ${name}.`;
        if (!new RegExp("Fare:\\s*" + fare).test(t.host.textContent)) return `The page of ${name} should show Fare: ${fare}.`;
        if (b("Dasma") || b("Imus")) return "The list should not show on the page of one trip.";
        if (!b("Back")) return "Add a Back button.";
        await t.click(b("Back")); if (h() !== "All trips") return "Back should show All trips again.";
      }
      if (!b("Old link")) return "Keep the button Old link.";
      await t.click(b("Old link"));
      return h() === "Page not found" && !!b("Back") || "/trips/99 doesn't exist. Show Page not found and a Back button.";
    },
    quiz: [
      { q: "Why keep the page in the address, and not only in state?", a: ["People can share it, save it and go back", "It is faster", "State can't hold text"], why: "A good link opens the same thing for everyone." },
      { q: "What does Next.js add to React?", a: ["Routing, and pages made on the server", "A new language", "A database"], why: "Pages made on the server show up faster, and search engines can read them." }]
  },
  {
    id: "react-context", level: 3, title: "Share data without passing it down", goal: "Use context for the signed-in user", steps: ["code", "explain"], uses: ["react-3", "react-5"],
    know: "Passing one prop through many components is called <strong>prop drilling</strong>. With context: <code>const Box = createContext(null)</code>, wrap with <code>&lt;Box.Provider value={...}&gt;</code>, and read it anywhere inside with <code>useContext(Box)</code>.",
    task: "<code>UserName</code> and <code>Footer</code> need the user, but <code>Header</code> doesn't care about it. Share the user with <strong>context</strong>. Show the user's name in both. The button <code>Sign out</code> sets the user to null, and then both show <strong>Guest</strong>. Don't pass <code>user</code> as a prop.",
    starter: `import { useState, createContext, useContext } from "react";

const UserContext = createContext(null);

function UserName() {
  return <b>?</b>;
}

function Header() {
  return <header>Hello, <UserName /></header>;
}

function Footer() {
  return <footer>Signed in: ?</footer>;
}

function App() {
  const [user, setUser] = useState({ name: "Ken" });

  return (
    <div>
      <Header />
      <Footer />
      <button onClick={() => setUser(null)}>Sign out</button>
    </div>
  );
}
`,
    hint: "Wrap everything that App returns in <UserContext.Provider value={user}>. In UserName and Footer: const user = useContext(UserContext); Then: user ? user.name : \"Guest\".",
    answer: `import { useState, createContext, useContext } from "react";

const UserContext = createContext(null);

function UserName() {
  const user = useContext(UserContext);
  return <b>{user ? user.name : "Guest"}</b>;
}

function Header() {
  return <header>Hello, <UserName /></header>;
}

function Footer() {
  const user = useContext(UserContext);
  return <footer>Signed in: {user ? user.name : "Guest"}</footer>;
}

function App() {
  const [user, setUser] = useState({ name: "Ken" });

  return (
    <UserContext.Provider value={user}>
      <Header />
      <Footer />
      <button onClick={() => setUser(null)}>Sign out</button>
    </UserContext.Provider>
  );
}`,
    check: async (t) => {
      const h = () => (t.$("header") || { textContent: "" }).textContent, f = () => (t.$("footer") || { textContent: "" }).textContent;
      if (/\buser=\{/.test(t.source)) return "You pass user as a prop. Use context for this one.";
      if (!/useContext\(\s*\w+/.test(t.source) || !/\.Provider/.test(t.source)) return "Wrap the app with UserContext.Provider, and read it with useContext.";
      if (!h().includes("Ken")) return "The header should say Hello, Ken.";
      if (!f().includes("Ken")) return "The footer should show Ken too.";
      await t.click(t.$("button"));
      return h().includes("Guest") && f().includes("Guest") || "After Sign out, the header and the footer should both show Guest.";
    },
    explain: ["Interview question: “When do you use context, and when not?”", "I use context for things that many components need, like the user, the language or the theme. For data that only one or two components need, props are clearer. When the shared data is big and changes often, I use a tool like Zustand or Redux, because every change in context draws all its readers again."]
  }
]);

more("server", "js", [
  {
    id: "srv-idor", level: 2, lib: true, bug: true, title: "Fix it: I can see your records", goal: "Check who owns the data", uses: ["srv-2", "srv-11"],
    task: "Lea is signed in. She changed the 1 in <code>/bookings/1</code> to 2, and saw the private booking of <strong>Marco</strong>! Fix it: a person can open only <strong>their own</strong> booking. For someone else's, answer <strong>404</strong>, the same as for a booking that doesn't exist. Without a sign-in, answer <strong>401</strong>.",
    starter: `const app = express();
const users = { t1: "Lea", t2: "Marco" };
const bookings = [
  { id: 1, owner: "Lea", reason: "Checkup" },
  { id: 2, owner: "Marco", reason: "Private" }
];

app.get("/bookings/:id", (req, res) => {
  const user = users[req.headers.token];
  const booking = bookings.find((b) => b.id === Number(req.params.id));
  if (!booking) return res.status(404).json({ error: "Not found" });
  res.json(booking);
});

console.log(await request("GET", "/bookings/2", {}, { token: "t1" }));
`,
    hint: "First: no user means 401. Then compare booking.owner with user, in the same if as the 404.",
    answer: `const app = express();
const users = { t1: "Lea", t2: "Marco" };
const bookings = [
  { id: 1, owner: "Lea", reason: "Checkup" },
  { id: 2, owner: "Marco", reason: "Private" }
];

app.get("/bookings/:id", (req, res) => {
  const user = users[req.headers.token];
  if (!user) return res.status(401).json({ error: "Sign in first" });

  const booking = bookings.find((b) => b.id === Number(req.params.id));
  if (!booking || booking.owner !== user) {
    return res.status(404).json({ error: "Not found" });
  }
  res.json(booking);
});

console.log(await request("GET", "/bookings/2", {}, { token: "t1" }));`,
    check: async (t) => {
      const g = async (id, token) => (await t.request("GET", "/bookings/" + id, {}, token ? { token } : {})).status;
      if (await g(1, "t1") !== 200 || await g(2, "t2") !== 200) return "Lea should open booking 1, and Marco should open booking 2.";
      if (await g(2, "t1") === 200) return "Lea can still see Marco's booking.";
      if (await g(1, "t2") === 200) return "Marco can still see Lea's booking.";
      if (await g(2, "t1") !== 404) return "For someone else's booking, answer 404.";
      if (await g(9, "t1") !== 404) return "A booking that doesn't exist should still be 404.";
      return await g(1) === 401 || "Without a sign-in, answer 401.";
    },
    quiz: [
      { q: "Why 404 and not 403 here?", a: ["403 would tell a stranger that the booking exists", "404 is faster", "They are the same"], why: "Don't give away information that nobody needs." },
      { q: "The page shows only my own links. Is that enough?", a: ["No, anyone can type another address", "Yes", "Yes, with a strong password"], why: "The server must check the owner every time. This is one of the most common holes in real apps." }]
  },
  {
    id: "srv-n1", level: 2, lib: true, title: "101 questions for one page", goal: "Find the most common reason for a slow API", uses: ["sql-left", "srv-6"],
    seed: `CREATE TABLE doctors (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO doctors (name) VALUES ('Cruz'), ('Reyes'), ('Tan'), ('Abad');
CREATE TABLE bookings (id INTEGER PRIMARY KEY, doctor_id INTEGER);
INSERT INTO bookings (doctor_id) VALUES (1), (1), (2);`,
    task: "This page asks the database one time for the doctors, and then <strong>one more time for each doctor</strong>. With 100 doctors, that is 101 questions! This is the <strong>N+1 problem</strong>. Send the same answer with only <strong>one</strong> <code>ask( )</code>. A doctor with no bookings shows 0.",
    starter: `const app = express();
const stats = { asked: 0 };

function ask(sql, values) {
  stats.asked++;
  return db(sql, values);
}

app.get("/doctors", (req, res) => {
  const doctors = ask("SELECT id, name FROM doctors ORDER BY id");
  const list = doctors.map((doctor) => {
    const rows = ask("SELECT id FROM bookings WHERE doctor_id = ?", [doctor.id]);
    return { name: doctor.name, bookings: rows.length };
  });
  res.json(list);
});

console.log((await request("GET", "/doctors")).body);
console.log("Questions:", stats.asked);
`,
    hint: "Use LEFT JOIN with GROUP BY, like in the level Who never bought? Name the count with AS bookings, so the answer has the right label.",
    answer: `const app = express();
const stats = { asked: 0 };

function ask(sql, values) {
  stats.asked++;
  return db(sql, values);
}

app.get("/doctors", (req, res) => {
  const list = ask(\`
    SELECT doctors.name, COUNT(bookings.id) AS bookings
    FROM doctors
    LEFT JOIN bookings ON bookings.doctor_id = doctors.id
    GROUP BY doctors.id
    ORDER BY doctors.id
  \`);
  res.json(list);
});

console.log((await request("GET", "/doctors")).body);
console.log("Questions:", stats.asked);`,
    pick: ["stats"],
    check: async (t) => {
      t.pick.stats.asked = 0; const r = await t.request("GET", "/doctors"), n = t.pick.stats.asked;
      const s = Array.isArray(r.body) ? r.body.map((d) => d.name + " " + d.bookings).join() : "nothing";
      if (/Cruz 2,Reyes 1$/.test(s)) return "Tan and Abad are missing. They have no bookings, so use LEFT JOIN.";
      if (s !== "Cruz 2,Reyes 1,Tan 0,Abad 0") return "The answer should stay the same: Cruz 2, Reyes 1, Tan 0, Abad 0. I got " + s + ".";
      if (n === 0) return "Use ask( ) for the database, so we can count the questions.";
      return n === 1 || `The page still asks the database ${n} times. It should be 1.`;
    },
    quiz: [
      { q: "Where does the N+1 problem hide?", a: ["In a query inside a loop", "In long CSS", "In a slow phone"], why: "It is fast with 5 test rows, and slow with 5,000 real ones." },
      { q: "How do you notice it?", a: ["Look at how many queries one page makes", "Count the lines of code", "You can't"], why: "Log the queries, or use a tool that shows them." }]
  },
  {
    id: "srv-cookie", level: 2, lib: true, title: "How a site remembers you", goal: "Build sign in, stay in, and sign out", steps: ["order", "code", "explain"], uses: ["srv-10", "srv-11"],
    know: "The browser keeps a small text called a <strong>cookie</strong>, and sends it with every request. <code>res.cookie(\"sid\", id, { httpOnly: true })</code> sets one. <code>httpOnly</code> means the code in the page can't read it, so an attack can't steal it.",
    plan: ["The person sends a name and a password", "The server checks them", "It makes a long random id and remembers who it belongs to", "It sends the id in a cookie", "Every next request brings the cookie back", "Sign out: the server forgets the id"],
    task: "Finish the three routes. <code>POST /login</code>: if the password is right, save a new id in <code>sessions</code> and send it in the cookie <code>sid</code> with <code>httpOnly</code>. If not, <strong>401</strong>. <code>GET /me</code>: answer <code>{ name }</code>, or <strong>401</strong>. <code>POST /logout</code>: forget the session. <code>sidOf(req)</code> reads the cookie for you.",
    starter: `const app = express();
const passwords = { Lea: await hash("mango123") };
const sessions = {};

const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) => n.toString(16)).join("");
const sidOf = (req) => ((req.headers.cookie || "").match(/sid=([^;]+)/) || [])[1];

app.post("/login", async (req, res) => {
  const { name, password } = req.body;

});

app.get("/me", (req, res) => {

});

app.post("/logout", (req, res) => {

  res.json({ ok: true });
});

const answer = await request("POST", "/login", { name: "Lea", password: "mango123" });
console.log(answer.status, answer.headers);
`,
    hint: "In login: await compare(password, passwords[name]). Check first that passwords[name] exists. Then sessions[id] = name. In logout: delete sessions[sidOf(req)].",
    answer: `const app = express();
const passwords = { Lea: await hash("mango123") };
const sessions = {};

const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) => n.toString(16)).join("");
const sidOf = (req) => ((req.headers.cookie || "").match(/sid=([^;]+)/) || [])[1];

app.post("/login", async (req, res) => {
  const { name, password } = req.body;
  const saved = passwords[name];
  if (!saved || !(await compare(password, saved))) {
    return res.status(401).json({ error: "Wrong name or password" });
  }
  const id = newId();
  sessions[id] = name;
  res.cookie("sid", id, { httpOnly: true });
  res.json({ ok: true });
});

app.get("/me", (req, res) => {
  const name = sessions[sidOf(req)];
  if (!name) return res.status(401).json({ error: "Sign in first" });
  res.json({ name });
});

app.post("/logout", (req, res) => {
  delete sessions[sidOf(req)];
  res.json({ ok: true });
});

const answer = await request("POST", "/login", { name: "Lea", password: "mango123" });
console.log(answer.status, answer.headers);`,
    check: async (t) => {
      const login = (name, password) => t.request("POST", "/login", { name, password }), me = (cookie) => t.request("GET", "/me", {}, cookie ? { cookie } : {});
      const a = await login("Lea", "mango123"); if (a.status !== 200) return "The right password should answer 200. I got " + a.status + ".";
      const c = (a.headers && a.headers["set-cookie"]) || ""; if (!/^sid=./.test(c)) return "Send the id in a cookie named sid.";
      if (/^sid=undefined/.test(c)) return "The cookie says undefined. Make an id with newId( ) first.";
      if (!/HttpOnly/i.test(c)) return "Add { httpOnly: true }, so an attack can't read the cookie.";
      if ((await login("Lea", "wrong")).status !== 401) return "A wrong password should get 401.";
      if ((await login("Nobody", "x")).status !== 401) return "A name that doesn't exist should get 401.";
      const mine = c.split(";")[0], r = await me(mine); if (r.status !== 200 || r.body.name !== "Lea") return "After signing in, GET /me should answer { name: \"Lea\" }.";
      if ((await me()).status !== 401 || (await me("sid=fake")).status !== 401) return "Without a good cookie, GET /me should be 401.";
      const again = ((await login("Lea", "mango123")).headers["set-cookie"] || "").split(";")[0]; if (again === mine) return "Every sign-in needs a new id. This one is the same as before.";
      await t.request("POST", "/logout", {}, { cookie: mine });
      if ((await me(mine)).status !== 401) return "After signing out, the old cookie still works. Delete the session.";
      return (await me(again)).status === 200 || "Signing out on one device should not sign out the other one.";
    },
    explain: ["Interview question: “What happens when a user signs in?”", "The server compares the password with the saved hash. If it matches, it makes a random session id, remembers it, and sends it in an httpOnly cookie. The browser sends the cookie with every request, so the server knows who it is. On sign out, the server deletes the session, so the old cookie is useless."]
  },
  {
    id: "srv-jwt", level: 3, lib: true, title: "A token nobody can fake", goal: "Understand JWT by building a small one", steps: ["code", "explain"], uses: ["srv-cookie", "env-1"],
    know: "A <strong>JWT</strong> is a ticket: the data, plus a <strong>signature</strong> made with a secret that only the server knows. Anyone can read the data, but nobody can change it without breaking the signature. Real apps use a tested library for this.",
    task: "Write <code>makeToken(user, ms)</code>: the data has the <code>id</code>, the <code>role</code> and <code>until</code> (now + ms). The token is <code>data.signature</code>. Write <code>readToken(token)</code>: return the data, or <code>null</code> if the signature is wrong, the time is over, or the token is nonsense. <code>pack</code>, <code>unpack</code> and <code>sign</code> are ready.",
    starter: `const SECRET = "only-the-server-knows";
const pack = (data) => btoa(JSON.stringify(data));
const unpack = (text) => JSON.parse(atob(text));
const sign = (text) => hash(text + SECRET);

async function makeToken(user, ms) {

}

async function readToken(token) {

}

const token = await makeToken({ id: 7, role: "patient" }, 60000);
console.log(token);
console.log(await readToken(token));
`,
    hint: "Split the token at the dot. Sign the data part again, and compare it with the signature you received. Only unpack it after that. A token that is not text, or has no dot, is null.",
    answer: `const SECRET = "only-the-server-knows";
const pack = (data) => btoa(JSON.stringify(data));
const unpack = (text) => JSON.parse(atob(text));
const sign = (text) => hash(text + SECRET);

async function makeToken(user, ms) {
  const data = pack({ id: user.id, role: user.role, until: Date.now() + ms });
  return data + "." + (await sign(data));
}

async function readToken(token) {
  const [data, signature] = String(token).split(".");
  if (signature !== (await sign(data))) return null;
  const user = unpack(data);
  if (user.until < Date.now()) return null;
  return user;
}

const token = await makeToken({ id: 7, role: "patient" }, 60000);
console.log(token);
console.log(await readToken(token));`,
    pick: ["makeToken", "readToken"],
    check: async (t) => {
      const { makeToken, readToken } = t.pick, tok = await makeToken({ id: 7, role: "patient", password: "mango" }, 5000);
      if (typeof tok !== "string" || tok.split(".").length !== 2) return "makeToken should return the data, a dot, and the signature.";
      const [d, s] = tok.split("."); let data; try { data = JSON.parse(atob(d)); } catch (e) { return "Use pack for the data part."; }
      if ("password" in data) return "The password is inside the token, and anyone can read it! Take only id and role.";
      const read = async (x) => { try { return await readToken(x); } catch (e) { return "a crash"; } }, me = await read(tok);
      if (!me || me.id !== 7 || me.role !== "patient") return "readToken should give back the id and the role.";
      if (await read(btoa(JSON.stringify({ ...data, role: "admin" })) + "." + s) !== null) return "I changed my role to admin, and the server believed me! Check the signature.";
      if (await read(await makeToken({ id: 7, role: "patient" }, -10)) !== null) return "This token is too old, but it still works. Check until.";
      for (const x of ["nonsense", "", undefined]) if (await read(x) !== null) return `For ${JSON.stringify(x)}, readToken should return null, and not crash.`;
      return true;
    },
    explain: ["Interview question: “Session or JWT? What is the difference?”", "With a session, the server remembers who is signed in, and the cookie has only an id. With a JWT, the data is in the token itself, and the signature proves it is real, so many servers can check it without a shared list. But a JWT is hard to cancel early, so I give it a short time. I never put secrets in it, because anyone can read it."]
  },
  {
    id: "srv-webhook", level: 3, lib: true, title: "The payment came. Really?", goal: "Handle payment messages like a real shop", steps: ["order", "code", "explain"], uses: ["srv-twice", "srv-jwt"],
    seed: `CREATE TABLE orders (id INTEGER PRIMARY KEY, total INTEGER, status TEXT);
INSERT INTO orders (total, status) VALUES (50000, 'waiting'), (12000, 'waiting');
CREATE TABLE events (id TEXT PRIMARY KEY);
CREATE TABLE receipts (id INTEGER PRIMARY KEY, order_id INTEGER);`,
    know: "When a customer pays with GCash or a card, the payment company sends <strong>your server</strong> a message. It is called a <strong>webhook</strong>. It is signed, and it can arrive <strong>more than one time</strong>.",
    plan: ["Check the signature", "If this event was handled before, answer 200 and stop", "Find the order and compare the amount", "Mark it as paid, and make one receipt", "Remember the event", "Answer 200"],
    task: "Write <code>POST /webhooks/pay</code>. The body is <code>{ event, order, amount }</code>. The header <code>signature</code> must be the same as <code>await signOf(event, order, amount)</code>, or answer <strong>401</strong>. A wrong order or amount gets <strong>400</strong>. If all is fine: set the order to <code>paid</code>, add <strong>one</strong> row to <code>receipts</code>, and answer 200. If the same <code>event</code> comes again, answer 200 and change nothing.",
    starter: `const app = express();
const signOf = (event, order, amount) => hash([event, order, amount, "shop-secret"].join("|"));

app.post("/webhooks/pay", async (req, res) => {
  const { event, order, amount } = req.body;

  res.json({ ok: true });
});

const body = { event: "e1", order: 1, amount: 50000 };
const signature = await signOf("e1", 1, 50000);
console.log(await request("POST", "/webhooks/pay", body, { signature }));
console.log(db("SELECT * FROM orders"));
`,
    hint: "db always gives a list. Has this event been handled? db(\"SELECT id FROM events WHERE id = ?\", [event]).length. The order must exist, and its total must be the same as amount.",
    answer: `const app = express();
const signOf = (event, order, amount) => hash([event, order, amount, "shop-secret"].join("|"));

app.post("/webhooks/pay", async (req, res) => {
  const { event, order, amount } = req.body;
  if (req.headers.signature !== (await signOf(event, order, amount))) {
    return res.status(401).json({ error: "Bad signature" });
  }
  if (db("SELECT id FROM events WHERE id = ?", [event]).length > 0) {
    return res.json({ ok: true });
  }
  const found = db("SELECT * FROM orders WHERE id = ?", [order])[0];
  if (!found || found.total !== amount) {
    return res.status(400).json({ error: "Wrong order or amount" });
  }
  db("UPDATE orders SET status = 'paid' WHERE id = ?", [order]);
  db("INSERT INTO receipts (order_id) VALUES (?)", [order]);
  db("INSERT INTO events (id) VALUES (?)", [event]);
  res.json({ ok: true });
});

const body = { event: "e1", order: 1, amount: 50000 };
const signature = await signOf("e1", 1, 50000);
console.log(await request("POST", "/webhooks/pay", body, { signature }));
console.log(db("SELECT * FROM orders"));`,
    pick: ["signOf"],
    check: async (t) => {
      const pay = async (event, order, amount, bad) => { try { return (await t.request("POST", "/webhooks/pay", { event, order, amount }, { signature: bad || await t.pick.signOf(event, order, amount) })).status; } catch (e) { return "a crash"; } };
      const st = () => t.db("SELECT status FROM orders WHERE id = 2")[0].status, rec = () => t.db("SELECT id FROM receipts WHERE order_id = 2").length;
      let s = await pay("x1", 2, 12000, "fake"); if (st() === "paid") return "A stranger sent a fake message and got a free order! Check the signature first."; if (s !== 401) return `A bad signature should get 401. I got ${s}.`;
      s = await pay("x2", 2, 1); if (st() === "paid") return "They paid 1 centavo for an order of 12000! Compare the amount."; if (s !== 400) return `A wrong amount should get 400. I got ${s}.`;
      s = await pay("x3", 99, 12000); if (s !== 400) return `Order 99 doesn't exist, so answer 400. I got ${s}.`;
      s = await pay("x4", 2, 12000); if (s !== 200 || st() !== "paid") return "A good payment should answer 200, and set the order to paid.";
      if (rec() !== 1) return `One payment should make 1 receipt, but I see ${rec()}.`;
      s = await pay("x4", 2, 12000); if (rec() !== 1) return "The same event came again, and the customer got a second receipt."; if (s !== 200) return "When the same event comes again, answer 200. If not, they keep sending it.";
      return t.db("SELECT status FROM orders WHERE id = 1").length === 1 || "Don't delete other orders.";
    },
    explain: ["Interview question: “How do you handle payments in your app?”", "I never save card numbers. A payment company does the payment, and sends my server a webhook. I check the signature, so nobody can fake it. I check the amount with my own order. I save the event id, because the same message can come again. Only then I mark the order as paid. I don't trust the page that says “payment successful”."]
  },
  {
    id: "srv-live", level: 3, lib: true, title: "Live updates", goal: "Send news to everyone who is watching", uses: ["srv-14", "js-debounce"],
    know: "With normal requests, the page must ask. With a <strong>WebSocket</strong> the line stays open, so the server can speak first. On the server, you keep a list of who is listening. This pattern is called <strong>publish and subscribe</strong>.",
    task: "Build the heart of a live queue screen. <code>makeFeed()</code> returns <code>{ join, send }</code>. <code>join(fn)</code> adds a listener, and returns a function that <strong>removes</strong> it. <code>send(news)</code> calls every listener. If one listener throws an error, <strong>the others must still get the news</strong>.",
    starter: `function makeFeed() {

}

const feed = makeFeed();
const leave = feed.join((news) => console.log("Lobby screen:", news));
feed.join((news) => console.log("Phone of Lea:", news));

feed.send("Now serving number 12");
leave();
feed.send("Now serving number 13");
`,
    hint: "Keep a Set of listeners inside makeFeed. join adds one, and returns () => listeners.delete(fn). In send, put try and catch around each call.",
    answer: `function makeFeed() {
  const listeners = new Set();
  return {
    join(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    send(news) {
      for (const fn of listeners) {
        try {
          fn(news);
        } catch (error) {
          console.log("One listener failed:", error.message);
        }
      }
    }
  };
}

const feed = makeFeed();
const leave = feed.join((news) => console.log("Lobby screen:", news));
feed.join((news) => console.log("Phone of Lea:", news));

feed.send("Now serving number 12");
leave();
feed.send("Now serving number 13");`,
    pick: ["makeFeed"],
    check: async (t) => {
      const f = t.pick.makeFeed(), a = [], b = [];
      if (!f || typeof f.join !== "function" || typeof f.send !== "function") return "makeFeed should return an object with join and send.";
      const leave = f.join((x) => a.push(x)); f.join(() => { throw new Error("Lost signal"); }); f.join((x) => b.push(x));
      if (typeof leave !== "function") return "join should return a function that removes the listener.";
      try { f.send("12"); } catch (e) { return "One broken phone stopped the news for everyone. Catch the error of each listener."; }
      if (a.join() !== "12") return "The first listener should get the news one time.";
      if (b.join() !== "12") return "The listener after the broken one got nothing.";
      leave(); f.send("13");
      if (a.length !== 1) return "This person left, but still gets the news.";
      if (b.join() !== "12,13") return "The others should still get the news after someone leaves.";
      const other = t.pick.makeFeed(), c = []; other.join((x) => c.push(x)); f.send("14");
      return c.length === 0 || "Two feeds are mixed up. Keep the listeners inside makeFeed.";
    },
    quiz: [
      { q: "Which feature needs a WebSocket?", a: ["A chat", "A page about the clinic", "A contact form"], why: "New messages must arrive without asking." },
      { q: "People leave, but you never remove their listeners. What happens?", a: ["The server slowly fills its memory", "Nothing", "The page looks different"], why: "This is a memory leak. It is the same reason to clean up in useEffect." }]
  }
]);

more("ship", "js", [
  {
    id: "ship-docker", level: 2, title: "It works on my computer", goal: "Know what Docker does and when to use it", steps: ["order", "quiz", "explain"], uses: ["env-1", "ship-1"],
    plan: ["FROM node:22 (start from a ready computer that has Node)", "WORKDIR /app (choose a folder)", "COPY package*.json ./ (bring only the list of packages)", "RUN npm ci (install the packages)", "COPY . . (bring your code)", "CMD [\"node\", \"server.js\"] (start the app)"],
    task: "“It works on my computer!” But not on the server, because the Node version is different. <strong>Docker</strong> packs your app with everything it needs into one box, called an <strong>image</strong>. A running image is a <strong>container</strong>. The recipe is a <strong>Dockerfile</strong>. Put its lines in the best order. This game can't run Docker, so try it on your computer after.",
    quiz: [
      { q: "Why copy <code>package.json</code> before the rest of the code?", a: ["Docker can reuse the installed packages when only your code changed", "It is alphabetical", "npm needs an empty folder"], why: "Docker remembers each step. So the slow install runs again only when the packages change." },
      { q: "What is the difference between an image and a container?", a: ["The image is the packed box, the container is it running", "They are the same", "A container is smaller"], why: "From one image, you can start many containers." },
      { q: "Where do you put the database password?", a: ["In the environment, when the container starts", "In the Dockerfile", "In the image"], why: "Anyone who has the image can read what is inside it." }],
    explain: ["Interview question: “Why do teams use Docker?”", "So that the app runs the same way on every computer: mine, my teammate's and the server. The Dockerfile is the recipe, the image is the result, and a container is the image running. It also makes it easy to start a database for testing. For a small site on Vercel, I don't need it."]
  },
  {
    id: "ship-ci", level: 2, title: "A robot that checks your code", goal: "Know how teams release safely with CI/CD", steps: ["order", "quiz", "explain"], uses: ["git-2", "test-1"],
    plan: ["Push your branch and open a pull request", "The robot installs the packages", "The robot runs the tests", "A teammate reads your code", "Merge into main", "The robot puts the new version online"],
    task: "Your team has 5 developers. Last week, someone forgot to run the tests and broke the login. Now a robot checks every change. This is <strong>CI/CD</strong>, and GitHub Actions is a common one. Put the steps in order.",
    quiz: [
      { q: "The tests fail in your pull request. What happens?", a: ["It can't be merged until you fix it", "It goes online anyway", "Your branch is deleted"], why: "That is the job of CI: stop problems before they reach the users." },
      { q: "What do reviewers like?", a: ["A small change with a clear reason", "2,000 lines in one go", "No description"], why: "Small changes are easy to understand, and easy to take back." },
      { q: "Your game on Vercel goes online after every push to GitHub. Which part is that?", a: ["CD, continuous delivery", "A database", "A cookie"], why: "You already use it!" }],
    explain: ["Interview question: “How does your code get from your computer to the users?”", "I work in a branch and open a pull request. CI installs the project and runs the tests. A teammate reviews it. After the merge, the new version goes online automatically. If something is wrong, I go back to the last good version."]
  }
]);

more("build", "js", [{
  id: "app-9", level: 3, project: true, title: "From 1 clinic to 500", goal: "Answer a system design interview question", steps: ["order", "quiz", "explain"], uses: ["srv-15", "srv-cache2", "srv-jobs", "sql-migrate"],
  plan: ["Ask questions: how many users, and what must never fail?", "Draw the simple version: page, API, database", "Measure, and find the slowest part", "Add indexes, and fix slow queries", "Add a cache for things that many people read", "Move slow work, like messages, to a queue", "Run more servers behind a load balancer", "Watch it, and set up alerts"],
  task: "Your clinic app is a success! A company wants it for <strong>500 clinics</strong> and 1 million patients. In an interview, they ask you to design it. A good answer starts simple, and adds one thing at a time, <strong>only when it is needed</strong>. Put the steps in order.",
  quiz: [
    { q: "500 clinics use one database. How do you keep their data apart?", a: ["Every row has a clinic_id, and every query checks it", "Trust the page to show the right one", "Give every clinic the same password"], why: "One forgotten check shows private data to another clinic, so do it in one place." },
    { q: "You run 5 servers. Where do the sessions go?", a: ["In a shared place, like Redis or the database", "In the memory of each server", "In the CSS"], why: "The next request may reach another server, which knows nothing about you." },
    { q: "The database is the slowest part. What do you try first?", a: ["Look for a missing index or a slow query", "Buy 10 databases", "Write it again in another language"], why: "The cheapest fix often gives the biggest win." }],
  explain: ["Interview question: “Design a booking system for 500 clinics.”", "First I ask how many people book at the same time, and what must never go wrong. Two people can't get the same time, so the database has a UNIQUE rule. I start with one API and one database, with clinic_id on every row. I add indexes, then a cache for the lists that many people read. Reminders go through a queue. The servers keep no state, so I can add more behind a load balancer. I watch errors and speed, and I improve the slowest part first."]
}]);

for (const l of HARDER) {
  if (l.quiz) QUIZ[l.id] = l.quiz;
  if (l.explain) EXPLAIN[l.id] = l.explain;
  GOALS[l.id] = l.goal;
  LESSONS.push(l);
}
LESSONS.sort((a, b) => TRACKS.indexOf(a.track) - TRACKS.indexOf(b.track) || a.level - b.level);
