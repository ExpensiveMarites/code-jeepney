// The database lessons, and the levels that mix what you learned before.
// seed = the tables the level starts with. uses = the earlier lessons it mixes.

const JEEPS = `CREATE TABLE jeeps (id INTEGER PRIMARY KEY, route TEXT, seats INTEGER, fare INTEGER);
INSERT INTO jeeps (route, seats, fare) VALUES ('Imus', 18, 15), ('Bacoor', 20, 13), ('Dasma', 16, 20);`;
const DISHES = `CREATE TABLE dishes (id INTEGER PRIMARY KEY, name TEXT, kind TEXT, price INTEGER, available INTEGER);
INSERT INTO dishes (name, kind, price, available) VALUES ('Adobo', 'ulam', 80, 1), ('Sinigang', 'ulam', 95, 1), ('Lumpia', 'snack', 40, 1), ('Kare-kare', 'ulam', 120, 0), ('Turon', 'snack', 20, 1);`;
const ORDERS = `CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO customers (name) VALUES ('Ana'), ('Ben'), ('Carla');
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total INTEGER);
INSERT INTO orders (customer_id, item, total) VALUES (1, 'Adobo', 80), (2, 'Turon', 20), (1, 'Sinigang', 95);`;
const STOPS = `CREATE TABLE stops (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO stops (name) VALUES ('Imus'), ('Bacoor');`;
const BULALO = "INSERT INTO dishes (name, kind, price, available) VALUES ('Bulalo', 'ulam', 98, 1), ('Fishball', 'snack', 10, 1);";

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sorted = (rows) => rows.map((r) => JSON.stringify(r)).sort();
const flat = (rows) => rows.map((r) => r[0]);
const SQL_STEPS = ["learn", "warm", "code", "quiz"], MIX_STEPS = ["code", "quiz"];

