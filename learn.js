// The parts that make each lesson easier: watching code run, warm-up puzzles,
// the solo levels, and "explain it yourself" questions.

// ---------- Watch it run ----------
// Each step: [line number in the example, what happens, what the code remembers, what it shows]
const TRACE = {
  "js-1": [[1, "console.log is like the driver calling out the next stop. It says whatever you put inside the brackets.", "", "Good morning!"]],
  "js-2": [
    [1, "Think of a variable as a box with a label. This line makes a box labeled city and puts Cavite inside.", "city: \"Cavite\""],
    [2, "Now we use the label. The code opens the city box and shows what is inside.", "city: \"Cavite\"", "Cavite"]],
  "js-3": [
    [1, "A box labeled score, with 0 inside. We used let, so we can change it later.", "score: 0"],
    [2, "Read the right side first: take score, which is 0, and add 1. Then put the answer back in the same box.", "score: 1"],
    [3, "Show what is in the box now.", "score: 1", "1"]],
  "js-4": [
    [1, "A box labeled name, with Ana inside.", "name: \"Ana\""],
    [2, "The ${name} part is like a blank in a form. The code fills it with the value from the box.", "name: \"Ana\"", "Hi Ana!"]],
  "js-5": [
    [1, "The battery box has 15 inside.", "battery: 15"],
    [3, "A fork in the road! The question is: is 15 equal to 20 or more? The answer is no, so we skip this side.", "battery: 15"],
    [5, "The answer was no, so we take the else side.", "battery: 15"],
    [6, "Only this message is shown. The other one never runs.", "battery: 15", "Please charge"]],
  "js-6": [
    [1, "A function is like a recipe. Here we only write the recipe. Nothing is cooked yet.", "greet: a function"],
    [5, "Now we use it: greet(\"Ana\"). Ana goes into the box called name.", "greet: a function\nname: \"Ana\""],
    [2, "The recipe runs. return hands the finished sentence back.", "greet: a function\nname: \"Ana\""],
    [5, "console.log shows the sentence that came back.", "greet: a function", "Hello, Ana!"]],
  "js-7": [
    [1, "The same idea as a recipe, but shorter. Take a and b, and give back a + b.", "add: a function"],
    [3, "We give it 2 and 3. So a is 2 and b is 3.", "a: 2\nb: 3"],
    [3, "2 + 3 comes back, and we show it.", "add: a function", "5"]],
  "js-fare": [
    [8, "We start here. Someone is 65 years old, so age is 65.", "age: 65"],
    [2, "Is 65 equal to 60 or more? Yes, so we go inside.", "age: 65"],
    [3, "return 80 hands back the answer and stops. The lines after it don't run.", "age: 65", "80"],
    [9, "Next person: age is 30.", "age: 30", "80"],
    [2, "Is 30 equal to 60 or more? No, so we skip the inside part.", "age: 30", "80"],
    [5, "We reach the second return: 100 + 20.", "age: 30", "80\n120"]],
  "js-8": [
    [1, "A list is like the seats in a jeepney. Seat 0 has mango, and seat 1 has banana.", "0: \"mango\"\n1: \"banana\""],
    [2, "push seats a new passenger at the end.", "0: \"mango\"\n1: \"banana\"\n2: \"guava\""],
    [4, "fruits[0] asks: who is in seat 0?", "0: \"mango\"\n1: \"banana\"\n2: \"guava\"", "mango"],
    [5, "length counts everyone.", "0: \"mango\"\n1: \"banana\"\n2: \"guava\"", "mango\n3"]],
  "js-9": [
    [1, "An object is like an ID card. This one is about a dog.", "dog: { }"],
    [2, "On the card, name is Bantay.", "dog.name: \"Bantay\""],
    [3, "And age is 3.", "dog.name: \"Bantay\"\ndog.age: 3"],
    [6, "The dot means “look on this card”. We read only the name.", "dog.name: \"Bantay\"\ndog.age: 3", "Bantay"]],
  "js-10": [
    [1, "A list with three prices.", "prices: [10, 20, 30]"],
    [2, "map takes the first price, 10. It becomes 20.", "price: 10\nnew list: [20]"],
    [2, "Next is 20. It becomes 40.", "price: 20\nnew list: [20, 40]"],
    [2, "Last is 30. It becomes 60. The old list did not change.", "price: 30\nnew list: [20, 40, 60]"],
    [4, "Show the new list.", "prices: [10, 20, 30]\ndoubled: [20, 40, 60]", "[20,40,60]"]],
  "js-11": [
    [1, "Four people want to ride.", "ages: [12, 25, 17, 40]"],
    [2, "filter is like a guard at the door. 12: is it 18 or more? No, so it stays out.", "age: 12\nkept: [ ]"],
    [2, "25? Yes, come in.", "age: 25\nkept: [25]"],
    [2, "17? No. 40? Yes.", "age: 40\nkept: [25, 40]"],
    [4, "Show who got in.", "adults: [25, 40]", "[25,40]"]],
  "js-12": [
    [1, "A list of ID cards, one for each pet.", "pets: Bantay (dog), Muning (cat)"],
    [6, "First the guard: keep only the cards where type is dog.", "dogs: Bantay (dog)"],
    [7, "Then map: from each card, take only the name.", "dogs: Bantay (dog)\ndogNames: [\"Bantay\"]"],
    [9, "Show the names.", "dogNames: [\"Bantay\"]", "[\"Bantay\"]"]],
  "react-1": [
    [1, "A component is a function, just like the ones you know. Its name starts with a capital letter.", "App: a component"],
    [2, "It returns something that looks like HTML. React puts it on the page.", "App: a component", "A big heading: Good morning!"]],
  "react-2": [
    [2, "The round bracket lets us write the answer on many lines.", ""],
    [3, "The <div> is one bag that holds everything. A component can hand back only one bag.", "", "(an empty bag)"],
    [4, "First thing in the bag: a big heading.", "", "Lola's Kitchen"],
    [5, "Second thing: a paragraph.", "", "Lola's Kitchen\nOpen every day"],
    [6, "Close the bag. Every opening tag needs a closing tag.", "", "Lola's Kitchen\nOpen every day"]],
  "react-3": [
    [2, "Normal JavaScript works inside a component. This makes a box labeled city.", "city: \"Cavite\""],
    [4, "The curly brackets are a window. Look through it, and you see the value in the box.", "city: \"Cavite\"", "I live in Cavite"]],
  "react-4": [
    [1, "Pet is like a stamp with a blank for the name.", "Pet: a component"],
    [8, "Use the stamp once, with the name Bantay.", "name: \"Bantay\"", "My pet is Bantay"],
    [9, "Use the same stamp again, with a different name.", "name: \"Muning\"", "My pet is Bantay\nMy pet is Muning"]],
  "react-5": [
    [2, "A list with two names.", "pets: [\"Bantay\", \"Muning\"]"],
    [6, "map goes through the list, one by one. First pet: Bantay.", "pet: \"Bantay\""],
    [7, "Bantay becomes one <li>. Its key is like a plate number, so React can tell the items apart.", "pet: \"Bantay\"", "• Bantay"],
    [7, "Then Muning gets an <li> too.", "pet: \"Muning\"", "• Bantay\n• Muning"]],
  "react-card": [
    [1, "A small stamp that makes one list item.", "Pet: a component"],
    [6, "The list of names.", "pets: [\"Bantay\", \"Muning\"]"],
    [10, "map goes through the names, one by one.", "pet: \"Bantay\""],
    [11, "Each name is given to the Pet stamp. This time map returns your own component.", "pet: \"Muning\"", "• Bantay\n• Muning"]],
  "react-6": [
    [3, "This button is waiting. The part after => will not run yet.", "", "[Call the dog]"],
    [3, "Someone clicks! Now the function runs.", "", "[Call the dog]\nWoof!"],
    [3, "Another click, and it runs again.", "", "[Call the dog]\nWoof!\nWoof!"]],
  "react-7": [
    [1, "First, we borrow the useState tool from React.", ""],
    [4, "A special box that React watches. likes starts at 0. setLikes is the only way to change it.", "likes: 0"],
    [8, "The page shows the number in the box.", "likes: 0", "[Likes: 0]"],
    [7, "Someone clicks. setLikes puts 0 + 1 in the box.", "likes: 1", "[Likes: 0]"],
    [8, "React sees the change and draws the page again, by itself.", "likes: 1", "[Likes: 1]"]],
  "react-8": [
    [4, "isOpen is like a light switch. It starts off: false.", "isOpen: false"],
    [9, "Is isOpen true? No, so the dishes stay hidden.", "isOpen: false", "[Menu]"],
    [8, "Someone clicks. !isOpen flips the switch: false becomes true.", "isOpen: true", "[Menu]"],
    [9, "React draws the page again. isOpen is true now, so the dishes appear.", "isOpen: true", "[Menu]\nAdobo, Sinigang, Kare-kare"]],
  "react-9": [
    [4, "A box for what the person types. It starts empty.", "city: \"\"", "[ ]\nYou live in"],
    [10, "The person types I. onChange runs, and event.target.value is \"I\".", "city: \"I\"", "[I]\nYou live in I"],
    [10, "They keep typing. It runs again for every letter.", "city: \"Imus\"", "[Imus]\nYou live in Imus"],
    [12, "The sentence always shows what is in the box.", "city: \"Imus\"", "[Imus]\nYou live in Imus"]],
  "react-10": [
    [1, "A list with one name.", "pets: [\"Bantay\"]"],
    [2, "The three dots pour everything from the old list into a new one. Then Muning is added.", "pets: [\"Bantay\"]\nmorePets: [\"Bantay\", \"Muning\"]"],
    [4, "The old list stays the same. React sees a new list, so it draws the page again.", "pets: [\"Bantay\"]\nmorePets: [\"Bantay\", \"Muning\"]", "A new list with both pets"]]
};

