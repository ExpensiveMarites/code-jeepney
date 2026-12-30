// Goals, quizzes and extra projects. Lessons are in lessons.js.

// ---------- Two more projects, placed between the lessons ----------
const addAfter = (id, level) => LESSONS.splice(LESSONS.findIndex((l) => l.id === id) + 1, 0, level);

addAfter("js-7", {
  id: "js-fare", track: "js", project: true, title: "Fare calculator",
  learn: [
    "Time to build something. You will make a fare calculator for your jeepney.",
    "The rule: the first 4 km cost <strong>13 pesos</strong>. After that, each extra km adds <strong>2 pesos</strong>. So 6 km is 13 + 2 + 2 = 17 pesos.",
    "A function can have two <code>return</code> lines. It stops at the first one it reaches."
  ],
  example: `function ticket(age) {\n  if (age >= 60) {\n    return 80;\n  }\n  return 100 + 20;\n}\n\nconsole.log(ticket(65));\nconsole.log(ticket(30));`,
  result: "80\n120",
  task: "Finish <code>fare</code>. Return 13 when <code>km</code> is 4 or less. If not, add 2 pesos for each extra km.",
  starter: "function fare(km) {\n  // 1. If km is 4 or less, return 13\n\n  // 2. If not, return 13 plus 2 for each extra km\n\n}\n\nconsole.log(`3 km: ${fare(3)} pesos`);\nconsole.log(`6 km: ${fare(6)} pesos`);\n",
  hint: "The extra kilometers are km - 4. So the second answer is 13 + (km - 4) * 2.",
  answer: "function fare(km) {\n  if (km <= 4) {\n    return 13;\n  }\n  return 13 + (km - 4) * 2;\n}\n\nconsole.log(`3 km: ${fare(3)} pesos`);\nconsole.log(`6 km: ${fare(6)} pesos`);",
  check: `if (typeof fare !== "function") return "Keep the function named fare.";
    if (fare(3) === undefined) return "fare(3) gives nothing back yet. Use return 13 when km is 4 or less.";
    if (fare(3) !== 13 || fare(1) !== 13) return "fare(3) gave " + fare(3) + ", but it should be 13.";
    if (fare(4) !== 13) return "Exactly 4 km should still cost 13. Use <= instead of <.";
    if (fare(6) === undefined) return "Short rides work! Now return the fare for longer rides.";
    if (fare(6) !== 17 || fare(10) !== 25) return "fare(6) gave " + fare(6) + ", but it should be 17. Only the km after the first 4 cost extra.";
    return true;`
});