LESSONS.push(
  {
    id: "sql-1", track: "sql", title: "Read a table", seed: DISHES, exampleSeed: JEEPS,
    learn: ["A database keeps data in <strong>tables</strong>, like sheets with rows and columns. You talk to it with a language called SQL.", "<code>SELECT</code> picks the columns. <code>FROM</code> picks the table."],
    example: "SELECT route, seats\nFROM jeeps;", result: "Imus | 18\nBacoor | 20\nDasma | 16",
    task: "Show the <code>name</code> and <code>price</code> of every dish in the <code>dishes</code> table.",
    starter: "SELECT\nFROM dishes;\n", hint: "After SELECT, write the two column names with a comma between them.",
    answer: "SELECT name, price\nFROM dishes;",
    check: (t) => !t.cols.length ? "Nothing was shown yet. Start with SELECT name, price." : !same(t.cols, ["name", "price"]) ? `You are showing: ${t.cols.join(", ")}. Show only name and price, in that order.` : t.rows.length === 5 || "Show all 5 dishes."
  },
  {
    id: "sql-2", track: "sql", title: "Pick rows with WHERE", seed: DISHES, exampleSeed: JEEPS,
    learn: ["<code>WHERE</code> keeps only the rows you need. It is like <code>if</code>, but for a table.", "You can use <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code> and <code>=</code>. Here, equal is only one <code>=</code>."],
    example: "SELECT route\nFROM jeeps\nWHERE fare > 14;", result: "Imus\nDasma",
    task: "Show the <code>name</code> of every dish with a price <strong>less than 50</strong>.",
    starter: "SELECT name\nFROM dishes\n", hint: "Add a third line that starts with WHERE. The column is price.",
    answer: "SELECT name\nFROM dishes\nWHERE price < 50;",
    check: (t) => !same(t.cols, ["name"]) ? "Show only the name column." : t.rows.length === 5 ? "It still shows all dishes. Add WHERE with the price." : same(flat(t.again(BULALO)), ["Lumpia", "Turon", "Fishball"]) || "These are not the right dishes. Keep the ones with a price less than 50."
  },
  {
    id: "sql-3", track: "sql", title: "Text and AND", seed: DISHES, exampleSeed: JEEPS,
    learn: ["Text in SQL goes inside <strong>single quotes</strong>: <code>'Imus'</code>.", "<code>AND</code> joins two questions. A row stays only when both answers are yes."],
    example: "SELECT route, seats\nFROM jeeps\nWHERE route = 'Imus' AND fare < 20;", result: "Imus | 18",
    task: "Show the <code>name</code> of every dish where the kind is <code>'ulam'</code> <strong>and</strong> the price is less than 100.",
    starter: "SELECT name\nFROM dishes\n", hint: "WHERE kind = 'ulam' AND ... then the price question.",
    answer: "SELECT name\nFROM dishes\nWHERE kind = 'ulam' AND price < 100;",
    check: (t) => { const r = flat(t.again(BULALO)); return !same(t.cols, ["name"]) ? "Show only the name column." : r.includes("Lumpia") ? "Snacks are still in the list. Keep only kind = 'ulam'." : r.includes("Kare-kare") ? "Kare-kare costs 120, so it should not be here. Add AND price < 100." : same(r, ["Adobo", "Sinigang", "Bulalo"]) || "Not the right dishes yet. You need both questions, joined by AND."; }
  },
  {
    id: "sql-4", track: "sql", title: "Sort and limit", seed: DISHES, exampleSeed: JEEPS,
    learn: ["<code>ORDER BY</code> sorts the rows, from small to big. Add <code>DESC</code> for big to small.", "<code>LIMIT</code> says how many rows to show."],
    example: "SELECT route, fare\nFROM jeeps\nORDER BY fare DESC\nLIMIT 1;", result: "Dasma | 20",
    task: "Show the <code>name</code> of the <strong>3 cheapest</strong> dishes, with the cheapest one first.",
    starter: "SELECT name\nFROM dishes\n", hint: "Small to big is the normal order, so you don't need DESC.",
    answer: "SELECT name\nFROM dishes\nORDER BY price\nLIMIT 3;",
    check: (t) => { const r = flat(t.rows); return !same(t.cols, ["name"]) ? "Show only the name column." : r.length !== 3 ? `You are showing ${r.length} rows. Use LIMIT 3.` : r[0] === "Kare-kare" ? "That starts with the most expensive. Remove DESC." : same(flat(t.again(BULALO)), ["Fishball", "Turon", "Lumpia"]) || "Sort by price before the limit."; }
  },
  {
    id: "sql-mix1", track: "sql", title: "Checkpoint: best sellers", mix: true, steps: MIX_STEPS, uses: ["sql-1", "sql-2", "sql-4"], seed: DISHES,
    task: "The owner asks: “What are my <strong>2 most expensive</strong> dishes that are <strong>available</strong>?” Show the <code>name</code> and <code>price</code>, highest price first. In this table, available is 1 for yes and 0 for no.",
    starter: "", hint: "Put the lines in this order: SELECT, FROM, WHERE, ORDER BY, LIMIT.",
    answer: "SELECT name, price\nFROM dishes\nWHERE available = 1\nORDER BY price DESC\nLIMIT 2;",
    check: (t) => { const r = t.again(BULALO); return !same(t.cols, ["name", "price"]) ? "Show the name and the price, in that order." : r.some((x) => x[0] === "Kare-kare") ? "Kare-kare is not available. Keep only the rows where available = 1." : r.length !== 2 ? "Show only 2 dishes." : same(r, [["Bulalo", 98], ["Sinigang", 95]]) || "Check the order. The highest price comes first."; }
  },
  {
    id: "sql-5", track: "sql", title: "Add a row", seed: DISHES, exampleSeed: JEEPS,
    learn: ["<code>INSERT INTO</code> adds a new row. First you name the columns, then you give the <code>VALUES</code> in the same order.", "You don't write the id. The database counts it for you."],
    example: "INSERT INTO jeeps (route, seats, fare)\nVALUES ('Silang', 18, 25);\n\nSELECT route FROM jeeps;", result: "Imus\nBacoor\nDasma\nSilang",
    task: "Add a dish: the name is <code>'Halo-halo'</code>, the kind is <code>'snack'</code>, the price is <code>60</code>, and available is <code>1</code>.",
    starter: "INSERT INTO dishes (name, kind, price, available)\n\n\nSELECT * FROM dishes;\n", hint: "Write VALUES and four values in brackets. Text needs single quotes, and the line ends with ;",
    answer: "INSERT INTO dishes (name, kind, price, available)\nVALUES ('Halo-halo', 'snack', 60, 1);\n\nSELECT * FROM dishes;",
    check: (t) => { const r = t.q("SELECT kind, price, available FROM dishes WHERE name = 'Halo-halo'"); return !r.length ? "I can't find Halo-halo in the table. Check the spelling and the quotes." : r.length > 1 ? "Halo-halo was added more than once. Insert it one time." : same(r[0], { kind: "snack", price: 60, available: 1 }) || "Halo-halo is there, but some values are different. The order must match the columns."; }
  },
  {
    id: "sql-6", track: "sql", title: "Change a row", seed: DISHES, exampleSeed: JEEPS,
    learn: ["<code>UPDATE</code> picks the table, and <code>SET</code> gives the new value.", "Never forget <code>WHERE</code>. Without it, <strong>every row</strong> changes."],
    example: "UPDATE jeeps\nSET fare = 17\nWHERE route = 'Imus';\n\nSELECT route, fare FROM jeeps;", result: "Imus | 17\nBacoor | 13\nDasma | 20",
    task: "Change the price of <code>'Adobo'</code> to <strong>90</strong>. Leave the other dishes alone.",
    starter: "UPDATE dishes\n\n\nSELECT name, price FROM dishes;\n", hint: "You need two more lines: SET price = ... and WHERE name = ...;",
    answer: "UPDATE dishes\nSET price = 90\nWHERE name = 'Adobo';\n\nSELECT name, price FROM dishes;",
    check: (t) => { const p = t.q("SELECT price FROM dishes ORDER BY id").map((r) => r.price); return p.every((x) => x === 90) ? "Oh no, every dish costs 90 now! Add WHERE so only Adobo changes." : p[0] !== 90 ? `Adobo still costs ${p[0]}. Set the price to 90.` : same(p, [90, 95, 40, 120, 20]) || "Another dish changed too. Check your WHERE line."; }
  },
  {
    id: "sql-7", track: "sql", title: "Remove a row", seed: DISHES, exampleSeed: JEEPS,
    learn: ["<code>DELETE FROM</code> removes rows. There is no undo here, so always check <code>WHERE</code> first.", "A good habit: run a <code>SELECT</code> with the same WHERE before you delete. Then you see what will go away."],
    example: "DELETE FROM jeeps\nWHERE route = 'Bacoor';\n\nSELECT route FROM jeeps;", result: "Imus\nDasma",
    task: "Remove every dish that is <strong>not available</strong>. For those, <code>available</code> is 0.",
    starter: "\n\nSELECT name FROM dishes;\n", hint: "DELETE FROM dishes, then WHERE with available = 0;",
    answer: "DELETE FROM dishes\nWHERE available = 0;\n\nSELECT name FROM dishes;",
    check: (t) => { const r = t.q("SELECT name FROM dishes").map((x) => x.name); return !r.length ? "All the dishes are gone! Add WHERE available = 0." : r.includes("Kare-kare") ? "Kare-kare is still there. It is the one that is not available." : r.length === 4 || "Too many dishes were removed. Check your WHERE line."; }
  },
  {
    id: "sql-8", track: "sql", title: "Count and add up", seed: ORDERS, exampleSeed: JEEPS,
    learn: ["<code>COUNT(*)</code> counts the rows. <code>SUM(column)</code> adds up a column.", "The database does the math, and you get one row back."],
    example: "SELECT COUNT(*), SUM(seats)\nFROM jeeps;", result: "3 | 54",
    task: "Show <strong>how many</strong> orders there are, and the <strong>sum</strong> of their <code>total</code>, in that order.",
    starter: "SELECT\nFROM orders;\n", hint: "It is the same shape as the example. The column to add up is total.",
    answer: "SELECT COUNT(*), SUM(total)\nFROM orders;",
    check: (t) => { const r = t.again("INSERT INTO orders (customer_id, item, total) VALUES (3, 'Lumpia', 40);"); return !t.rows.length ? "Nothing was shown yet. Use COUNT(*) and SUM(total)." : t.rows[0].length !== 2 ? "Show two things: the count and the sum." : same(r, [[4, 235]]) || `You got ${t.rows[0].join(" and ")}. It should be 3 and 195, counted by the database.`; }
  },
  {
    id: "sql-9", track: "sql", title: "Totals for each group", seed: ORDERS,
    exampleSeed: "CREATE TABLE rides (id INTEGER PRIMARY KEY, route TEXT, riders INTEGER); INSERT INTO rides (route, riders) VALUES ('Bacoor', 9), ('Imus', 12), ('Imus', 15);",
    learn: ["<code>GROUP BY</code> puts rows with the same value into one pile. Then <code>COUNT</code> or <code>SUM</code> works on each pile.", "This is how a dashboard shows sales for each day, or bookings for each doctor."],
    example: "SELECT route, SUM(riders)\nFROM rides\nGROUP BY route;", result: "Bacoor | 9\nImus | 27",
    task: "Show each <code>customer_id</code> and the <strong>sum</strong> of that customer's <code>total</code>.",
    starter: "SELECT customer_id\nFROM orders\n", hint: "Add SUM(total) after customer_id, and put the rows in piles by customer_id.",
    answer: "SELECT customer_id, SUM(total)\nFROM orders\nGROUP BY customer_id;",
    check: (t) => t.rows.length && t.rows[0].length !== 2 ? "Show two columns: customer_id and SUM(total)." : t.rows.length === 1 ? "Everything is in one pile. Add GROUP BY customer_id." : same(sorted(t.rows), sorted([[1, 175], [2, 20]])) || "Customer 1 should have 175, and customer 2 should have 20."
  },
  {
    id: "sql-10", track: "sql", title: "Make a table", seed: "", exampleSeed: "",
    learn: ["<code>CREATE TABLE</code> makes a new table. Each column has a name and a type: <code>TEXT</code> for words, <code>INTEGER</code> for whole numbers.", "<code>id INTEGER PRIMARY KEY</code> gives every row its own number, like a plate number."],
    example: "CREATE TABLE stops (\n  id INTEGER PRIMARY KEY,\n  name TEXT\n);\n\nINSERT INTO stops (name) VALUES ('Imus');\nSELECT * FROM stops;", result: "1 | Imus",
    task: "Make a table named <code>pets</code> with three columns: <code>id</code>, <code>name</code> (words) and <code>age</code> (whole number).",
    starter: "CREATE TABLE pets (\n\n);\n", hint: "Copy the two columns from the example. Then add a comma and the age column.",
    answer: "CREATE TABLE pets (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  age INTEGER\n);",
    check: (t) => { const c = t.q("PRAGMA table_info(pets)"), by = (n) => c.find((x) => x.name === n); if (!c.length) return "I can't find a table named pets."; for (const n of ["id", "name", "age"]) if (!by(n)) return `The column ${n} is missing.`; return !by("id").pk ? "Make id the PRIMARY KEY." : !/TEXT/i.test(by("name").type) ? "name should be TEXT." : /INT/i.test(by("age").type) || "age should be INTEGER."; }
  },
  {
    id: "sql-11", track: "sql", title: "Connect two tables", seed: ORDERS,
    exampleSeed: "CREATE TABLE drivers (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO drivers (name) VALUES ('Jose'), ('Rosa'); CREATE TABLE trips (id INTEGER PRIMARY KEY, driver_id INTEGER, route TEXT); INSERT INTO trips (driver_id, route) VALUES (1, 'Imus'), (2, 'Bacoor');",
    learn: ["Tables can point to each other. A trip doesn't keep the driver's name. It keeps the driver's <strong>id</strong>.", "<code>JOIN</code> puts the matching rows side by side. <code>ON</code> says which two columns must match."],
    example: "SELECT drivers.name, trips.route\nFROM trips\nJOIN drivers ON trips.driver_id = drivers.id;", result: "Jose | Imus\nRosa | Bacoor",
    task: "Show the customer's <code>name</code> and the <code>item</code> for every order.",
    starter: "SELECT customers.name, orders.item\nFROM orders\n", hint: "JOIN the customers table. The columns that match are orders.customer_id and customers.id.",
    answer: "SELECT customers.name, orders.item\nFROM orders\nJOIN customers ON orders.customer_id = customers.id;",
    check: (t) => !same(t.cols, ["name", "item"]) ? "Show the customer's name, then the item." : t.rows.length > 3 ? "Every customer is matched with every order. Add ON to say which columns must match." : same(sorted(t.rows), sorted([["Ana", "Adobo"], ["Ben", "Turon"], ["Ana", "Sinigang"]])) || "Some names are with the wrong order. Match orders.customer_id with customers.id."
  },
  {
    id: "sql-clinic", track: "sql", title: "Clinic schedule", project: true, mix: true, steps: ["code", "explain"], uses: ["sql-3", "sql-4", "sql-11"],
    seed: `CREATE TABLE patients (id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO patients (name) VALUES ('Lea'), ('Marco'), ('Nina');
CREATE TABLE bookings (id INTEGER PRIMARY KEY, patient_id INTEGER, service TEXT, day INTEGER, status TEXT);
INSERT INTO bookings (patient_id, service, day, status) VALUES (3, 'Cleaning', 12, 'confirmed'), (1, 'Checkup', 5, 'confirmed'), (2, 'Checkup', 8, 'cancelled'), (1, 'X-ray', 20, 'confirmed');`,
    task: "A clinic needs its schedule. Show the patient's <code>name</code>, the <code>service</code> and the <code>day</code> for every <strong>confirmed</strong> booking, with the earliest day first.",
    starter: "", hint: "Join the tables first and check the result. Then add WHERE, and ORDER BY at the end.",
    answer: "SELECT patients.name, bookings.service, bookings.day\nFROM bookings\nJOIN patients ON bookings.patient_id = patients.id\nWHERE bookings.status = 'confirmed'\nORDER BY bookings.day;",
    check: (t) => { const r = t.again("INSERT INTO bookings (patient_id, service, day, status) VALUES (2, 'Braces', 1, 'confirmed');"); return !same(t.cols, ["name", "service", "day"]) ? "Show three columns in this order: name, service, day." : t.rows.length > 4 ? "Every patient is matched with every booking. Check the ON part." : t.rows.some((x) => x[0] === "Marco") ? "Marco's booking is cancelled. Keep only the confirmed ones." : same(r, [["Marco", "Braces", 1], ["Lea", "Checkup", 5], ["Nina", "Cleaning", 12], ["Lea", "X-ray", 20]]) || "Almost! Check that names match their bookings, and that the earliest day is first."; }
  },

  // ---------- Mix City: JavaScript, React and a database together ----------
  {
    id: "mix-1", track: "mix", kind: "js", title: "JavaScript asks the database", needs: ["js", "sql"], steps: ["learn", "code", "quiz"], uses: ["js-10", "sql-2"], seed: DISHES, exampleSeed: JEEPS,
    learn: ["Now your topics work together. In this game, <code>db(\"...\")</code> sends SQL to the database.", "It gives back a list of objects, one for each row. You already know how to use those!", "In a real app, the answer takes a moment to arrive, so you will also learn <code>await</code> later. Here it is instant."],
    example: "const jeeps = db(\"SELECT route FROM jeeps WHERE fare > 14\");\n\nconst names = jeeps.map((jeep) => jeep.route);\nconsole.log(names);", result: "[\"Imus\",\"Dasma\"]",
    task: "Make a list named <code>cheap</code> with the <strong>names</strong> of dishes that cost less than 50. Let SQL pick the rows, and let <code>map</code> take the names.",
    starter: "const dishes = db(\"SELECT * FROM dishes\");\n\n\n", hint: "Add WHERE price < 50 to the SQL. Then make cheap from dishes with map.",
    answer: "const dishes = db(\"SELECT * FROM dishes WHERE price < 50\");\n\nconst cheap = dishes.map((dish) => dish.name);\nconsole.log(cheap);",
    check: `if (typeof cheap === "undefined") return "Make a list named cheap.";
      if (!Array.isArray(cheap)) return "cheap should be a list.";
      if (cheap.some((x) => typeof x === "object")) return "cheap has whole dishes in it. Use map to take only the names.";
      if (cheap.length === 5) return "All the dishes are there. Add WHERE price < 50 to your SQL.";
      return JSON.stringify(cheap) === '["Lumpia","Turon"]' || "It should be Lumpia and Turon, but I got " + JSON.stringify(cheap) + ".";`
  },
  {
    id: "mix-2", track: "mix", kind: "js", title: "Save with a function", needs: ["js", "sql"], steps: ["learn", "code", "quiz"], uses: ["js-6", "sql-5"], seed: DISHES, exampleSeed: STOPS,
    learn: ["A function can save data too. Put a <code>?</code> where the value goes, and give the real value in a list after the SQL.", "Why not put the value inside the SQL text? People can type anything, also quotes or SQL commands. The <code>?</code> keeps your database safe."],
    example: "function addStop(name) {\n  db(\"INSERT INTO stops (name) VALUES (?)\", [name]);\n  return db(\"SELECT * FROM stops\").length;\n}\n\nconsole.log(addStop(\"Dasma\"));", result: "3",
    task: "Write a function <code>addDish</code> that takes a <code>name</code> and a <code>price</code>, saves them in <code>dishes</code>, and returns <strong>how many dishes</strong> there are now.",
    starter: "function addDish(name, price) {\n\n}\n\nconsole.log(addDish(\"Bulalo\", 150));\n", hint: "Two values need two question marks: VALUES (?, ?). The list is [name, price].",
    answer: "function addDish(name, price) {\n  db(\"INSERT INTO dishes (name, price) VALUES (?, ?)\", [name, price]);\n  return db(\"SELECT * FROM dishes\").length;\n}\n\nconsole.log(addDish(\"Bulalo\", 150));",
    check: `if (typeof addDish !== "function") return "Keep the function named addDish.";
      const count = () => db("SELECT id FROM dishes").length, before = count();
      let r; try { r = addDish("Lola's Pancit", 70); } catch (e) { if (/syntax/.test(e.message)) return "It broke with the name Lola's Pancit, because of the quote in it. Use ? and give the values in a list."; throw e; }
      if (count() !== before + 1) return "The dish was not saved. Use INSERT INTO dishes.";
      const last = db("SELECT name, price FROM dishes ORDER BY id DESC LIMIT 1")[0];
      if (last.name !== "Lola's Pancit" || last.price !== 70) return "I added Lola's Pancit for 70, but the table has " + last.name + " for " + last.price + ". Check the order.";
      if (r === undefined) return "It saves! Now return how many dishes there are.";
      return r === before + 1 || "It should return " + (before + 1) + ", but it gave " + JSON.stringify(r) + ".";`
  },
  {
    id: "mix-3", track: "mix", kind: "react", title: "A page from the database", needs: ["react"], steps: ["learn", "code", "quiz"], uses: ["react-5", "sql-4"], seed: DISHES, exampleSeed: STOPS,
    learn: ["This is how most websites work: the database keeps the data, and React shows it.", "Read the rows first. Then use <code>map</code>, the same way you did with a normal list. The id is a perfect <code>key</code>."],
    example: "function App() {\n  const stops = db(\"SELECT * FROM stops\");\n\n  return (\n    <ul>\n      {stops.map((stop) => (\n        <li key={stop.id}>{stop.name}</li>\n      ))}\n    </ul>\n  );\n}", result: "• Imus\n• Bacoor",
    task: "Show every <strong>available</strong> dish in a list, <strong>cheapest first</strong>. Each item should look like <code>Turon: 20 pesos</code>.",
    starter: "function App() {\n\n  return (\n    <ul>\n\n    </ul>\n  );\n}\n", hint: "Let SQL do the work: WHERE available = 1 ORDER BY price. Then each item is {dish.name}: {dish.price} pesos.",
    answer: "function App() {\n  const dishes = db(\"SELECT * FROM dishes WHERE available = 1 ORDER BY price\");\n\n  return (\n    <ul>\n      {dishes.map((dish) => (\n        <li key={dish.id}>{dish.name}: {dish.price} pesos</li>\n      ))}\n    </ul>\n  );\n}",
    check: async (t) => {
      const li = t.$$("li").map((x) => x.textContent.trim());
      if (!li.length) return "No items on the page yet. Read the dishes with db, then use map.";
      if (li.some((x) => /Kare-kare/.test(x))) return "Kare-kare is not available. Add WHERE available = 1.";
      if (li.length !== 4) return `There should be 4 items, but I see ${li.length}.`;
      if (!li.every((x) => /^.+: \d+ pesos$/.test(x))) return `Each item should look like Turon: 20 pesos. The first one is ${li[0]}`;
      return same(li, ["Turon: 20 pesos", "Lumpia: 40 pesos", "Adobo: 80 pesos", "Sinigang: 95 pesos"]) || "Check the order. The cheapest dish comes first.";
    }
  },
  {
    id: "mix-4", track: "mix", kind: "react", title: "Menu with a filter", needs: ["react"], mix: true, steps: MIX_STEPS, uses: ["js-5", "js-11", "react-7", "sql-1"], seed: DISHES,
    task: "Show all dish names in a list. Add <strong>one button</strong>. After a click, only the dishes that are <strong>available</strong> stay. Another click shows all of them again.",
    starter: "import { useState } from \"react\";\n\n", hint: "Keep true or false in state. Read the dishes into a let. Then use if to replace it with a filtered list.",
    answer: "import { useState } from \"react\";\n\nfunction App() {\n  const [onlyReady, setOnlyReady] = useState(false);\n\n  let dishes = db(\"SELECT * FROM dishes\");\n  if (onlyReady) {\n    dishes = dishes.filter((dish) => dish.available === 1);\n  }\n\n  return (\n    <div>\n      <button onClick={() => setOnlyReady(!onlyReady)}>Change list</button>\n      <ul>\n        {dishes.map((dish) => (\n          <li key={dish.id}>{dish.name}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}",
    check: async (t) => {
      const count = () => t.$$("li").length, has = () => t.$$("li").some((x) => /Kare-kare/.test(x.textContent));
      if (count() !== 5) return `It should start with all 5 dishes, but I see ${count()}.`;
      if (t.$$("button").length !== 1) return "Add exactly one button.";
      await t.click(t.$("button"));
      if (count() !== 4 || has()) return "After one click, only the 4 available dishes should stay.";
      await t.click(t.$("button"));
      return count() === 5 || "After another click, all 5 dishes should be back.";
    }
  },
  {
    id: "mix-5", track: "mix", kind: "react", title: "Clinic booking app", needs: ["react"], project: true, mix: true, steps: ["code", "explain"], uses: ["react-9", "react-10", "sql-5", "mix-2"],
    seed: "CREATE TABLE bookings (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO bookings (name) VALUES ('Lea');",
    task: "Build a small booking app. Show every name from <code>bookings</code> in a list. Add an input and a button. A click <strong>saves the name in the database</strong> and shows it in the list.",
    starter: "import { useState } from \"react\";\n\n", hint: "Use two states: the text, and the bookings. After INSERT, read the table again and give the rows to setBookings.",
    answer: "import { useState } from \"react\";\n\nfunction App() {\n  const [name, setName] = useState(\"\");\n  const [bookings, setBookings] = useState(db(\"SELECT * FROM bookings\"));\n\n  function book() {\n    db(\"INSERT INTO bookings (name) VALUES (?)\", [name]);\n    setBookings(db(\"SELECT * FROM bookings\"));\n    setName(\"\");\n  }\n\n  return (\n    <div>\n      <h1>Bookings</h1>\n      <input\n        value={name}\n        onChange={(event) => setName(event.target.value)}\n      />\n      <button onClick={book}>Book</button>\n      <ul>\n        {bookings.map((booking) => (\n          <li key={booking.id}>{booking.name}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}",
    check: async (t) => {
      const list = () => t.$$("li").map((x) => x.textContent.trim()), saved = () => t.q("SELECT name FROM bookings").map((x) => x.name);
      if (!same(list(), ["Lea"])) return "Start by showing the names from the bookings table. Lea is already there.";
      if (!t.$("input")) return "The list works! Now add an input.";
      if (!t.$("button")) return "Now add a button.";
      await t.type(t.$("input"), "Marco"); await t.click(t.$("button"));
      if (!saved().includes("Marco")) return list().includes("Marco") ? "Marco is on the page, but not in the database. Use INSERT INTO bookings." : "I typed Marco and clicked, but nothing was saved. Use INSERT INTO bookings.";
      if (!list().includes("Marco")) return "Marco is saved in the database, but not on the page. Read the table again and update the state.";
      await t.type(t.$("input"), "Nina O'Hara"); await t.click(t.$("button"));
      return same(list(), ["Lea", "Marco", "Nina O'Hara"]) && same(saved(), ["Lea", "Marco", "Nina O'Hara"]) || "The first booking works, but the second one doesn't. I tried the name Nina O'Hara.";
    }
  }
);