// ---------- Warm-up puzzles. The first word is the correct one; the game mixes them. ----------
const WARMUP = {
  "js-1": { code: "___(\"Next stop: Dasma!\");", tiles: ["console.log", "\"console\"", "message"], why: "console.log is what shows a message." },
  "js-2": { code: "const snack = \"turon\";\nconsole.log(___);", tiles: ["snack", "\"snack\"", "const"], why: "Use the name without quotes to get the value." },
  "js-3": { code: "let lives = 3;\nlives = lives ___ 1;\n// lives is now 2", tiles: ["-", "+", "="], why: "3 minus 1 is 2, and it is saved back in lives." },
  "js-4": { code: "const seat = 4;\nconsole.log(`Seat ___`);\n// Shows: Seat 4", tiles: ["${seat}", "seat", "{seat}"], why: "The dollar sign and the curly brackets go together." },
  "js-5": { code: "const money = 50;\n\nif (money ___ 13) {\n  console.log(\"You can ride\");\n}", tiles: [">=", "<", "="], why: "50 is more than 13, so >= gives yes." },
  "js-6": { code: "function addOne(n) {\n  ___ n + 1;\n}", tiles: ["return", "const", "if"], why: "return hands the answer back." },
  "js-7": { code: "const addTen = (n) ___ n + 10;", tiles: ["=>", "=", ">="], why: "The arrow points from what goes in to what comes out." },
  "js-8": { code: "const stops = [\"Imus\", \"Bacoor\"];\nconsole.log(stops[___]);\n// Shows: Imus", tiles: ["0", "1", "2"], why: "The first seat is number 0." },
  "js-9": { code: "const jeep = { color: \"red\", seats: 18 };\nconsole.log(jeep___seats);", tiles: [".", ",", ":"], why: "The dot means: look on this card." },
  "js-10": { code: "const fares = [13, 15];\nconst more = fares.___((fare) => fare + 1);\n// more is [14, 16]", tiles: ["map", "push", "length"], why: "map changes every item and gives a new list." },
  "js-11": { code: "const fares = [13, 40, 15];\nconst cheap = fares.filter((fare) => fare ___ 20);\n// cheap is [13, 15]", tiles: ["<", ">", "+"], why: "Keep the fares that are less than 20." },
  "react-1": { code: "function App() {\n  ___ <h1>Tara na!</h1>;\n}", tiles: ["return", "show", "print"], why: "A component returns what to show." },
  "react-2": { code: "<div>\n  <h1>My jeep</h1>\n  <p>It is red</p>\n___", tiles: ["</div>", "<div>", "</p>"], why: "The last tag closes the <div>, the bag that holds everything." },
  "react-3": { code: "const stop = \"Imus\";\n\nreturn <p>Next: ___</p>;", tiles: ["{stop}", "stop", "\"stop\""], why: "The curly brackets show the value in the box." },
  "react-4": { code: "function Stop({ name }) {\n  return <p>{name}</p>;\n}\n\n// Use it:\n<Stop ___=\"Bacoor\" />", tiles: ["name", "Stop", "return"], why: "The prop has the same name as in the function." },
  "react-5": { code: "{stops.map((stop) => (\n  <li ___={stop}>{stop}</li>\n))}", tiles: ["key", "name", "map"], why: "Every item in a list needs a key." },
  "react-6": { code: "<button ___={() => console.log(\"Beep!\")}>\n  Horn\n</button>", tiles: ["onClick", "click", "onclick"], why: "It is written onClick, with a capital C." },
  "react-7": { code: "const [riders, setRiders] = useState(0);\n\n<button onClick={() => ___(riders + 1)}>", tiles: ["setRiders", "riders", "useState"], why: "Always change state with its set function." },
  "react-8": { code: "const [full, setFull] = useState(true);\n\n{full ___ <p>No more seats</p>}", tiles: ["&&", "=>", "+"], why: "&& shows the next part only when full is true." },
  "react-9": { code: "<input\n  value={name}\n  onChange={(event) => setName(event.target.___)}\n/>", tiles: ["value", "text", "name"], why: "value is the text inside the input." }
};

