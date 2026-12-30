// Every lesson lives here. To change wording or add a lesson, edit this file.
// JavaScript checks are text because they run beside the learner's code in a worker.
// React checks are functions that receive a small helper, `t`.

const LESSONS = [
  // ---------- JavaScript ----------
  {
    id: "js-1", track: "js", title: "Show a message",
    learn: [
      "<code>console.log()</code> shows a message on the screen. You will use it all the time to see what your code is doing.",
      "Text always goes inside quotes, like <code>\"this\"</code>."
    ],
    example: `console.log("Good morning!");`,
    result: "Good morning!",
    task: "Show any message you like.",
    starter: `// Type your code below this line\n`,
    hint: "Copy the shape of the example, then change the words between the quotes.",
    answer: `console.log("Hello! I am learning JavaScript.");`,
    check: `if (!logs.length) return "Nothing was shown yet. Use console.log with a message inside the brackets.";
      if (!logs.some((l) => l.trim())) return "Your message is empty. Put some words between the quotes.";
      return true;`
  },
  {
    id: "js-2", track: "js", title: "Save a value with const",
    learn: [
      "A <strong>variable</strong> is a name for a value, so you can use the value again later.",
      "<code>const</code> makes a variable that will not be changed."
    ],
    example: `const city = "Cavite";\nconsole.log(city);`,
    result: "Cavite",
    task: "Make a <code>const</code> named <code>food</code> with your favorite food. Then show it.",
    starter: `// 1. Make a const named food\n\n// 2. Show it\n`,
    hint: "In the example, change city to food and change the text. When you show it, food has no quotes, because it is a name and not text.",
    answer: `const food = "Sinigang";\nconsole.log(food);`,
    check: `if (typeof food === "undefined") return "I can't find a variable named food. Check the spelling, all small letters.";
      if (typeof food !== "string" || !food) return "Put your favorite food in quotes, like \\"Sinigang\\".";
      if (!logs.includes(food)) return "food is saved. Now show it with console.log(food).";
      return true;`
  },
  {
    id: "js-3", track: "js", title: "Change a value with let",
    learn: [
      "Use <code>let</code> when the value will change.",
      "<code>score = score + 1</code> means: take the old score, add 1, and save it again."
    ],
    example: `let score = 0;\nscore = score + 1;\nconsole.log(score);`,
    result: "1",
    task: "Add 10 to <code>coins</code>, then show it.",
    starter: `let coins = 5;\n\n// Add 10 to coins, then show it\n`,
    hint: "It looks like the score line in the example, but with coins and 10.",
    answer: `let coins = 5;\n\ncoins = coins + 10;\nconsole.log(coins);`,
    check: `if (coins === 5) return "coins is still 5. Save the new value with coins = coins + 10.";
      if (coins !== 15) return "coins is now " + coins + ", but it should be 15.";
      if (!logs.includes("15")) return "coins is 15 now. Show it with console.log(coins).";
      return true;`
  },
  {
    id: "js-4", track: "js", title: "Put values inside text",
    learn: [
      "To mix text and variables, use <strong>backticks</strong> <code>`</code> instead of quotes. The backtick key is usually above Tab.",
      "Inside the backticks, <code>${name}</code> becomes the value of <code>name</code>."
    ],
    example: "const name = \"Ana\";\nconsole.log(`Hi ${name}!`);",
    result: "Hi Ana!",
    task: "Use both variables to show: <strong>adobo costs 85 pesos</strong>",
    starter: `const dish = "adobo";\nconst price = 85;\n\n// Show: adobo costs 85 pesos\n`,
    hint: "Start with console.log and two backticks. Write the sentence between them, and use ${dish} and ${price} in place of adobo and 85.",
    answer: "const dish = \"adobo\";\nconst price = 85;\n\nconsole.log(`${dish} costs ${price} pesos`);",
    check: `if (!logs.length) return "Nothing was shown yet. Use console.log.";
      const said = logs.map((l) => l.trim().toLowerCase().replace(/\\.$/, ""));
      if (said.some((l) => l.includes("$" + "{"))) return "You used normal quotes. Use backticks instead, so the values are filled in.";
      if (!said.includes("adobo costs 85 pesos")) return "You showed: " + logs[logs.length - 1] + ". It should be: adobo costs 85 pesos";
      if (!source.includes("$" + "{")) return "The words are right! Now use the variables instead of typing adobo and 85.";
      return true;`
  },
  {
    id: "js-5", track: "js", title: "Make a choice with if",
    learn: [
      "<code>if</code> runs code only when something is true. <code>else</code> runs when it is not.",
      "<code>&gt;=</code> means “this number or more”."
    ],
    example: `const battery = 15;\n\nif (battery >= 20) {\n  console.log("Battery is okay");\n} else {\n  console.log("Please charge");\n}`,
    result: "Please charge",
    task: "If <code>age</code> is 18 or more, show <strong>Adult</strong>. If not, show <strong>Minor</strong>.",
    starter: `const age = 20;\n\n// Write your if and else here\n`,
    hint: "Use the same shape as the example. The question inside the brackets is age >= 18.",
    answer: `const age = 20;\n\nif (age >= 18) {\n  console.log("Adult");\n} else {\n  console.log("Minor");\n}`,
    check: `const same = (list, word) => list.length === 1 && list[0].trim().toLowerCase() === word;
      const at = (n) => rerun(source.replace(/(age\\s*=\\s*)\\d+/, "$1" + n));
      if (!logs.length && !at(10).length) return "Nothing was shown yet. Write an if with a console.log inside.";
      if (!same(at(20), "adult")) return "When age is 20, it should show only: Adult";
      if (!same(at(10), "minor")) return "Good for 20. When age is 10, it should show only: Minor. Add an else.";
      if (!same(at(18), "adult")) return "Almost! Exactly 18 should also be Adult. Use >= instead of >.";
      return true;`
  },
  {
    id: "js-6", track: "js", title: "Write a function",
    learn: [
      "A <strong>function</strong> is a set of steps with a name. You write it once and use it many times.",
      "The value you give it goes inside the brackets. <code>return</code> sends the answer back."
    ],
    example: "function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet(\"Ana\"));",
    result: "Hello, Ana!",
    task: "Write a function named <code>triple</code>. It takes a number and returns that number times 3.",
    starter: `function triple(number) {\n  // Return the number times 3\n\n}\n\nconsole.log(triple(4));\n`,
    hint: "Times is written as * in code. Start the line with the word return.",
    answer: `function triple(number) {\n  return number * 3;\n}\n\nconsole.log(triple(4));`,
    check: `if (typeof triple !== "function") return "I can't find a function named triple.";
      if (triple(4) === undefined) return "The function gives nothing back yet. Start the line with return.";
      if (triple(4) !== 12 || triple(10) !== 30) return "triple(4) gave " + triple(4) + ", but it should give 12.";
      return true;`
  },
  {
    id: "js-7", track: "js", title: "Short functions with =>",
    learn: [
      "This is a shorter way to write a function. It is called an <strong>arrow function</strong>, and React code uses it a lot.",
      "Read <code>(a, b) =&gt; a + b</code> as: take a and b, give back a + b. You don't need <code>return</code> here."
    ],
    example: `const add = (a, b) => a + b;\n\nconsole.log(add(2, 3));`,
    result: "5",
    task: "Make an arrow function named <code>half</code>. It takes a number and gives back half of it.",
    starter: `// Make half here\n\n\nconsole.log(half(10));\n`,
    hint: "Divide is written as / in code. Start with: const half = (number) =>",
    answer: `const half = (number) => number / 2;\n\nconsole.log(half(10));`,
    check: `if (typeof half !== "function") return "I can't find a function named half.";
      if (half(10) === undefined) return "half gives nothing back. Write the answer right after =>, without curly brackets.";
      if (half(10) !== 5 || half(8) !== 4) return "half(10) gave " + half(10) + ", but it should give 5.";
      if (!source.includes("=>")) return "It works! Now write it with an arrow: =>";
      return true;`
  },
  {
    id: "js-8", track: "js", title: "Lists (arrays)",
    learn: [
      "An <strong>array</strong> is a list of values inside square brackets.",
      "Counting starts at 0, so <code>fruits[0]</code> is the first one. <code>push</code> adds to the end, and <code>length</code> tells you how many there are."
    ],
    example: `const fruits = ["mango", "banana"];\nfruits.push("guava");\n\nconsole.log(fruits[0]);\nconsole.log(fruits.length);`,
    result: "mango\n3",
    task: "Add <code>\"Sleep\"</code> to the list. Then show how many tasks there are.",
    starter: `const tasks = ["Wash dishes", "Study"];\n\n// Add "Sleep", then show how many tasks there are\n`,
    hint: "Use tasks.push( ) to add, and tasks.length to count.",
    answer: `const tasks = ["Wash dishes", "Study"];\n\ntasks.push("Sleep");\nconsole.log(tasks.length);`,
    check: `if (!tasks.includes("Sleep")) return "Sleep is not in the list yet. Use tasks.push(\\"Sleep\\"), with a capital S.";
      if (tasks.length !== 3) return "The list has " + tasks.length + " tasks, but it should have 3.";
      if (!logs.includes("3")) return "Sleep was added. Now show tasks.length with console.log.";
      return true;`
  },
  {
    id: "js-9", track: "js", title: "Details together (objects)",
    learn: [
      "An <strong>object</strong> keeps details about one thing together. Each detail has a name and a value.",
      "Use a dot to get one detail, like <code>dog.name</code>."
    ],
    example: `const dog = {\n  name: "Bantay",\n  age: 3\n};\n\nconsole.log(dog.name);`,
    result: "Bantay",
    task: "Make an object named <code>book</code> with a <code>title</code> and a number of <code>pages</code>. Then show the title.",
    starter: `// Make the book object\n\n\n// Show its title\n`,
    hint: "Copy the shape of dog. Put a comma after the title line. The title needs quotes, but the pages number doesn't.",
    answer: `const book = {\n  title: "Noli Me Tangere",\n  pages: 400\n};\n\nconsole.log(book.title);`,
    check: `if (typeof book === "undefined") return "I can't find an object named book.";
      if (!book || typeof book.title !== "string" || !book.title) return "book needs a title with text in quotes.";
      if (typeof book.pages !== "number") return "book needs pages, and it should be a number without quotes.";
      if (!logs.includes(book.title)) return "The object is right. Now show book.title.";
      return true;`
  },
  {
    id: "js-10", track: "js", title: "Change every item with map",
    learn: [
      "<code>map</code> goes through a list, changes each item, and gives you a <strong>new list</strong>.",
      "This one matters: in React, <code>map</code> is how you show a list on the page."
    ],
    example: `const prices = [10, 20, 30];\nconst doubled = prices.map((price) => price * 2);\n\nconsole.log(doubled);`,
    result: "[20,40,60]",
    task: "Make a new list named <code>loud</code> with every name in capital letters. <code>name.toUpperCase()</code> makes one name capital.",
    starter: `const names = ["ana", "ben"];\n\n// Make loud here\n\n\nconsole.log(loud);\n`,
    hint: "Use names.map( ). Inside, write (name) => and then what each name should become.",
    answer: `const names = ["ana", "ben"];\n\nconst loud = names.map((name) => name.toUpperCase());\n\nconsole.log(loud);`,
    check: `if (!Array.isArray(loud)) return "loud should be a list. Use names.map( ).";
      if (loud.some((x) => x === undefined)) return "Each item became undefined. Write name.toUpperCase() right after =>, without curly brackets.";
      if (JSON.stringify(loud) !== '["ANA","BEN"]') return "loud is " + JSON.stringify(loud) + ", but it should be [\\"ANA\\",\\"BEN\\"].";
      if (!/\\.map\\s*\\(/.test(source)) return "The answer is right! Now try it with map.";
      return true;`
  },
  {
    id: "js-11", track: "js", title: "Keep some items with filter",
    learn: [
      "<code>filter</code> makes a new list with only the items you want to keep.",
      "It asks a yes or no question about each item. Yes means keep."
    ],
    example: `const ages = [12, 25, 17, 40];\nconst adults = ages.filter((age) => age >= 18);\n\nconsole.log(adults);`,
    result: "[25,40]",
    task: "Make a list named <code>passed</code> with only the scores that are 75 or more.",
    starter: `const scores = [60, 85, 90, 72];\n\n// Make passed here\n\n\nconsole.log(passed);\n`,
    hint: "Use scores.filter( ). The question is: score >= 75",
    answer: `const scores = [60, 85, 90, 72];\n\nconst passed = scores.filter((score) => score >= 75);\n\nconsole.log(passed);`,
    check: `if (!Array.isArray(passed)) return "passed should be a list. Use scores.filter( ).";
      if (JSON.stringify(passed) !== "[85,90]") return "passed is " + JSON.stringify(passed) + ", but it should be [85,90].";
      if (!/\\.filter\\s*\\(/.test(source)) return "The answer is right! Now try it with filter.";
      return true;`
  },
  {
    id: "js-12", track: "js", title: "Put it together",
    learn: [
      "Real apps often have a <strong>list of objects</strong>. You now know everything you need to work with one.",
      "Do it in two steps: first <code>filter</code> to keep some items, then <code>map</code> to get one detail from each."
    ],
    example: `const pets = [\n  { name: "Bantay", type: "dog" },\n  { name: "Muning", type: "cat" }\n];\n\nconst dogs = pets.filter((pet) => pet.type === "dog");\nconst dogNames = dogs.map((pet) => pet.name);\n\nconsole.log(dogNames);`,
    result: "[\"Bantay\"]",
    task: "Make a list named <code>available</code> with only the <strong>names</strong> of products that are in stock.",
    starter: `const products = [\n  { name: "Rice", inStock: true },\n  { name: "Milk", inStock: false },\n  { name: "Eggs", inStock: true }\n];\n\n// Step 1: keep the products in stock\n\n// Step 2: get their names, and call the list available\n\n\nconsole.log(available);\n`,
    hint: "Step 1 is products.filter((product) => product.inStock). Save it in a const, then use map on that list.",
    answer: `const products = [\n  { name: "Rice", inStock: true },\n  { name: "Milk", inStock: false },\n  { name: "Eggs", inStock: true }\n];\n\nconst inStock = products.filter((product) => product.inStock);\nconst available = inStock.map((product) => product.name);\n\nconsole.log(available);`,
    check: `if (!Array.isArray(available)) return "available should be a list.";
      if (available.some((x) => x && typeof x === "object")) return "You kept whole products. Use map to get only product.name.";
      if (JSON.stringify(available) !== '["Rice","Eggs"]') return "available is " + JSON.stringify(available) + ", but it should be [\\"Rice\\",\\"Eggs\\"].";
      return true;`
  },

  // ---------- React ----------
  {
    id: "react-1", track: "react", title: "Your first component",
    learn: [
      "A React page is made of <strong>components</strong>. A component is a function that returns what to show.",
      "Its name starts with a capital letter. In this app, React always shows the one named <code>App</code>."
    ],
    example: `function App() {\n  return <h1>Good morning!</h1>;\n}`,
    result: "A big heading that says Good morning!",
    task: "Change the heading to your own message.",
    starter: `function App() {\n  return <h1>Hello</h1>;\n}\n`,
    hint: "Change only the word Hello. Keep <h1> before it and </h1> after it.",
    answer: `function App() {\n  return <h1>Welcome to my page</h1>;\n}`,
    check: async (t) => {
      const h = t.$("h1");
      if (!h) return "I can't find a heading. Keep <h1> and </h1> around your message.";
      if (!h.textContent.trim()) return "The heading is empty. Type a message between <h1> and </h1>.";
      if (h.textContent.trim() === "Hello") return "It still says Hello. Change it to your own message.";
      return true;
    }
  },
  {
    id: "react-2", track: "react", title: "Show more than one thing",
    learn: [
      "A component must return <strong>one</strong> outer element. To show more things, put them inside a <code>&lt;div&gt;</code>.",
      "<code>&lt;h1&gt;</code> is a big heading and <code>&lt;p&gt;</code> is a paragraph."
    ],
    example: `function App() {\n  return (\n    <div>\n      <h1>Lola's Kitchen</h1>\n      <p>Open every day</p>\n    </div>\n  );\n}`,
    result: "A heading with a paragraph under it",
    task: "Add a <code>&lt;p&gt;</code> about yourself under the heading.",
    starter: `function App() {\n  return (\n    <div>\n      <h1>About me</h1>\n\n    </div>\n  );\n}\n`,
    hint: "Type it on the empty line, before </div>. Every <p> needs a closing </p>.",
    answer: `function App() {\n  return (\n    <div>\n      <h1>About me</h1>\n      <p>I am learning React.</p>\n    </div>\n  );\n}`,
    check: async (t) => {
      if (!t.$("h1")) return "Keep the <h1> heading above your paragraph.";
      if (!t.$("p")) return "I can't find a paragraph yet. Add <p>your text</p> under the heading.";
      if (!t.$("p").textContent.trim()) return "The paragraph is empty. Type something between <p> and </p>.";
      return true;
    }
  },
  {
    id: "react-3", track: "react", title: "Show a variable",
    learn: [
      "Curly brackets <code>{ }</code> let you use JavaScript inside the page.",
      "Without them, React shows the word itself. With them, it shows the value."
    ],
    example: `function App() {\n  const city = "Cavite";\n\n  return <p>I live in {city}</p>;\n}`,
    result: "I live in Cavite",
    task: "Show the value of <code>food</code> after the words “I love”.",
    starter: `function App() {\n  const food = "Sinigang";\n\n  return <p>I love </p>;\n}\n`,
    hint: "Put {food} after the word love, before </p>.",
    answer: `function App() {\n  const food = "Sinigang";\n\n  return <p>I love {food}</p>;\n}`,
    check: async (t) => {
      const text = t.host.textContent;
      if (/love\s+food/.test(text)) return "It shows the word food. Put curly brackets around it: {food}";
      if (!/\{\s*food\s*\}/.test(t.source)) return "Use {food} so React fills in the value.";
      if (!/love\s*\S/.test(text)) return "Keep the words I love before {food}.";
      return true;
    }
  },
  {
    id: "react-4", track: "react", title: "Reuse with props",
    learn: [
      "<strong>Props</strong> are details you give to a component. The same component can then show different things.",
      "You use a component like a tag: <code>&lt;Pet name=\"Bantay\" /&gt;</code>"
    ],
    example: `function Pet({ name }) {\n  return <p>My pet is {name}</p>;\n}\n\nfunction App() {\n  return (\n    <div>\n      <Pet name="Bantay" />\n      <Pet name="Muning" />\n    </div>\n  );\n}`,
    result: "My pet is Bantay\nMy pet is Muning",
    task: "Use <code>Greeting</code> one more time to say hello to <strong>Ben</strong>.",
    starter: `function Greeting({ name }) {\n  return <p>Hello, {name}!</p>;\n}\n\nfunction App() {\n  return (\n    <div>\n      <Greeting name="Ana" />\n\n    </div>\n  );\n}\n`,
    hint: "Copy the Ana line, paste it on the empty line, and change the name.",
    answer: `function Greeting({ name }) {\n  return <p>Hello, {name}!</p>;\n}\n\nfunction App() {\n  return (\n    <div>\n      <Greeting name="Ana" />\n      <Greeting name="Ben" />\n    </div>\n  );\n}`,
    check: async (t) => {
      const text = t.host.textContent;
      if (!text.includes("Hello, Ana!")) return "Keep the greeting for Ana too.";
      if (!text.includes("Hello, Ben!")) return "I can't see Hello, Ben! yet. Add another <Greeting /> with the name Ben.";
      if ((t.source.match(/<Greeting\b/g) || []).length < 2) return "It shows Ben. Now do it by using <Greeting /> a second time.";
      return true;
    }
  },
  {
    id: "react-5", track: "react", title: "Show a list",
    learn: [
      "Remember <code>map</code>? React uses it to turn a list of values into a list on the page.",
      "Give each item a <code>key</code>. It is a unique name that helps React know which item is which."
    ],
    example: `function App() {\n  const pets = ["Bantay", "Muning"];\n\n  return (\n    <ul>\n      {pets.map((pet) => (\n        <li key={pet}>{pet}</li>\n      ))}\n    </ul>\n  );\n}`,
    result: "• Bantay\n• Muning",
    task: "Show every fruit in an <code>&lt;li&gt;</code>. Remember the <code>key</code>.",
    starter: `function App() {\n  const fruits = ["Mango", "Banana", "Guava"];\n\n  return (\n    <ul>\n\n    </ul>\n  );\n}\n`,
    hint: "Copy the three map lines from the example. Change pets to fruits and pet to fruit.",
    answer: `function App() {\n  const fruits = ["Mango", "Banana", "Guava"];\n\n  return (\n    <ul>\n      {fruits.map((fruit) => (\n        <li key={fruit}>{fruit}</li>\n      ))}\n    </ul>\n  );\n}`,
    check: async (t) => {
      const items = t.$$("li").map((li) => li.textContent.trim());
      if (!items.length) return "No items on the page yet. Use fruits.map( ) inside curly brackets, between <ul> and </ul>.";
      if (items.join() !== "Mango,Banana,Guava") return "The page shows: " + items.join(", ") + ". It should show Mango, Banana, Guava.";
      if (!/\.map\s*\(/.test(t.source)) return "The list looks right! Now make it with fruits.map( ).";
      if (!/key\s*=\s*\{/.test(t.source)) return "Almost done. Add key={fruit} to the <li>.";
      return true;
    }
  },
  {
    id: "react-6", track: "react", title: "Do something on click",
    learn: [
      "<code>onClick</code> tells a button what to do when someone clicks it.",
      "Give it a function: <code>onClick={() =&gt; ...}</code>. The code after the arrow runs on every click."
    ],
    example: `function App() {\n  return (\n    <button onClick={() => console.log("Woof!")}>\n      Call the dog\n    </button>\n  );\n}`,
    result: "Each click shows Woof! under Messages",
    task: "Make the button show the message <strong>Clicked!</strong> with <code>console.log</code>. Run it, then click your button.",
    starter: `function App() {\n  return (\n    <button>\n      Click me\n    </button>\n  );\n}\n`,
    hint: "Add onClick inside the opening tag, after the word button and before >.",
    answer: `function App() {\n  return (\n    <button onClick={() => console.log("Clicked!")}>\n      Click me\n    </button>\n  );\n}`,
    check: async (t) => {
      const b = t.$("button");
      if (!b) return "I can't find a button. Keep the <button> tags.";
      if (t.logs.length) return "The message shows before anyone clicks. Put () => before console.log.";
      await t.click(b);
      if (!t.logs.length) return "I clicked the button and nothing happened. Add onClick={() => console.log(\"Clicked!\")} to it.";
      if (!/clicked/i.test(t.logs[0])) return "The click works! Now make the message say Clicked!";
      return true;
    }
  },
  {
    id: "react-7", track: "react", title: "Remember with useState",
    learn: [
      "<strong>State</strong> is a value React remembers. When state changes, the page updates by itself.",
      "<code>const [count, setCount] = useState(0)</code> means: <code>count</code> starts at 0, and <code>setCount</code> changes it."
    ],
    example: `import { useState } from "react";\n\nfunction App() {\n  const [likes, setLikes] = useState(0);\n\n  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      Likes: {likes}\n    </button>\n  );\n}`,
    result: "Each click makes the number go up",
    task: "Make the button add 1 to <code>count</code>.",
    starter: `import { useState } from "react";\n\nfunction App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button>Add 1</button>\n    </div>\n  );\n}\n`,
    hint: "Add onClick to the button. Inside it, use setCount(count + 1).",
    answer: `import { useState } from "react";\n\nfunction App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Add 1</button>\n    </div>\n  );\n}`,
    check: async (t) => {
      const read = () => { const p = t.$("p"); return p ? p.textContent.trim() : ""; };
      if (!t.$("button")) return "Keep the button on the page.";
      if (read() !== "Count: 0") return "The page should start with Count: 0.";
      await t.click(t.$("button"));
      if (read() === "Count: 0") return "I clicked the button, but the count is still 0. Add onClick with setCount(count + 1).";
      await t.click(t.$("button"));
      if (read() !== "Count: 2") return "After two clicks it says " + read() + ", but it should say Count: 2.";
      return true;
    }
  },
  {
    id: "react-8", track: "react", title: "Show or hide",
    learn: [
      "<code>{isOpen &amp;&amp; &lt;p&gt;Hi&lt;/p&gt;}</code> means: show this only when <code>isOpen</code> is true.",
      "<code>!isOpen</code> means the opposite, so a button can switch between true and false."
    ],
    example: `import { useState } from "react";\n\nfunction App() {\n  const [isOpen, setIsOpen] = useState(false);\n\n  return (\n    <div>\n      <button onClick={() => setIsOpen(!isOpen)}>Menu</button>\n      {isOpen && <p>Adobo, Sinigang, Kare-kare</p>}\n    </div>\n  );\n}`,
    result: "Clicking Menu shows the dishes. Clicking again hides them.",
    task: "Show <code>&lt;p&gt;Surprise!&lt;/p&gt;</code> only when <code>show</code> is true. The button already works.",
    starter: `import { useState } from "react";\n\nfunction App() {\n  const [show, setShow] = useState(false);\n\n  return (\n    <div>\n      <button onClick={() => setShow(!show)}>Open</button>\n\n    </div>\n  );\n}\n`,
    hint: "Type on the empty line under the button. Start with {show && and end with }",
    answer: `import { useState } from "react";\n\nfunction App() {\n  const [show, setShow] = useState(false);\n\n  return (\n    <div>\n      <button onClick={() => setShow(!show)}>Open</button>\n      {show && <p>Surprise!</p>}\n    </div>\n  );\n}`,
    check: async (t) => {
      const seen = () => /surprise/i.test(t.host.textContent);
      if (!t.$("button")) return "Keep the button on the page.";
      if (seen()) return "Surprise! shows right away. It should wait until show is true. Put it inside {show && ... }";
      await t.click(t.$("button"));
      if (!seen()) return "I clicked Open, but Surprise! did not show. Add it under the button.";
      await t.click(t.$("button"));
      if (seen()) return "It opens, but a second click should hide it again.";
      return true;
    }
  },
  {
    id: "react-9", track: "react", title: "Read what someone types",
    learn: [
      "<code>onChange</code> runs every time someone types in an input.",
      "<code>event.target.value</code> is the text in the box. Save it in state, and the page can use it."
    ],
    example: `import { useState } from "react";\n\nfunction App() {\n  const [city, setCity] = useState("");\n\n  return (\n    <div>\n      <input\n        value={city}\n        onChange={(event) => setCity(event.target.value)}\n      />\n      <p>You live in {city}</p>\n    </div>\n  );\n}`,
    result: "The sentence changes while you type",
    task: "Add <code>onChange</code> so the greeting shows the name while you type.",
    starter: `import { useState } from "react";\n\nfunction App() {\n  const [name, setName] = useState("");\n\n  return (\n    <div>\n      <input\n        value={name}\n\n      />\n      <p>Hello, {name}</p>\n    </div>\n  );\n}\n`,
    hint: "Copy the onChange line from the example. Change setCity to setName.",
    answer: `import { useState } from "react";\n\nfunction App() {\n  const [name, setName] = useState("");\n\n  return (\n    <div>\n      <input\n        value={name}\n        onChange={(event) => setName(event.target.value)}\n      />\n      <p>Hello, {name}</p>\n    </div>\n  );\n}`,
    check: async (t) => {
      const i = t.$("input");
      if (!i) return "I can't find the input. Keep the <input /> tag.";
      await t.type(i, "Ana");
      if (!t.$("p") || !t.$("p").textContent.includes("Ana")) return "I typed Ana, but the greeting did not change. Add onChange to the input.";
      return true;
    }
  },
  {
    id: "react-10", track: "react", title: "Build a shopping list",
    learn: [
      "This small app uses everything: state, an input, a button and a list.",
      "Don't use <code>push</code> on state. Make a new list instead: <code>[...items, text]</code> means “all the old items, plus this new one”."
    ],
    example: `const pets = ["Bantay"];\nconst morePets = [...pets, "Muning"];\n\n// morePets is ["Bantay", "Muning"]`,
    result: "A new list with both pets",
    task: "Finish <code>addItem</code> so the button adds the typed text to the list.",
    starter: `import { useState } from "react";\n\nfunction App() {\n  const [text, setText] = useState("");\n  const [items, setItems] = useState(["Rice"]);\n\n  function addItem() {\n    // Add text to items here\n\n  }\n\n  return (\n    <div>\n      <h1>Shopping list</h1>\n      <input\n        value={text}\n        onChange={(event) => setText(event.target.value)}\n      />\n      <button onClick={addItem}>Add</button>\n      <ul>\n        {items.map((item, index) => (\n          <li key={index}>{item}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}\n`,
    hint: "Use setItems( ), and put the new list inside its brackets.",
    answer: `import { useState } from "react";\n\nfunction App() {\n  const [text, setText] = useState("");\n  const [items, setItems] = useState(["Rice"]);\n\n  function addItem() {\n    setItems([...items, text]);\n    setText("");\n  }\n\n  return (\n    <div>\n      <h1>Shopping list</h1>\n      <input\n        value={text}\n        onChange={(event) => setText(event.target.value)}\n      />\n      <button onClick={addItem}>Add</button>\n      <ul>\n        {items.map((item, index) => (\n          <li key={index}>{item}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}`,
    check: async (t) => {
      const list = () => t.$$("li").map((li) => li.textContent.trim());
      if (!t.$("input") || !t.$("button")) return "Keep the input and the button on the page.";
      const first = list();
      await t.type(t.$("input"), "Milk");
      await t.click(t.$("button"));
      if (!list().includes("Milk")) return "I typed Milk and clicked Add, but it is not in the list. Use setItems([...items, text]).";
      if (!first.every((x) => list().includes(x))) return "Milk was added, but the old items are gone. Start the new list with ...items";
      await t.type(t.$("input"), "Eggs");
      await t.click(t.$("button"));
      if (!list().includes("Eggs") || !list().includes("Milk")) return "The first item works, but the second one does not. Check addItem again.";
      return true;
    }
  }
];