// ---------- Checkpoints inside the JavaScript and React routes ----------
addAfter("js-5", {
  id: "js-mix1", track: "js", title: "Checkpoint: seat checker", mix: true, steps: MIX_STEPS, uses: ["js-2", "js-3", "js-4", "js-5"],
  task: "A jeepney has 18 seats. Make <code>riders</code> start at <strong>16</strong>, then add <strong>3</strong> to it. If riders is more than 18, show <code>Full! 19 riders</code>. If not, show <code>Hop in!</code> The number must come from your variable.",
  starter: "", hint: "Four small steps: let riders, add 3, if and else, then a message with backticks.",
  answer: "let riders = 16;\nriders = riders + 3;\n\nif (riders > 18) {\n  console.log(`Full! ${riders} riders`);\n} else {\n  console.log(\"Hop in!\");\n}",
  check: `if (typeof riders === "undefined") return "Start with a variable named riders.";
    if (riders === 16) return "riders is still 16. Add 3 and save it.";
    if (riders !== 19) return "riders is " + riders + ", but it should be 19.";
    if (!/\\bif\\b/.test(source)) return "The number is right. Now use if to choose the message.";
    if (!logs.length) return "Show the message with console.log.";
    if (logs[logs.length - 1].trim() !== "Full! 19 riders") return "I expected Full! 19 riders, but I got " + logs[logs.length - 1] + ".";
    const few = rerun(source.replace(/=\\s*16\\b/, "= 5"));
    if (few[few.length - 1].trim() !== "Hop in!") return "I tried it with 5 riders at the start. It should show Hop in!, but it showed " + few[few.length - 1] + ".";
    return true;`
});
addAfter("js-9", {
  id: "js-mix2", track: "js", title: "Checkpoint: trip report", mix: true, steps: MIX_STEPS, uses: ["js-4", "js-6", "js-8", "js-9"],
  task: "Write a function <code>report</code>. It takes a trip like <code>{ route: \"Imus\", seats: 3, riders: [\"Ana\", \"Ben\"] }</code>. When every seat is taken, return <code>Imus is full</code>. If not, return how many seats are free, like <code>Imus has 1 free</code>.",
  starter: "", hint: "The number of riders is trip.riders.length. Compare it with trip.seats.",
  answer: "function report(trip) {\n  const free = trip.seats - trip.riders.length;\n  if (free <= 0) {\n    return `${trip.route} is full`;\n  }\n  return `${trip.route} has ${free} free`;\n}\n\nconsole.log(report({ route: \"Imus\", seats: 3, riders: [\"Ana\", \"Ben\"] }));",
  check: `if (typeof report !== "function") return "Start by making a function named report.";
    const a = report({ route: "Imus", seats: 3, riders: ["Ana", "Ben"] }), b = report({ route: "Dasma", seats: 1, riders: ["Carl"] }), c = report({ route: "Silang", seats: 5, riders: [] });
    if (a === undefined) return "report gives nothing back yet. Use return.";
    if (a !== "Imus has 1 free") return "For 3 seats and 2 riders, I got: " + a + ". It should be: Imus has 1 free";
    if (b !== "Dasma is full") return "For 1 seat and 1 rider, I got: " + b + ". It should be: Dasma is full";
    if (c !== "Silang has 5 free") return "For 5 seats and no riders, I got: " + c + ". It should be: Silang has 5 free";
    return true;`
});
addAfter("react-8", {
  id: "react-mix1", track: "react", title: "Checkpoint: hidden menu", mix: true, steps: MIX_STEPS, uses: ["react-4", "react-5", "react-7", "react-8"],
  task: "Make a <code>Dish</code> component that shows a name in an <code>&lt;li&gt;</code>. In <code>App</code>, keep a list of <strong>3 dishes</strong> and add a button. The dishes are hidden at first. A click shows them, and another click hides them.",
  starter: "import { useState } from \"react\";\n\n", hint: "Write Dish first. In App, use a true or false state with && around the whole <ul>.",
  answer: "import { useState } from \"react\";\n\nfunction Dish({ name }) {\n  return <li>{name}</li>;\n}\n\nfunction App() {\n  const [open, setOpen] = useState(false);\n  const dishes = [\"Adobo\", \"Sinigang\", \"Turon\"];\n\n  return (\n    <div>\n      <button onClick={() => setOpen(!open)}>Menu</button>\n      {open && (\n        <ul>\n          {dishes.map((dish) => (\n            <Dish key={dish} name={dish} />\n          ))}\n        </ul>\n      )}\n    </div>\n  );\n}",
  check: async (t) => {
    const items = () => t.$$("li").map((x) => x.textContent.trim());
    if (!t.$("button")) return "I can't find a button yet.";
    if (items().length) return "The dishes should be hidden at first.";
    await t.click(t.$("button"));
    if (items().length !== 3) return `After a click, I should see 3 dishes, but I see ${items().length}.`;
    if (items().some((x) => !x)) return "The dishes are empty. Give each Dish its name.";
    if (!/<Dish\b/.test(t.source)) return "It works! Now use your <Dish /> component inside map.";
    await t.click(t.$("button"));
    return !items().length || "Another click should hide the dishes again.";
  }
});