// ---------- Solo levels: an almost empty editor, no example, only what you know ----------
const PLAN = "// My plan, in my own words:\n// 1. \n// 2. \n\n";

LESSONS.push(
  {
    id: "solo-1", track: "solo", kind: "js", solo: true, title: "Ticket booth", learn: [], example: "", result: "",
    task: "Write a function named <code>ticket</code> that takes an <code>age</code>. Children younger than 7 ride for <strong>0</strong> pesos. Everyone else pays <strong>15</strong>.",
    starter: PLAN,
    hint: "You need a function, an if, and two returns. Look back at Fare calculator if you forgot the shape.",
    answer: "function ticket(age) {\n  if (age < 7) {\n    return 0;\n  }\n  return 15;\n}\n\nconsole.log(ticket(5));\nconsole.log(ticket(30));",
    check: `if (typeof ticket !== "function") return "Start by making a function named ticket.";
      if (ticket(5) === undefined && ticket(30) === undefined) return "ticket gives nothing back yet. Use return.";
      if (ticket(5) !== 0) return "ticket(5) gave " + ticket(5) + ". A 5-year-old should ride for 0.";
      if (ticket(30) !== 15) return "ticket(30) gave " + ticket(30) + ". It should be 15.";
      if (ticket(7) !== 15) return "A 7-year-old is not younger than 7, so ticket(7) should be 15.";
      return true;`
  },
  {
    id: "solo-2", track: "solo", kind: "js", solo: true, title: "Count the stock", learn: [], example: "", result: "",
    task: "Write a function named <code>countStock</code>. It takes a list of products and returns <strong>how many</strong> are in stock. Each product looks like <code>{ name: \"Rice\", inStock: true }</code>.",
    starter: PLAN,
    hint: "Two steps: keep the products in stock, then count what is left. Which one keeps, and which one counts?",
    answer: "function countStock(products) {\n  const available = products.filter((product) => product.inStock);\n  return available.length;\n}\n\nconsole.log(countStock([\n  { name: \"Rice\", inStock: true },\n  { name: \"Milk\", inStock: false }\n]));",
    check: `if (typeof countStock !== "function") return "Start by making a function named countStock.";
      const made = (...x) => x.map((inStock, i) => ({ name: "Item " + i, inStock }));
      const a = countStock(made(true, false, true));
      if (a === undefined) return "countStock gives nothing back yet. Use return.";
      if (Array.isArray(a)) return "It gives back a list. Return how many are in it.";
      if (a !== 2) return "With 2 of 3 products in stock, it gave " + a + ". It should be 2.";
      if (countStock(made(false)) !== 0) return "When nothing is in stock, it should be 0.";
      return true;`
  },
  {
    id: "solo-3", track: "solo", kind: "js", solo: true, title: "Honor list", learn: [], example: "", result: "",
    task: "Write a function named <code>honor</code>. It takes a list of students like <code>{ name: \"Ana\", grade: 95 }</code>. It returns the <strong>names</strong> of students with a grade of <strong>90 or more</strong>.",
    starter: PLAN,
    hint: "This is the same idea as the store project: first keep some, then take only the name from each.",
    answer: "function honor(students) {\n  const top = students.filter((student) => student.grade >= 90);\n  return top.map((student) => student.name);\n}\n\nconsole.log(honor([\n  { name: \"Ana\", grade: 95 },\n  { name: \"Ben\", grade: 82 }\n]));",
    check: `if (typeof honor !== "function") return "Start by making a function named honor.";
      const r = honor([{ name: "Ana", grade: 95 }, { name: "Ben", grade: 82 }, { name: "Carl", grade: 90 }]);
      if (r === undefined) return "honor gives nothing back yet. Use return.";
      if (!Array.isArray(r)) return "honor should give back a list of names.";
      if (r.some((x) => typeof x === "object")) return "You returned whole students. Take only the name from each one.";
      if (JSON.stringify(r) !== '["Ana","Carl"]') return "I tried Ana 95, Ben 82 and Carl 90. It gave " + JSON.stringify(r) + ", but it should be [\\"Ana\\",\\"Carl\\"].";
      return true;`
  },
  {
    id: "solo-4", track: "solo", kind: "react", solo: true, title: "Light switch", learn: [], example: "", result: "",
    task: "Make an <code>App</code> with a button and the word <strong>Off</strong>. A click changes the word to <strong>On</strong>. Another click changes it back.",
    starter: `${PLAN}import { useState } from "react";\n\n`,
    hint: "Keep true or false in state. You can use && two times: once with on, and once with !on.",
    answer: "import { useState } from \"react\";\n\nfunction App() {\n  const [on, setOn] = useState(false);\n\n  return (\n    <div>\n      <button onClick={() => setOn(!on)}>Press</button>\n      {on && <p>On</p>}\n      {!on && <p>Off</p>}\n    </div>\n  );\n}",
    check: async (t) => {
      const has = (w) => new RegExp("\\b" + w + "\\b", "i").test(t.host.innerText || t.host.textContent);
      if (!t.$("button")) return "I can't find a button yet.";
      if (!has("off") || has("on")) return "It should start with only the word Off. Use another word on the button, such as Press.";
      await t.click(t.$("button"));
      if (!has("on") || has("off")) return "After one click, it should show only On.";
      await t.click(t.$("button"));
      if (!has("off") || has("on")) return "After a second click, it should show only Off again.";
      return true;
    }
  },
  {
    id: "solo-5", track: "solo", kind: "react", solo: true, title: "Passenger counter", learn: [], example: "", result: "",
    task: "Make an <code>App</code> that shows <strong>Passengers: 0</strong> in a <code>&lt;p&gt;</code>. Add two buttons in this order: the first adds one passenger, and the second takes one away.",
    starter: `${PLAN}import { useState } from "react";\n\n`,
    hint: "It is the counter level with one more button. If adding is count + 1, what is taking away?",
    answer: "import { useState } from \"react\";\n\nfunction App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Passengers: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Get on</button>\n      <button onClick={() => setCount(count - 1)}>Get off</button>\n    </div>\n  );\n}",
    check: async (t) => {
      const read = () => { const p = t.$("p"); return p ? p.textContent.trim() : ""; };
      if (read() !== "Passengers: 0") return "The page should start with Passengers: 0 inside a <p>.";
      if (t.$$("button").length !== 2) return "Make exactly two buttons.";
      await t.click(t.$$("button")[0]); await t.click(t.$$("button")[0]);
      if (read() !== "Passengers: 2") return "I clicked the first button two times. It says " + read() + ", but it should say Passengers: 2.";
      await t.click(t.$$("button")[1]);
      if (read() !== "Passengers: 1") return "Then I clicked the second button. It says " + read() + ", but it should say Passengers: 1.";
      return true;
    }
  },
  {
    id: "solo-6", track: "solo", kind: "react", solo: true, title: "Wish list, from zero", learn: [], example: "", result: "",
    task: "The final stop! Make an <code>App</code> with an input, a button and a list. Typing a wish and clicking the button adds it to the list.",
    starter: PLAN,
    hint: "You need two states: the text being typed, and the list of wishes. Write the import line first, then the states, then what to show.",
    answer: "import { useState } from \"react\";\n\nfunction App() {\n  const [text, setText] = useState(\"\");\n  const [wishes, setWishes] = useState([]);\n\n  function addWish() {\n    setWishes([...wishes, text]);\n    setText(\"\");\n  }\n\n  return (\n    <div>\n      <h1>My wish list</h1>\n      <input\n        value={text}\n        onChange={(event) => setText(event.target.value)}\n      />\n      <button onClick={addWish}>Add</button>\n      <ul>\n        {wishes.map((wish, index) => (\n          <li key={index}>{wish}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}",
    check: async (t) => {
      const list = () => t.$$("li").map((li) => li.textContent.trim());
      if (!t.$("input")) return "I can't find an input yet.";
      if (!t.$("button")) return "The input is there. Now add a button.";
      await t.type(t.$("input"), "Laptop"); await t.click(t.$("button"));
      if (!list().includes("Laptop")) return "I typed Laptop and clicked the button, but it is not in an <li>.";
      await t.type(t.$("input"), "Bike"); await t.click(t.$("button"));
      if (!list().includes("Bike") || !list().includes("Laptop")) return "The first wish works. After the second one, both should be in the list.";
      return true;
    }
  }
);