addAfter("react-5", {
  id: "react-card", track: "react", project: true, title: "Your profile card",
  learn: [
    "Now build something about you: a small profile card.",
    "You will use a component, props and <code>map</code> together. <code>map</code> can return your own component, not only an <code>&lt;li&gt;</code>."
  ],
  example: `function Pet({ name }) {\n  return <li>{name}</li>;\n}\n\nfunction App() {\n  const pets = ["Bantay", "Muning"];\n\n  return (\n    <ul>\n      {pets.map((pet) => (\n        <Pet key={pet} name={pet} />\n      ))}\n    </ul>\n  );\n}`,
  result: "• Bantay\n• Muning",
  task: "Put your name in the heading. Then show every skill with the <code>Skill</code> component.",
  starter: `function Skill({ name }) {\n  return <li>{name}</li>;\n}\n\nfunction App() {\n  const skills = ["HTML", "CSS", "JavaScript"];\n\n  return (\n    <div>\n      <h1>Your name</h1>\n      <p>I can use:</p>\n      <ul>\n\n      </ul>\n    </div>\n  );\n}\n`,
  hint: "Copy the three map lines from the example. Change pets to skills, pet to skill, and Pet to Skill.",
  answer: `function Skill({ name }) {\n  return <li>{name}</li>;\n}\n\nfunction App() {\n  const skills = ["HTML", "CSS", "JavaScript"];\n\n  return (\n    <div>\n      <h1>Ana Cruz</h1>\n      <p>I can use:</p>\n      <ul>\n        {skills.map((skill) => (\n          <Skill key={skill} name={skill} />\n        ))}\n      </ul>\n    </div>\n  );\n}`,
  check: async (t) => {
    const h = t.$("h1");
    if (!h || !h.textContent.trim()) return "Keep a heading with your name in it.";
    if (h.textContent.trim() === "Your name") return "Change the heading from Your name to your real name or nickname.";
    const items = t.$$("li").map((li) => li.textContent.trim());
    if (!items.length) return "Your name is there! Now show the skills between <ul> and </ul>, using skills.map( ).";
    if (items.some((x) => !x)) return "The skills are empty. Give each one its name: name={skill}";
    if (items.length < 3) return "Show at least three skills.";
    if (!/<Skill\b/.test(t.source)) return "The list looks right! Now use your <Skill /> component inside map.";
    if (!/key\s*=\s*\{/.test(t.source)) return "Almost done. Add key={skill} to <Skill />.";
    return true;
  }
});

for (const id of ["js-12", "react-10"]) LESSONS.find((l) => l.id === id).project = true;

// ---------- What you can do after each level ----------
const GOALS = {
  "js-1": "Show a message with code",
  "js-2": "Save a value and use it again",
  "js-3": "Change a saved value",
  "js-4": "Mix text and values in one sentence",
  "js-5": "Make your code choose what to do",
  "js-6": "Write steps once and reuse them",
  "js-7": "Read and write arrow functions",
  "js-fare": "Build a working fare calculator",
  "js-8": "Keep many values in one list",
  "js-9": "Keep details about one thing together",
  "js-10": "Change every item in a list",
  "js-11": "Pick only the items you need",
  "js-12": "Build a stock checker for a store",
  "react-1": "Make your first React component",
  "react-2": "Show many things in one component",
  "react-3": "Show JavaScript values on a page",
  "react-4": "Use one component many times",
  "react-5": "Turn a list into something on the page",
  "react-card": "Build a profile card about you",
  "react-6": "Make a button do something",
  "react-7": "Make a page that remembers",
  "react-8": "Show and hide part of a page",
  "react-9": "Use what someone types",
  "react-10": "Build a shopping list app"
};

// ---------- Quizzes. The first answer is always the correct one; the game mixes them. ----------
const QUIZ = {
  "js-1": [
    { q: "What does <code>console.log(\"Hi\")</code> do?", a: ["Shows Hi", "Saves Hi for later", "Deletes Hi"], why: "console.log shows whatever you put inside the brackets." },
    { q: "Which one is written correctly?", a: ["<code>console.log(\"Hello\")</code>", "<code>console.log(Hello)</code>", "<code>console.log \"Hello\"</code>"], why: "Text needs quotes, and console.log needs brackets." }
  ],
  "js-2": [
    { q: "What does <code>const city = \"Cavite\"</code> do?", a: ["Saves the text Cavite with the name city", "Shows Cavite on the screen", "Checks if city is Cavite"], why: "It only saves the value. You still need console.log to show it." },
    { q: "How do you show the value saved in <code>city</code>?", a: ["<code>console.log(city)</code>", "<code>console.log(\"city\")</code>", "<code>const log = city</code>"], why: "With quotes, it would show the word city and not the value." }
  ],
  "js-3": [
    { q: "The value will change later. Which one do you use?", a: ["<code>let</code>", "<code>const</code>", "<code>log</code>"], why: "let can change. const can't be given a new value." },
    { q: "<code>let x = 2; x = x + 3;</code> What is x now?", a: ["5", "2", "23"], why: "It takes the old value, 2, adds 3, and saves 5." }
  ],
  "js-4": [
    { q: "Which marks go around text that uses <code>${ }</code>?", a: ["Backticks <code>` `</code>", "Double quotes <code>\" \"</code>", "Brackets <code>( )</code>"], why: "Only backticks fill in the values." },
    { q: "If <code>age</code> is 7, what does <code>`I am ${age}`</code> become?", a: ["I am 7", "I am ${age}", "I am age"], why: "${age} is replaced by the value of age." }
  ],
  "js-5": [
    { q: "When does the <code>else</code> part run?", a: ["When the if question is false", "Always", "Before the if"], why: "Only one of them runs: if when true, else when false." },
    { q: "Which means “10 or more”?", a: ["<code>n &gt;= 10</code>", "<code>n &gt; 10</code>", "<code>n &lt;= 10</code>"], why: ">= includes 10. With only >, 10 itself would not count." }
  ],
  "js-6": [
    { q: "What does <code>return</code> do?", a: ["Sends the answer back", "Runs the function again", "Shows a message"], why: "The value after return is what you get when you use the function." },
    { q: "How do you use a function named <code>greet</code>?", a: ["<code>greet(\"Ana\")</code>", "<code>function greet</code>", "<code>greet = \"Ana\"</code>"], why: "Write its name, then brackets with the value inside." }
  ],
  "js-7": [
    { q: "What does <code>(n) =&gt; n + 1</code> give back when n is 4?", a: ["5", "4", "41"], why: "The part after the arrow is the answer: 4 + 1." },
    { q: "Which one is an arrow function?", a: ["<code>const hi = () =&gt; \"Hi\"</code>", "<code>const hi = \"Hi\"</code>", "<code>if (hi) { }</code>"], why: "Look for the arrow: =>" }
  ],
  "js-8": [
    { q: "<code>const a = [\"x\", \"y\", \"z\"]</code> What is <code>a[0]</code>?", a: ["x", "y", "z"], why: "Counting starts at 0, so 0 is the first item." },
    { q: "How do you add an item to the end of a list?", a: ["<code>push</code>", "<code>length</code>", "<code>log</code>"], why: "push adds to the end. length counts the items." }
  ],
  "js-9": [
    { q: "How do you get the name from <code>dog</code>?", a: ["<code>dog.name</code>", "<code>name.dog</code>", "<code>dog(name)</code>"], why: "First the object, then a dot, then the detail." },
    { q: "When is an object a good choice?", a: ["To keep details about one thing", "To repeat code", "To show a message"], why: "An object keeps things like a name, age and price together." }
  ],
  "js-10": [
    { q: "What does <code>[1, 2].map((n) =&gt; n * 10)</code> give?", a: ["<code>[10, 20]</code>", "<code>[1, 2, 10]</code>", "<code>30</code>"], why: "Each item is changed, and you get a new list." },
    { q: "What happens to the old list after <code>map</code>?", a: ["It stays the same", "It is deleted", "It becomes longer"], why: "map makes a new list and leaves the old one alone." }
  ],
  "js-11": [
    { q: "What does <code>[5, 12, 8].filter((n) =&gt; n &gt; 6)</code> give?", a: ["<code>[12, 8]</code>", "<code>[5]</code>", "<code>[true, false]</code>"], why: "It keeps only the numbers that are more than 6." },
    { q: "You want a new price for <strong>every</strong> item. Which one do you use?", a: ["<code>map</code>", "<code>filter</code>", "<code>push</code>"], why: "map changes every item. filter only picks some." }
  ],
  "react-1": [
    { q: "What is a React component?", a: ["A function that returns what to show", "A list of numbers", "A kind of browser"], why: "You write a function, and React shows what it returns." },
    { q: "Which name is right for a component?", a: ["<code>Header</code>", "<code>header</code>", "<code>1header</code>"], why: "Component names start with a capital letter." }
  ],
  "react-2": [
    { q: "How many outer elements can a component return?", a: ["One", "Two", "Zero"], why: "Put everything inside one element, such as a <div>." },
    { q: "How do you close <code>&lt;p&gt;</code>?", a: ["<code>&lt;/p&gt;</code>", "<code>&lt;p/&gt;</code>", "<code>(p)</code>"], why: "The closing tag has a slash before the name." }
  ],
  "react-3": [
    { q: "<code>name</code> is \"Ana\". What does <code>&lt;p&gt;Hi {name}&lt;/p&gt;</code> show?", a: ["Hi Ana", "Hi {name}", "Hi name"], why: "Curly brackets show the value." },
    { q: "And what does <code>&lt;p&gt;Hi name&lt;/p&gt;</code> show?", a: ["Hi name", "Hi Ana", "An error"], why: "Without curly brackets, it is just normal text." }
  ],
  "react-4": [
    { q: "What are props?", a: ["Details you give to a component", "Styles for a page", "Errors in the code"], why: "Props let one component show different things." },
    { q: "How do you use a component named <code>Pet</code>?", a: ["<code>&lt;Pet name=\"Bantay\" /&gt;</code>", "<code>Pet = \"Bantay\"</code>", "<code>&lt;pet&gt;Bantay</code>"], why: "Use it like a tag, with a capital letter and a slash at the end." }
  ],
  "react-5": [
    { q: "What do you use to show a list in React?", a: ["<code>map</code>", "<code>push</code>", "<code>if</code>"], why: "map turns each value into something on the page." },
    { q: "Why does each item need a <code>key</code>?", a: ["So React knows which item is which", "To lock the item", "To make it bold"], why: "The key helps React update the right item when the list changes." }
  ],
  "react-6": [
    { q: "When does the code in <code>onClick={() =&gt; ...}</code> run?", a: ["When someone clicks", "When the page opens", "Every second"], why: "The function waits for a click." },
    { q: "Which button is correct?", a: ["<code>&lt;button onClick={() =&gt; save()}&gt;</code>", "<code>&lt;button onClick={save()}&gt;</code>", "<code>&lt;button click=\"save\"&gt;</code>"], why: "Without () =>, save() would run right away and not wait for a click." }
  ],
  "react-7": [
    { q: "In <code>const [count, setCount] = useState(0)</code>, what does <code>setCount</code> do?", a: ["Changes count and updates the page", "Shows count in a message", "Counts the components"], why: "Always change state with its set function." },
    { q: "What is the first value of <code>count</code> there?", a: ["0", "1", "Nothing"], why: "The value inside useState( ) is where it starts." }
  ],
  "react-8": [
    { q: "<code>isOpen</code> is false. What does <code>{isOpen &amp;&amp; &lt;p&gt;Hi&lt;/p&gt;}</code> show?", a: ["Nothing", "Hi", "false"], why: "The part after && shows only when isOpen is true." },
    { q: "<code>show</code> is true. What is <code>!show</code>?", a: ["false", "true", "0"], why: "The ! mark turns true into false, and false into true." }
  ],
  "react-9": [
    { q: "What is <code>event.target.value</code> in an input?", a: ["The text in the box", "The size of the box", "The name of the page"], why: "target is the input, and value is the text in it." },
    { q: "When does <code>onChange</code> run?", a: ["Every time someone types", "Only once", "When the page closes"], why: "That is why the page can update while you type." }
  ]
};

// ---------- Achievements ----------
const BADGES = [
  { id: "first", name: "First Ride", how: "Finish your first level", icon: "flag", got: (s) => s.finished >= 1 },
  { id: "fix", name: "Mechanic", how: "Fix your code after it didn't work", icon: "wrench", got: (s) => s.fixed },
  { id: "builder", name: "Builder", how: "Finish a project", icon: "block", got: (s) => s.projects >= 1 },
  { id: "quiz", name: "Quiz Star", how: "Get 5 quizzes right with no mistakes", icon: "star", got: (s) => s.perfect >= 5 },
  { id: "solo", name: "No Map Needed", how: "Finish 5 levels without help", icon: "wheel", got: (s) => s.solo >= 5 },
  { id: "days", name: "Regular Rider", how: "Finish a level on 3 different days", icon: "sun", got: (s) => s.days >= 3 },
  { id: "js", name: "JavaScript License", how: "Finish all JavaScript levels", icon: "js", got: (s) => s.js },
  { id: "react", name: "React License", how: "Finish all React levels", icon: "atom", got: (s) => s.react }
];

const RANKS = [
  { xp: 0, name: "Passenger" }, { xp: 300, name: "Conductor" },
  { xp: 1100, name: "Driver" }, { xp: 2200, name: "Master Driver" }
];