// The full route goes from easy to hard
const ORDER = ["js", "sql", "react", "mix", "solo"];
LESSONS.sort((a, b) => ORDER.indexOf(a.track) - ORDER.indexOf(b.track));
for (const l of LESSONS) if (l.mix) Object.assign(l, { learn: [], example: "", result: "" });
LESSONS.find((l) => l.id === "solo-1").needs = ["js", "react"];

Object.assign(GOALS, {
  "js-mix1": "Mix variables, sentences and choices", "js-mix2": "Mix functions, lists and objects", "react-mix1": "Mix props, lists and state",
  "sql-1": "Read data from a table", "sql-2": "Pick only the rows you need", "sql-3": "Search by text and by two rules", "sql-4": "Sort rows and get the top ones",
  "sql-mix1": "Answer a real question from an owner", "sql-5": "Save new data", "sql-6": "Change saved data safely", "sql-7": "Remove data safely", "sql-8": "Count rows and add up numbers",
  "sql-9": "Make totals for a report", "sql-10": "Design your own table", "sql-11": "Combine data from two tables", "sql-clinic": "Build a clinic schedule",
  "mix-1": "Use database rows in JavaScript", "mix-2": "Save data with a safe function", "mix-3": "Show database data on a page", "mix-4": "Filter data with a button", "mix-5": "Build a full booking app"
});