Object.assign(GOALS, {
  "solo-1": "Write a full function by yourself", "solo-2": "Solve a problem in two steps",
  "solo-3": "Use filter and map without an example", "solo-4": "Build a component from an empty page",
  "solo-5": "Control one state with two buttons", "solo-6": "Build a small app from zero"
});

// ---------- Explain it yourself ----------
const EXPLAIN = {
  "js-fare": ["How does your code know if a ride costs more than 13?", "The if checks km. When km is 4 or less, it returns 13 and stops. If not, the code continues and adds 2 pesos for each km after the first 4."],
  "js-12": ["Why do we need both filter and map here?", "filter decides which products to keep. map takes only the name from each one. filter alone would give whole products, not names."],
  "react-card": ["What does map do in your profile card?", "It goes through the skills one by one. Each skill becomes one Skill component, and the key helps React tell them apart."],
  "react-10": ["What happens after someone clicks Add?", "addItem runs. It gives setItems a new list with all the old items plus the text. The state changed, so React draws the list again."],
  "solo-1": ["Why is there no need for else in this function?", "When age is less than 7, return stops the function. The next return is reached only when the first one did not run."],
  "solo-2": ["What are the two steps in your function?", "First, keep only the products in stock. Second, count how many are left and return that number."],
  "solo-3": ["What goes in to your function, and what comes out?", "A list of students goes in. A list of names comes out, but only for grades of 90 or more."],
  "solo-4": ["Why does the word change when you click?", "The click flips the state between true and false. React draws the page again, and the word depends on that state."],
  "solo-5": ["Why do we use setCount and not count = count + 1?", "React can't notice a normal change. setCount saves the new number and tells React to draw the page again."],
  "solo-6": ["Pretend you are teaching a friend. How does your wish list work?", "One state keeps what is being typed. Another keeps the list. Typing updates the first. Clicking adds that text to a new list, and map shows every wish on the page."]
};

BADGES.push(
  { id: "words", name: "Good Teacher", how: "Explain 3 projects in your own words", icon: "speech", got: (s) => s.words >= 3 },
  { id: "road", name: "Solo Driver", how: "Finish every solo level", icon: "road", got: (s) => s.road }
);