const JEEP_ROWS = "Imus   18 seats  15 pesos\nBacoor 20 seats  13 pesos\nDasma  16 seats  20 pesos";
Object.assign(TRACE, {
  "sql-1": [[2, "The computer looks at FROM first. It opens the table named jeeps, like opening one sheet.", JEEP_ROWS], [1, "Then SELECT picks the columns. We asked only for route and seats, so the fare stays hidden.", JEEP_ROWS, "Imus | 18\nBacoor | 20\nDasma | 16"]],
  "sql-2": [[2, "Open the jeeps table. It has three rows.", JEEP_ROWS], [3, "Check each row: is the fare more than 14? Imus, 15: yes. Bacoor, 13: no. Dasma, 20: yes.", "Imus   15 pesos\nDasma  20 pesos"], [1, "Show only the route of the rows that stayed.", "Imus   15 pesos\nDasma  20 pesos", "Imus\nDasma"]],
  "sql-3": [[2, "Open the jeeps table.", JEEP_ROWS], [3, "Two questions now. Is the route Imus? And is the fare less than 20? Only the first row says yes to both.", "Imus   18 seats  15 pesos"], [1, "Show the route and seats of that row.", "Imus   18 seats  15 pesos", "Imus | 18"]],
  "sql-4": [[2, "Open the jeeps table.", JEEP_ROWS], [3, "Sort by fare. DESC means big to small, so 20 comes first.", "Dasma  20\nImus   15\nBacoor 13"], [4, "Keep only the first row.", "Dasma  20"], [1, "Show the route and fare.", "Dasma  20", "Dasma | 20"]],
  "sql-5": [[1, "We want a new row in jeeps. These are the columns we will fill.", JEEP_ROWS], [2, "The values go in, in the same order: route, seats, fare. The database gives the new row its own id.", JEEP_ROWS + "\nSilang 18 seats  25 pesos"], [4, "Read the table again. The new jeep is there!", JEEP_ROWS + "\nSilang 18 seats  25 pesos", "Imus\nBacoor\nDasma\nSilang"]],
  "sql-6": [[1, "We want to change something in jeeps.", JEEP_ROWS], [3, "First, find the right row: only the one where route is Imus.", "Imus   15 pesos"], [2, "Give that row a new fare. The other rows are safe.", "Imus   17 pesos"], [5, "Check the table. Only Imus changed.", "Imus   17 pesos\nBacoor 13 pesos\nDasma  20 pesos", "Imus | 17\nBacoor | 13\nDasma | 20"]],
  "sql-7": [[2, "Before removing, find the row: the one where route is Bacoor.", "Bacoor 20 seats  13 pesos"], [1, "That row goes away. Without WHERE, the whole table would be empty!", "Imus   18 seats  15 pesos\nDasma  16 seats  20 pesos"], [4, "Check what is left.", "Imus   18 seats  15 pesos\nDasma  16 seats  20 pesos", "Imus\nDasma"]],
  "sql-8": [[2, "Open the jeeps table.", JEEP_ROWS], [1, "COUNT(*) counts the rows: 3. SUM(seats) adds 18 + 20 + 16, which is 54.", "count: 3\nsum of seats: 54", "3 | 54"]],
  "sql-9": [[2, "The rides table has three rows. Imus is there two times.", "Bacoor  9\nImus   12\nImus   15"], [3, "Put the same routes in one pile.", "Bacoor pile: 9\nImus pile: 12, 15"], [1, "Add up each pile. Now there is one row for each route.", "Bacoor pile: 9\nImus pile: 27", "Bacoor | 9\nImus | 27"]],
  "sql-10": [[1, "Make a new table named stops. It has no rows yet.", "stops: no columns yet"], [2, "The first column is id. Every row gets its own number, automatically.", "stops: id"], [3, "The second column keeps words. That is TEXT.", "stops: id, name"], [6, "Try it: add one stop.", "id 1, name Imus"], [7, "* means all columns. The id was made for us.", "id 1, name Imus", "1 | Imus"]],
  "sql-11": [[2, "Start with trips. It knows only the number of the driver.", "driver 1, Imus\ndriver 2, Bacoor"], [3, "Find the driver with the same id, and put the two rows side by side.", "driver 1 = Jose, Imus\ndriver 2 = Rosa, Bacoor"], [1, "Now we can show columns from both tables.", "driver 1 = Jose, Imus\ndriver 2 = Rosa, Bacoor", "Jose | Imus\nRosa | Bacoor"]],
  "mix-1": [[1, "JavaScript sends the SQL to the database. Two rows come back, as a list of objects.", "jeeps: [{ route: \"Imus\" }, { route: \"Dasma\" }]"], [3, "Now it is a normal list, so map works. It takes the route from each one.", "names: [\"Imus\", \"Dasma\"]"], [4, "Show the names.", "names: [\"Imus\", \"Dasma\"]", "[\"Imus\",\"Dasma\"]"]],
  "mix-2": [[6, "We use the function with the name Dasma.", "name: \"Dasma\""], [2, "Dasma goes safely into the ? spot. The database saves a new row.", "stops: Imus, Bacoor, Dasma"], [3, "Read all the stops and count them with length. return hands back 3.", "stops: Imus, Bacoor, Dasma"], [6, "Show the answer.", "stops: Imus, Bacoor, Dasma", "3"]],
  "mix-3": [[2, "The component asks the database for all stops.", "stops: [{ id: 1, name: \"Imus\" },\n        { id: 2, name: \"Bacoor\" }]"], [6, "map goes through the rows, one by one.", "stop: { id: 1, name: \"Imus\" }"], [7, "Each row becomes one <li>. We use its id as the key.", "stop: { id: 2, name: \"Bacoor\" }", "• Imus\n• Bacoor"]]
});

Object.assign(WARMUP, {
  "sql-1": { code: "___ name\nFROM drivers;", tiles: ["SELECT", "SHOW", "console.log"], why: "SELECT picks the columns to show." },
  "sql-2": { code: "SELECT name\nFROM drivers\n___ age > 30;", tiles: ["WHERE", "if", "FROM"], why: "WHERE asks a question about every row." },
  "sql-3": { code: "SELECT age\nFROM drivers\nWHERE name = ___;", tiles: ["'Rosa'", "Rosa", "`Rosa`"], why: "Text in SQL goes inside single quotes." },
  "sql-4": { code: "SELECT name\nFROM drivers\n___ age DESC;", tiles: ["ORDER BY", "WHERE", "LIMIT"], why: "ORDER BY sorts the rows." },
  "sql-5": { code: "INSERT INTO drivers (name, age)\n___ ('Rosa', 41);", tiles: ["VALUES", "SET", "WHERE"], why: "VALUES gives the new data, in the same order as the columns." },
  "sql-6": { code: "UPDATE drivers\n___ age = 42\nWHERE name = 'Rosa';", tiles: ["SET", "VALUES", "SELECT"], why: "SET gives the new value." },
  "sql-7": { code: "DELETE FROM drivers\n___ name = 'Jose';", tiles: ["WHERE", "SET", "AND"], why: "WHERE makes sure only Jose's row is removed." },
  "sql-8": { code: "SELECT ___(fare)\nFROM jeeps;\n-- Adds up all the fares", tiles: ["SUM", "COUNT", "LIMIT"], why: "SUM adds up the numbers. COUNT only counts rows." },
  "sql-9": { code: "SELECT city, COUNT(*)\nFROM drivers\n___ city;", tiles: ["GROUP BY", "ORDER BY", "WHERE"], why: "GROUP BY makes one pile for each city." },
  "sql-10": { code: "CREATE TABLE drivers (\n  id INTEGER PRIMARY KEY,\n  name ___\n);", tiles: ["TEXT", "INTEGER", "WHERE"], why: "A name is words, so the type is TEXT." },
  "sql-11": { code: "SELECT drivers.name, trips.route\nFROM trips\nJOIN drivers ___ trips.driver_id = drivers.id;", tiles: ["ON", "WHERE", "AND"], why: "ON says which columns must match." }
});

Object.assign(QUIZ, {
  "sql-1": [
    { q: "What does <code>FROM</code> tell the database?", a: ["Which table to open", "Which row to delete", "Who is asking"], why: "FROM is followed by the name of the table." },
    { q: "Which one shows only the names?", a: ["<code>SELECT name FROM pets;</code>", "<code>SELECT pets FROM name;</code>", "<code>FROM pets name;</code>"], why: "First the column, then the table." }],
  "sql-2": [
    { q: "What does <code>WHERE</code> do?", a: ["Keeps only the rows that match", "Sorts the rows", "Makes a new table"], why: "Rows that don't match are left out of the result." },
    { q: "How do you check if age is 5 in SQL?", a: ["<code>WHERE age = 5</code>", "<code>WHERE age === 5</code>", "<code>if (age = 5)</code>"], why: "SQL uses one = to compare. JavaScript uses ===." }],
  "sql-3": [
    { q: "Which one is correct?", a: ["<code>WHERE city = 'Imus'</code>", "<code>WHERE city = Imus</code>", "<code>WHERE 'city' = Imus</code>"], why: "The text needs single quotes. The column name does not." },
    { q: "<code>WHERE age &gt; 10 AND age &lt; 20</code> Which age stays?", a: ["15", "10", "25"], why: "It must be more than 10 and also less than 20." }],
  "sql-4": [
    { q: "You want the highest price first. What do you write?", a: ["<code>ORDER BY price DESC</code>", "<code>ORDER BY price</code>", "<code>LIMIT price</code>"], why: "DESC goes from big to small." },
    { q: "What does <code>LIMIT 5</code> do?", a: ["Shows at most 5 rows", "Shows rows with a price of 5", "Deletes 5 rows"], why: "It stops after 5 rows." }],
  "sql-5": [
    { q: "Which command adds a new row?", a: ["<code>INSERT INTO</code>", "<code>UPDATE</code>", "<code>SELECT</code>"], why: "INSERT adds, UPDATE changes, SELECT reads." },
    { q: "Why don't we write the id?", a: ["The database makes it for us", "It is a secret", "It is always 0"], why: "The primary key counts up by itself here." }],
  "sql-6": [
    { q: "You run <code>UPDATE pets SET age = 3;</code> with no WHERE. What happens?", a: ["Every pet is now 3", "Only the first pet changes", "Nothing changes"], why: "Without WHERE, all rows change. Be careful!" },
    { q: "Which part gives the new value?", a: ["<code>SET</code>", "<code>FROM</code>", "<code>ORDER BY</code>"], why: "SET age = 3 means: the new age is 3." }],
  "sql-7": [
    { q: "What is a safe habit before <code>DELETE</code>?", a: ["Run a SELECT with the same WHERE", "Remove the WHERE", "Sort the table"], why: "You see exactly which rows will be removed." },
    { q: "What does <code>DELETE FROM pets;</code> do?", a: ["Removes every row", "Removes one row", "Shows the pets"], why: "No WHERE means all rows." }],
  "sql-8": [
    { q: "Which one tells you how many rows there are?", a: ["<code>COUNT(*)</code>", "<code>SUM(id)</code>", "<code>LIMIT</code>"], why: "COUNT counts. SUM adds up the numbers." },
    { q: "The prices are 10, 20 and 30. What is <code>SUM(price)</code>?", a: ["60", "3", "30"], why: "10 + 20 + 30 is 60." }],
  "sql-9": [
    { q: "You want the number of bookings for <strong>each</strong> doctor. What do you need?", a: ["<code>GROUP BY doctor</code>", "<code>ORDER BY doctor</code>", "<code>LIMIT doctor</code>"], why: "“For each” usually means GROUP BY." },
    { q: "Five rows have only two different cities. How many rows does <code>GROUP BY city</code> give?", a: ["2", "5", "1"], why: "One row for each different city." }],
  "sql-10": [
    { q: "What is a primary key?", a: ["A number or value that is different for every row", "The first word in the table", "A password"], why: "It lets you find exactly one row." },
    { q: "Which type is right for an age?", a: ["<code>INTEGER</code>", "<code>TEXT</code>", "<code>SELECT</code>"], why: "An age is a whole number." }],
  "sql-11": [
    { q: "When do you need <code>JOIN</code>?", a: ["When the data is in two tables", "When you want to sort", "When a table is empty"], why: "JOIN puts matching rows from two tables together." },
    { q: "Orders have <code>customer_id</code>. What does it match in customers?", a: ["<code>customers.id</code>", "<code>customers.name</code>", "<code>orders.id</code>"], why: "customer_id points to the id of the customer." }]
});

Object.assign(EXPLAIN, {
  "sql-clinic": ["Why do we need JOIN for this schedule?", "The names are in patients, but the services and days are in bookings. JOIN matches patient_id with the patient's id, so both can be in one row."],
  "mix-5": ["What happens from the click until the new name is on the page?", "The click runs book. It saves the name in the database with INSERT, reads the table again, and puts the rows in state. The state changed, so React draws the list again."]
});

BADGES.push(
  { id: "sql", name: "Database License", how: "Finish all database levels", icon: "db", got: (s) => s.sql },
  { id: "mix", name: "Full Stack Driver", how: "Finish all Mix them levels", icon: "mix", got: (s) => s.mixed }
);
RANKS[2].xp = 1300; RANKS[3].xp = 3500;

