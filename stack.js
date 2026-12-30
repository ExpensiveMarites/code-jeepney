// The rest of the full-stack path: web pages, the backend, tools, and the final clinic app.
// Each lesson keeps its goal, trace, warm-up and quiz together. The end of this file sorts them into place.

const T = ["learn", "warm", "code", "quiz"], C = ["order", "code", "quiz"], P = ["order", "code", "explain"];
const MORE = [];
const add = (track, kind, list) => list.forEach((l) => MORE.push({ track, kind, steps: T, learn: [], example: "", result: "", starter: "", ...l }));

// ---------- Web pages: HTML and CSS ----------
add("web", "html", [
  {
    id: "web-1", title: "Headings and text", goal: "Put words on a web page",
    learn: ["Every web page is made of <strong>HTML</strong>. A tag tells the browser what each part is.", "<code>&lt;h1&gt;</code> is the main heading. <code>&lt;p&gt;</code> is a paragraph. Close each one with a slash."],
    example: "<h1>Santos Bakery</h1>\n<p>Fresh pandesal every morning</p>", result: "A big heading, then a line of text",
    trace: [[1, "h1 is the most important heading. Use only one on a page.", "", "Santos Bakery (big)"], [2, "p is for normal text. The closing tag has a slash.", "", "Santos Bakery (big)\nFresh pandesal every morning"]],
    warm: { code: "<p>We are open today___", tiles: ["</p>", "<p>", "/p"], why: "The closing tag has a slash after the first bracket." },
    task: "Make a heading that says <code>Smile Clinic</code>. Under it, add a paragraph with any text you like.",
    hint: "Two lines: one with h1, one with p. Copy the shape of the example.",
    answer: "<h1>Smile Clinic</h1>\n<p>We take care of your teeth</p>",
    check: (t) => !t.$("h1") ? "I can't find an <h1> yet." : t.text("h1") !== "Smile Clinic" ? `The heading says ${t.text("h1") || "nothing"}. It should say Smile Clinic.` : !t.$("p") || !t.text("p") ? "Now add a <p> with some text." : t.$("h1").contains(t.$("p")) ? "Close the heading with </h1> before the paragraph starts." : true,
    quiz: [
      { q: "What does HTML do?", a: ["Tells the browser what each part of the page is", "Saves data", "Makes colors"], why: "HTML is the structure. CSS is the style." },
      { q: "How many <code>&lt;h1&gt;</code> should a page have?", a: ["Usually one", "One for each paragraph", "None"], why: "It is the main title of the page." }]
  },
  {
    id: "web-2", title: "Lists and links", goal: "Make a list and a link that works",
    learn: ["<code>&lt;ul&gt;</code> holds a list, and each item is an <code>&lt;li&gt;</code>.", "<code>&lt;a&gt;</code> is a link. <code>href</code> says where it goes."],
    example: "<ul>\n  <li>Pandesal</li>\n  <li>Ensaymada</li>\n</ul>\n<a href=\"/menu\">See the menu</a>", result: "Two bullet points and a link",
    trace: [[1, "ul opens the list.", "", ""], [2, "Each li is one item.", "", "• Pandesal"], [3, "Another item.", "", "• Pandesal\n• Ensaymada"], [5, "The link shows the words between the tags. A click opens the address in href.", "goes to: /menu", "• Pandesal\n• Ensaymada\nSee the menu"]],
    warm: { code: "<a ___=\"/contact\">Contact us</a>", tiles: ["href", "link", "src"], why: "href is the address of the link." },
    task: "Make a list with <strong>three services</strong> of a clinic. Under it, add a link to <code>/book</code> that says <code>Book now</code>.",
    hint: "One ul with three li inside. After </ul>, write the a tag with href=\"/book\".",
    answer: "<ul>\n  <li>Cleaning</li>\n  <li>Braces</li>\n  <li>Checkup</li>\n</ul>\n<a href=\"/book\">Book now</a>",
    check: (t) => t.$$("ul > li").length !== 3 ? `Put three <li> items inside <ul>. I see ${t.$$("ul > li").length}.` : t.$$("li").some((x) => !x.textContent.trim()) ? "One of the items is empty." : !t.$("a") ? "The list is good! Now add the link." : t.$("a").getAttribute("href") !== "/book" ? "The link should go to /book. Use href=\"/book\"." : t.text("a") === "Book now" || "The link should say Book now.",
    quiz: [
      { q: "Where do you write the address of a link?", a: ["In <code>href</code>", "In <code>class</code>", "Between the tags"], why: "The text between the tags is only what people see." },
      { q: "What goes directly inside <code>&lt;ul&gt;</code>?", a: ["<code>&lt;li&gt;</code>", "<code>&lt;p&gt;</code>", "<code>&lt;h1&gt;</code>"], why: "Each item of a list is an li." }]
  },
  {
    id: "web-3", title: "A form people can use", goal: "Build a form that everyone can use",
    learn: ["<code>&lt;input&gt;</code> is a box to type in. It has no closing tag.", "Every input needs a <code>&lt;label&gt;</code>. The label's <code>for</code> matches the input's <code>id</code>, so a tap on the label also works, and screen readers can say it."],
    example: "<label for=\"email\">Your email</label>\n<input id=\"email\" type=\"email\">\n<button>Send</button>", result: "A label, a box and a button",
    trace: [[1, "The label says what to type. for=\"email\" points to the input.", "for: email", "Your email"], [2, "The id matches, so they belong together. type=\"email\" gives phones the right keyboard.", "for: email\nid: email", "Your email [      ]"], [3, "The button sends the form.", "", "Your email [      ] [Send]"]],
    warm: { code: "<label ___=\"age\">Age</label>\n<input id=\"age\">", tiles: ["for", "id", "name"], why: "for on the label matches id on the input." },
    task: "Make a booking form: a label <code>Full name</code> with a matching input, a label <code>Date</code> with an input of type <code>date</code>, and a <code>Book</code> button.",
    hint: "You need two pairs of label and input. Give each pair its own id, such as name and date.",
    answer: "<label for=\"name\">Full name</label>\n<input id=\"name\">\n<label for=\"date\">Date</label>\n<input id=\"date\" type=\"date\">\n<button>Book</button>",
    check: (t) => { const box = (w) => { const l = t.$$("label").find((x) => x.textContent.trim() === w); return l && l.control; }; return t.$$("input").length < 2 ? "Make two inputs." : !box("Full name") ? "The label Full name is not connected to an input. Make for and id the same." : !box("Date") ? "The label Date is not connected to an input. Make for and id the same." : box("Date").type !== "date" ? "Give the Date input type=\"date\"." : t.$("button") && t.text("button") === "Book" || "Add a button that says Book."; },
    quiz: [
      { q: "Why does an input need a label?", a: ["So everyone knows what to type, also with a screen reader", "To make the box bigger", "To save the data"], why: "Good forms work for everybody." },
      { q: "Which two must match?", a: ["<code>for</code> on the label and <code>id</code> on the input", "<code>type</code> and <code>name</code>", "<code>href</code> and <code>id</code>"], why: "That is how the browser connects them." }]
  },
  {
    id: "web-4", title: "Colors with CSS", goal: "Style one part of a page with a class",
    learn: ["<strong>CSS</strong> is the style of the page. In real projects it has its own file. Here it goes inside <code>&lt;style&gt;</code>.", "Give the element a <code>class</code>. In CSS, a dot means “the elements with this class”."],
    example: "<style>\n  .note {\n    color: white;\n    background: teal;\n  }\n</style>\n\n<p class=\"note\">Closed on Sunday</p>", result: "White text on teal",
    trace: [[8, "This paragraph has the class note.", "class: note", "Closed on Sunday"], [2, "The dot finds every element with that class.", ".note", "Closed on Sunday"], [3, "color changes the text.", "text: white", "Closed on Sunday"], [4, "background changes the color behind it.", "text: white\nbackground: teal", "White text on teal"]],
    warm: { code: "<style>\n  ___title { color: navy; }\n</style>\n<h1 class=\"title\">Hello</h1>", tiles: [".", "#", "class "], why: "A dot in CSS means a class." },
    task: "Give the button the class <code>primary</code>. Then make its background <code>navy</code> and its text <code>white</code>.",
    starter: "<style>\n\n</style>\n\n<button>Book now</button>\n", hint: "Write class=\"primary\" on the button, and .primary { } in the style part.",
    answer: "<style>\n  .primary {\n    background: navy;\n    color: white;\n  }\n</style>\n\n<button class=\"primary\">Book now</button>",
    check: (t) => { const b = t.$("button"); return !b ? "Keep the button." : !b.classList.contains("primary") ? "Add class=\"primary\" to the button." : t.css(b, "background-color") !== "rgb(0, 0, 128)" ? "The background is not navy yet." : t.css(b, "color") === "rgb(255, 255, 255)" || "The background is right. Now make the text white."; },
    quiz: [
      { q: "What does <code>.card { }</code> style?", a: ["Everything with <code>class=\"card\"</code>", "Everything with <code>id=\"card\"</code>", "The <code>&lt;card&gt;</code> tag"], why: "The dot means class." },
      { q: "Which one changes the text color?", a: ["<code>color</code>", "<code>background</code>", "<code>font</code>"], why: "background is the color behind the text." }]
  },
  {
    id: "web-5", title: "Space around things", goal: "Give a card room to breathe",
    learn: ["<code>padding</code> is the space <strong>inside</strong> a box. <code>margin</code> is the space <strong>outside</strong> it.", "Good space is a big part of why a page looks professional."],
    example: "<style>\n  .card {\n    padding: 24px;\n    margin: 16px;\n    border: 1px solid gray;\n  }\n</style>\n\n<div class=\"card\">Pandesal</div>", result: "Text in a box with space inside and outside",
    trace: [[5, "A border draws a line around the box, so we can see it.", "border: 1px", "[Pandesal]"], [3, "padding pushes the line away from the text.", "inside: 24px", "[   Pandesal   ]"], [4, "margin pushes other things away from the box.", "inside: 24px\noutside: 16px", "   [   Pandesal   ]   "]],
    warm: { code: ".box {\n  ___: 20px;\n}\n/* space inside the box */", tiles: ["padding", "margin", "border"], why: "padding is inside. margin is outside." },
    task: "Style <code>.card</code>: <strong>24px</strong> of space inside, <strong>12px</strong> round corners with <code>border-radius</code>, and a <code>1px solid lightgray</code> border.",
    starter: "<style>\n  .card {\n\n  }\n</style>\n\n<div class=\"card\">\n  <h2>Cleaning</h2>\n  <p>800 pesos</p>\n</div>\n", hint: "Three lines inside .card, each one ending with a semicolon.",
    answer: "<style>\n  .card {\n    padding: 24px;\n    border-radius: 12px;\n    border: 1px solid lightgray;\n  }\n</style>\n\n<div class=\"card\">\n  <h2>Cleaning</h2>\n  <p>800 pesos</p>\n</div>",
    check: (t) => { const c = t.$(".card"); return !c ? "Keep the div with the class card." : t.css(c, "padding-left") !== "24px" ? "The space inside should be 24px. Use padding." : t.css(c, "border-top-left-radius") !== "12px" ? "Make the corners round with border-radius: 12px." : t.css(c, "border-top-style") === "solid" || "Now add the border: 1px solid lightgray."; },
    quiz: [
      { q: "The text touches the edge of its box. What do you add?", a: ["<code>padding</code>", "<code>margin</code>", "<code>color</code>"], why: "padding is the space between the text and the edge." },
      { q: "Two boxes touch each other. What can you add?", a: ["<code>margin</code>", "<code>padding</code>", "<code>border-radius</code>"], why: "margin is the space outside a box." }]
  },
  {
    id: "web-6", title: "Side by side with flex", goal: "Put things in a row",
    learn: ["Normally, boxes go under each other. <code>display: flex</code> on the <strong>parent</strong> puts its children in a row.", "<code>gap</code> is the space between them."],
    example: "<style>\n  .row {\n    display: flex;\n    gap: 16px;\n  }\n</style>\n\n<div class=\"row\">\n  <div>Bread</div>\n  <div>Cake</div>\n</div>", result: "Bread and Cake next to each other",
    trace: [[8, "The parent holds two boxes.", "", "Bread\nCake"], [3, "flex goes on the parent, and the children line up in a row.", "parent: flex", "BreadCake"], [4, "gap puts space between them.", "parent: flex\ngap: 16px", "Bread   Cake"]],
    warm: { code: ".menu {\n  display: ___;\n}", tiles: ["flex", "row", "side"], why: "display: flex makes a row." },
    task: "Put the three services <strong>side by side</strong>, with <strong>20px</strong> between them.",
    starter: "<style>\n\n</style>\n\n<div class=\"services\">\n  <div>Cleaning</div>\n  <div>Braces</div>\n  <div>Checkup</div>\n</div>\n", hint: "Style the parent, .services, and not the small boxes.",
    answer: "<style>\n  .services {\n    display: flex;\n    gap: 20px;\n  }\n</style>\n\n<div class=\"services\">\n  <div>Cleaning</div>\n  <div>Braces</div>\n  <div>Checkup</div>\n</div>",
    check: (t) => { const k = t.$$(".services > div").map((x) => x.getBoundingClientRect()); return k.length !== 3 ? "Keep the three services." : k[0].top !== k[1].top ? "They are still under each other. Use display: flex on .services." : Math.round(k[1].left - k[0].right) === 20 || "They are in a row! Now add gap: 20px."; },
    quiz: [
      { q: "Where do you write <code>display: flex</code>?", a: ["On the parent", "On each child", "On the page title"], why: "The parent decides how its children line up." },
      { q: "What does <code>gap</code> do?", a: ["Adds space between the children", "Adds space inside each child", "Hides a child"], why: "It works only between them, not at the edges." }]
  },
  {
    id: "web-7", title: "Good on a phone", goal: "Make a page fit every screen",
    learn: ["Most people will open your page on a phone. <code>@media</code> gives other styles to small screens.", "<code>max-width: 600px</code> means: use this only when the screen is 600px wide or smaller."],
    example: "<style>\n  .row { display: flex; }\n\n  @media (max-width: 600px) {\n    .row { flex-direction: column; }\n  }\n</style>\n\n<div class=\"row\">\n  <div>Bread</div>\n  <div>Cake</div>\n</div>", result: "A row on a computer, a column on a phone",
    trace: [[2, "On every screen, start with a row.", "screen: 1200px", "Bread Cake"], [4, "On a phone, the screen is 600px or smaller, so this part turns on.", "screen: 375px", "Bread Cake"], [5, "column puts them under each other again.", "screen: 375px", "Bread\nCake"]],
    warm: { code: "@media (___: 600px) {\n  /* small screens only */\n}", tiles: ["max-width", "min-width", "width"], why: "max-width: 600px means up to 600px." },
    task: "The services are in a row. On screens of <strong>600px or smaller</strong>, put them <strong>under each other</strong>.",
    starter: "<style>\n  .services {\n    display: flex;\n    gap: 20px;\n  }\n\n</style>\n\n<div class=\"services\">\n  <div>Cleaning</div>\n  <div>Braces</div>\n  <div>Checkup</div>\n</div>\n", hint: "Add the @media part before </style>. Inside it, write .services again with flex-direction: column.",
    answer: "<style>\n  .services {\n    display: flex;\n    gap: 20px;\n  }\n\n  @media (max-width: 600px) {\n    .services {\n      flex-direction: column;\n    }\n  }\n</style>\n\n<div class=\"services\">\n  <div>Cleaning</div>\n  <div>Braces</div>\n  <div>Checkup</div>\n</div>",
    check: async (t) => { const row = () => { const k = t.$$(".services > div").map((x) => x.getBoundingClientRect().top); return k[0] === k[1]; }; await t.width(900); if (!row()) return "On a big screen, they should still be in a row."; await t.width(380); return !row() || "On a phone, they are still in a row. Check the @media part."; },
    quiz: [
      { q: "What is a responsive page?", a: ["A page that fits any screen size", "A page that loads fast", "A page that answers questions"], why: "The same page should work on a phone and on a computer." },
      { q: "When does <code>@media (max-width: 600px)</code> work?", a: ["On screens up to 600px wide", "On screens wider than 600px", "Only on printers"], why: "max is the biggest size it works for." }]
  },
  {
    id: "web-page", title: "Clinic home page", goal: "Build the front page of a clinic", project: true, mix: true, steps: P, uses: ["web-1", "web-3", "web-5", "web-6"],
    plan: ["Write the heading and a short text", "Add the services inside one parent", "Add the booking button", "Put the services in a row", "Give each service space and a border"],
    task: "A clinic has no website, so people keep calling to ask the same things. Build its first page: an <code>h1</code>, a paragraph, <strong>3 services</strong> with the class <code>service</code> <strong>side by side</strong>, and a button. Each service needs <strong>padding</strong> and a <strong>border</strong>.",
    hint: "Put the three .service boxes inside one parent, and give the parent display: flex.",
    answer: "<style>\n  .services { display: flex; gap: 16px; }\n  .service { padding: 20px; border: 1px solid lightgray; border-radius: 10px; }\n</style>\n\n<h1>Smile Clinic</h1>\n<p>Open Monday to Saturday, 9 to 5</p>\n<div class=\"services\">\n  <div class=\"service\">Cleaning: 800</div>\n  <div class=\"service\">Braces: 35,000</div>\n  <div class=\"service\">Checkup: 500</div>\n</div>\n<button>Book now</button>",
    check: (t) => { const s = t.$$(".service"); if (!t.$("h1") || !t.text("h1")) return "Add an h1 with the clinic's name."; if (!t.$("p") || !t.text("p")) return "Add a short paragraph under the heading."; if (s.length !== 3) return `Make 3 boxes with class="service". I see ${s.length}.`; const k = s.map((x) => x.getBoundingClientRect()); if (k[0].top !== k[1].top || k[1].top !== k[2].top) return "Put the services side by side. Use flex on their parent."; if (s.some((x) => parseFloat(t.css(x, "padding-left")) < 8)) return "Give each service some padding, at least 8px."; if (s.some((x) => t.css(x, "border-top-style") === "none")) return "Give each service a border."; return !!t.$("button") || "Add the booking button."; },
    explain: ["Why did you put the services inside one parent?", "flex goes on the parent and lines up its children. With one parent, I can put all services in a row, add the same space between them, and change the layout for phones in one place."]
  }
]);

// ---------- More JavaScript, needed for the backend ----------
add("js", "js", [
  {
    id: "js-loop", after: "js-11", title: "Go through a list", goal: "Add up a whole list with a loop",
    learn: ["<code>for (const x of list)</code> repeats its code one time for each item.", "Use it to build up one answer, like a total."],
    example: "let total = 0;\n\nfor (const fare of [13, 15, 20]) {\n  total = total + fare;\n}\n\nconsole.log(total);", result: "48",
    trace: [[1, "Start the total at 0.", "total: 0"], [4, "First fare: 13. The total becomes 13.", "fare: 13\ntotal: 13"], [4, "Next is 15. Now it is 28.", "fare: 15\ntotal: 28"], [4, "Last is 20. Now it is 48.", "fare: 20\ntotal: 48"], [7, "The loop is done, so show the total.", "total: 48", "48"]],
    warm: { code: "for (const rider ___ riders) {\n  console.log(rider);\n}", tiles: ["of", "in", "="], why: "for ... of gives you each item." },
    task: "Write a function <code>sum</code> that takes a list of orders like <code>{ item: \"Adobo\", price: 80 }</code> and returns the <strong>total price</strong>.",
    starter: "function sum(orders) {\n\n}\n\nconsole.log(sum([{ item: \"Adobo\", price: 80 }, { item: \"Turon\", price: 20 }]));\n", hint: "Start with let total = 0. In the loop, add order.price. Put return after the loop, not inside it.",
    answer: "function sum(orders) {\n  let total = 0;\n  for (const order of orders) {\n    total = total + order.price;\n  }\n  return total;\n}\n\nconsole.log(sum([{ item: \"Adobo\", price: 80 }, { item: \"Turon\", price: 20 }]));",
    check: `const a = sum([{ price: 80 }, { price: 20 }, { price: 5 }]);
      if (a === undefined) return "sum gives nothing back yet. Use return after the loop.";
      if (a === 80) return "It stops after the first order. Move return outside the loop.";
      if (a !== 105) return "For 80, 20 and 5, it gave " + a + ". It should be 105.";
      return sum([]) === 0 || "With no orders, the total should be 0.";`,
    quiz: [
      { q: "How many times does <code>for (const x of [1, 2, 3])</code> repeat?", a: ["3", "1", "6"], why: "One time for each item." },
      { q: "Where should <code>return total</code> be?", a: ["After the loop", "Inside the loop", "Before the loop"], why: "Inside the loop, the function would stop after the first item." }]
  },
  {
    id: "js-find", after: "js-loop", title: "Find one item", goal: "Get one thing from a list, safely",
    learn: ["<code>find</code> gives the <strong>first</strong> item that matches. <code>filter</code> gives a list.", "When nothing matches, <code>find</code> gives <code>undefined</code>. Always check for that, or your app can crash."],
    example: "const users = [{ id: 1, name: \"Ana\" }, { id: 2, name: \"Ben\" }];\n\nconst user = users.find((u) => u.id === 2);\nconsole.log(user.name);", result: "Ben",
    trace: [[1, "A list with two users.", "users: Ana (1), Ben (2)"], [3, "Ana's id is 1. No match, so keep looking.", "u: Ana"], [3, "Ben's id is 2. Found! find stops here.", "user: Ben"], [4, "Show the name.", "user: Ben", "Ben"]],
    warm: { code: "const dish = dishes.___((d) => d.id === 3);\n// dish is one object, not a list", tiles: ["find", "filter", "map"], why: "find gives one item." },
    task: "Write <code>priceOf(dishes, name)</code>. Return the price of that dish. If it is not in the list, return <code>\"Not found\"</code>.",
    starter: "function priceOf(dishes, name) {\n\n}\n\nconsole.log(priceOf([{ name: \"Adobo\", price: 80 }], \"Adobo\"));\n", hint: "Save the result of find first. Then ask: if (!dish) return \"Not found\".",
    answer: "function priceOf(dishes, name) {\n  const dish = dishes.find((d) => d.name === name);\n  if (!dish) {\n    return \"Not found\";\n  }\n  return dish.price;\n}\n\nconsole.log(priceOf([{ name: \"Adobo\", price: 80 }], \"Adobo\"));",
    check: `const list = [{ name: "Adobo", price: 80 }, { name: "Turon", price: 20 }];
      if (priceOf(list, "Turon") === undefined) return "It gives nothing back yet. Return the price.";
      if (priceOf(list, "Turon") !== 20) return "The price of Turon should be 20, but I got " + JSON.stringify(priceOf(list, "Turon")) + ".";
      let r; try { r = priceOf(list, "Pizza"); } catch (e) { return "It crashes when the dish is not in the list. Check if (!dish) first."; }
      return r === "Not found" || "For a dish that is not there, return Not found.";`,
    quiz: [
      { q: "What does <code>find</code> give when nothing matches?", a: ["<code>undefined</code>", "An empty list", "0"], why: "So check it before you use it." },
      { q: "You need all orders of one customer. Which one?", a: ["<code>filter</code>", "<code>find</code>", "<code>push</code>"], why: "find gives only the first match." }]
  },
  {
    id: "js-bug", after: "js-12", title: "Fix it: the wrong bill", goal: "Find and fix bugs in someone's code", mix: true, bug: true, steps: ["code", "quiz"], uses: ["js-5", "js-loop", "js-11"],
    task: "A customer is angry: the bill is wrong. The rule is: add up the prices, and take <strong>10% off</strong> when the total is <strong>500 or more</strong>. The code has <strong>3 bugs</strong>. Find them and fix them.",
    starter: "function bill(prices) {\n  let total = 1;\n  for (const price of prices) {\n    total = price;\n  }\n  if (total > 500) {\n    total = total * 0.9;\n  }\n  return total;\n}\n\nconsole.log(bill([100, 200]));   // should be 300\nconsole.log(bill([200, 300]));   // should be 450\n",
    hint: "Follow [100, 200] by hand, line by line. What is total at the start? What is it after each price? And what about exactly 500?",
    answer: "function bill(prices) {\n  let total = 0;\n  for (const price of prices) {\n    total = total + price;\n  }\n  if (total >= 500) {\n    total = total * 0.9;\n  }\n  return total;\n}\n\nconsole.log(bill([100, 200]));   // should be 300\nconsole.log(bill([200, 300]));   // should be 450",
    check: `const a = bill([100, 200]), b = bill([200, 300]), c = bill([1000]);
      if (a === 200) return "bill([100, 200]) gives only the last price. Look at the line inside the loop.";
      if (a === 301) return "Very close! It is 1 too much. Where does total start?";
      if (a !== 300) return "bill([100, 200]) gave " + a + ". It should be 300.";
      if (b === 500) return "Exactly 500 should get the discount too. Look at the if line.";
      if (b !== 450) return "bill([200, 300]) gave " + b + ". It should be 450.";
      return c === 900 || "bill([1000]) should be 900, but it gave " + c + ".";`
  }
]);

add("react", "react", [{
  id: "react-bug", after: "react-9", title: "Fix it: the frozen list", goal: "Find a bug that every React beginner meets", mix: true, bug: true, steps: ["code", "quiz"], uses: ["react-7", "react-5", "js-8"],
  task: "A click on Add should put a new rider in the list, but <strong>nothing changes</strong> on the page. Find out why, and fix it.",
  starter: "import { useState } from \"react\";\n\nfunction App() {\n  const [riders, setRiders] = useState([\"Ana\"]);\n\n  function addRider() {\n    riders.push(\"Ben\");\n    setRiders(riders);\n  }\n\n  return (\n    <div>\n      <button onClick={addRider}>Add</button>\n      <ul>\n        {riders.map((rider, index) => (\n          <li key={index}>{rider}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}\n",
  hint: "push changes the old list. React sees the same list, so it thinks nothing changed. Give it a new list with the three dots.",
  answer: "import { useState } from \"react\";\n\nfunction App() {\n  const [riders, setRiders] = useState([\"Ana\"]);\n\n  function addRider() {\n    setRiders([...riders, \"Ben\"]);\n  }\n\n  return (\n    <div>\n      <button onClick={addRider}>Add</button>\n      <ul>\n        {riders.map((rider, index) => (\n          <li key={index}>{rider}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}",
  check: async (t) => { const n = () => t.$$("li").length; if (n() !== 1) return "Start with only Ana in the list."; await t.click(t.$("button")); if (n() !== 2) return "I clicked Add, but the page still shows " + n() + " rider. React needs a new list."; await t.click(t.$("button")); return n() === 3 || "The second click did not work."; }
}]);

// ---------- Backend ----------
add("server", "js", [
  {
    id: "srv-1", lib: true, title: "Your first route", goal: "Make a server answer a request",
    learn: ["A <strong>server</strong> is a program that waits for requests and sends answers. The page in the browser is the <strong>frontend</strong>. The server is the <strong>backend</strong>.", "<code>GET</code> means “give me something”. This is Express, a popular tool for servers in Node.js.", "<code>await</code> means: wait for the answer, then continue."],
    example: "const app = express();\n\napp.get(\"/hours\", (req, res) => {\n  res.json({ open: 9, close: 17 });\n});\n\nconsole.log(await request(\"GET\", \"/hours\"));", result: "{\"status\":200,\"body\":{\"open\":9,\"close\":17}}",
    trace: [[1, "Make the server. It knows no addresses yet.", "routes: none"], [3, "Teach it one: when someone asks GET /hours, run this function. It is like a waiter waiting for an order.", "routes: GET /hours"], [7, "Someone asks for /hours. We wait for the answer.", "request: GET /hours"], [4, "res is the response, the answer. json sends data back.", "answer: { open: 9, close: 17 }"], [7, "Status 200 means everything is OK.", "status: 200", "{\"status\":200,\"body\":{\"open\":9,\"close\":17}}"]],
    warm: { code: "app.___(\"/menu\", (req, res) => {\n  res.json([\"Adobo\", \"Turon\"]);\n});", tiles: ["get", "give", "send"], why: "app.get answers GET requests." },
    task: "Make a route <code>GET /services</code> that answers with the list <code>[\"Cleaning\", \"Braces\"]</code>.",
    starter: "const app = express();\n\n\n\nconsole.log(await request(\"GET\", \"/services\"));\n", hint: "Copy the three lines of app.get. Change the address, and put the list inside res.json( ).",
    answer: "const app = express();\n\napp.get(\"/services\", (req, res) => {\n  res.json([\"Cleaning\", \"Braces\"]);\n});\n\nconsole.log(await request(\"GET\", \"/services\"));",
    check: async (t) => { const r = await t.request("GET", "/services"); return r.status === 404 ? "The server answers 404: it doesn't know /services yet. Add app.get." : JSON.stringify(r.body) === '["Cleaning","Braces"]' || "It answers, but with " + JSON.stringify(r.body) + "."; },
    quiz: [
      { q: "What is the backend?", a: ["The program on the server that answers requests", "The colors of the page", "The back button"], why: "The frontend is what people see. The backend works behind it." },
      { q: "What does status <code>200</code> mean?", a: ["OK, it worked", "Not found", "The server crashed"], why: "Codes that start with 2 mean success." }]
  },
  {
    id: "srv-2", lib: true, title: "One item, or 404", goal: "Answer correctly when something is missing",
    learn: ["<code>:id</code> in a route is a blank. The value comes in <code>req.params.id</code>. It is always text, so use <code>Number( )</code>.", "When there is nothing to give, answer with status <strong>404</strong>. Write <code>return</code>, so the function stops there."],
    example: "const app = express();\nconst pets = [{ id: 1, name: \"Bantay\" }];\n\napp.get(\"/pets/:id\", (req, res) => {\n  const pet = pets.find((p) => p.id === Number(req.params.id));\n  if (!pet) return res.status(404).json({ error: \"No such pet\" });\n  res.json(pet);\n});\n\nconsole.log(await request(\"GET\", \"/pets/1\"));\nconsole.log(await request(\"GET\", \"/pets/9\"));", result: "{\"status\":200,\"body\":{\"id\":1,\"name\":\"Bantay\"}}\n{\"status\":404,\"body\":{\"error\":\"No such pet\"}}",
    trace: [[10, "Someone asks for pet 1.", "GET /pets/1"], [5, "The blank :id is \"1\". Number makes it 1, and find looks for it.", "req.params.id: \"1\"\npet: Bantay"], [7, "Found, so send it.", "pet: Bantay", "{\"status\":200,\"body\":{\"id\":1,\"name\":\"Bantay\"}}"], [11, "Next: pet 9.", "GET /pets/9", "{\"status\":200,\"body\":{\"id\":1,\"name\":\"Bantay\"}}"], [6, "There is no pet 9. Answer 404 and stop.", "pet: undefined", "{\"status\":200,\"body\":{\"id\":1,\"name\":\"Bantay\"}}\n{\"status\":404,\"body\":{\"error\":\"No such pet\"}}"]],
    warm: { code: "app.get(\"/users/:id\", (req, res) => {\n  const id = Number(req.___.id);\n});", tiles: ["params", "body", "status"], why: "params holds the blanks from the address." },
    task: "Finish <code>GET /doctors/:id</code>. Send the doctor. If there is no such doctor, answer <strong>404</strong> with <code>{ error: \"Not found\" }</code>.",
    starter: "const app = express();\nconst doctors = [{ id: 1, name: \"Dr. Cruz\" }, { id: 2, name: \"Dr. Reyes\" }];\n\napp.get(\"/doctors/:id\", (req, res) => {\n\n});\n\nconsole.log(await request(\"GET\", \"/doctors/2\"));\nconsole.log(await request(\"GET\", \"/doctors/99\"));\n", hint: "Three lines, like in the example: find it, answer 404 if it is missing, then send it.",
    answer: "const app = express();\nconst doctors = [{ id: 1, name: \"Dr. Cruz\" }, { id: 2, name: \"Dr. Reyes\" }];\n\napp.get(\"/doctors/:id\", (req, res) => {\n  const doctor = doctors.find((d) => d.id === Number(req.params.id));\n  if (!doctor) return res.status(404).json({ error: \"Not found\" });\n  res.json(doctor);\n});\n\nconsole.log(await request(\"GET\", \"/doctors/2\"));\nconsole.log(await request(\"GET\", \"/doctors/99\"));",
    check: async (t) => { const a = await t.request("GET", "/doctors/1"), b = await t.request("GET", "/doctors/50"); return !a.body || a.body.name !== "Dr. Cruz" ? "GET /doctors/1 should send Dr. Cruz. I got " + JSON.stringify(a.body) + "." : b.status !== 404 ? "Doctor 50 doesn't exist, so the status should be 404. I got " + b.status + "." : b.body && b.body.error === "Not found" || "The 404 answer should be { error: \"Not found\" }."; },
    quiz: [
      { q: "What does <code>404</code> mean?", a: ["Not found", "OK", "Not allowed"], why: "The server works, but that thing isn't there." },
      { q: "Why <code>Number(req.params.id)</code>?", a: ["Because the address gives text", "To make it bigger", "To hide the id"], why: "\"1\" and 1 are not the same with ===." }]
  },
  {
    id: "srv-3", lib: true, title: "POST: save something new", goal: "Receive data and save it",
    learn: ["<code>POST</code> means “here is something new, save it”. The data comes in <code>req.body</code>.", "After saving, answer with <strong>201</strong>, which means “created”.", "Remember it like this: GET reads, POST creates, PUT or PATCH changes, DELETE removes."],
    example: "const app = express();\nconst pets = [];\n\napp.post(\"/pets\", (req, res) => {\n  const pet = { id: pets.length + 1, name: req.body.name };\n  pets.push(pet);\n  res.status(201).json(pet);\n});\n\nconsole.log(await request(\"POST\", \"/pets\", { name: \"Muning\" }));", result: "{\"status\":201,\"body\":{\"id\":1,\"name\":\"Muning\"}}",
    trace: [[10, "Someone sends a new pet. The third value is the data they send.", "POST /pets\nbody: { name: \"Muning\" }"], [5, "Read the name from req.body, and give the pet an id.", "pet: { id: 1, name: \"Muning\" }"], [6, "Save it in the list.", "pets: [Muning]"], [7, "201 means created. We send the new pet back, so the page knows its id.", "pets: [Muning]", "{\"status\":201,\"body\":{\"id\":1,\"name\":\"Muning\"}}"]],
    warm: { code: "app.post(\"/orders\", (req, res) => {\n  const item = req.___.item;\n  res.status(201).json({ item });\n});", tiles: ["body", "params", "json"], why: "The data that someone sends is in req.body." },
    task: "Make <code>POST /bookings</code>. Save a booking with an <code>id</code> and the <code>name</code> from the body. Answer <strong>201</strong> with the new booking.",
    starter: "const app = express();\nconst bookings = [];\n\napp.get(\"/bookings\", (req, res) => {\n  res.json(bookings);\n});\n\n\n\nconsole.log(await request(\"POST\", \"/bookings\", { name: \"Lea\" }));\nconsole.log(await request(\"GET\", \"/bookings\"));\n", hint: "It is the same shape as the pets example. The id can be bookings.length + 1.",
    answer: "const app = express();\nconst bookings = [];\n\napp.get(\"/bookings\", (req, res) => {\n  res.json(bookings);\n});\n\napp.post(\"/bookings\", (req, res) => {\n  const booking = { id: bookings.length + 1, name: req.body.name };\n  bookings.push(booking);\n  res.status(201).json(booking);\n});\n\nconsole.log(await request(\"POST\", \"/bookings\", { name: \"Lea\" }));\nconsole.log(await request(\"GET\", \"/bookings\"));",
    check: async (t) => { const before = (await t.request("GET", "/bookings")).body.length, r = await t.request("POST", "/bookings", { name: "Marco" }), all = (await t.request("GET", "/bookings")).body; return r.status === 404 ? "There is no POST /bookings yet. Use app.post." : r.status !== 201 ? "It should answer 201, but I got " + r.status + "." : all.length !== before + 1 ? "The booking was not saved. Use push." : !r.body || r.body.name !== "Marco" ? "Send the new booking back with res.json." : !!r.body.id || "Give the booking an id."; },
    quiz: [
      { q: "A page sends a sign-up form. Which request is it?", a: ["<code>POST</code>", "<code>GET</code>", "<code>DELETE</code>"], why: "It creates something new." },
      { q: "Where is the data of a POST request?", a: ["<code>req.body</code>", "<code>req.params</code>", "<code>res.json</code>"], why: "params are from the address. body is the data." }]
  },
  {
    id: "srv-4", lib: true, title: "Never trust the input", goal: "Refuse bad data before you save it",
    learn: ["People make mistakes, and some try to break things. The server must check everything, even when the page already did.", "Bad data gets status <strong>400</strong>, with a message that helps the person fix it."],
    example: "const app = express();\n\napp.post(\"/pets\", (req, res) => {\n  if (!req.body.name) {\n    return res.status(400).json({ error: \"Name is required\" });\n  }\n  res.status(201).json({ name: req.body.name });\n});\n\nconsole.log(await request(\"POST\", \"/pets\", {}));", result: "{\"status\":400,\"body\":{\"error\":\"Name is required\"}}",
    trace: [[10, "Someone sends an empty body.", "body: { }"], [4, "There is no name, so !req.body.name is true.", "req.body.name: undefined"], [5, "Answer 400 with a helpful message. return stops here, so nothing is saved.", "status: 400", "{\"status\":400,\"body\":{\"error\":\"Name is required\"}}"]],
    warm: { code: "if (!req.body.email) {\n  ___ res.status(400).json({ error: \"Email is required\" });\n}", tiles: ["return", "const", "await"], why: "Without return, the code continues and saves the bad data." },
    task: "Finish <code>POST /bookings</code>. Answer <strong>400</strong> when there is no <code>name</code>, and also when <code>seats</code> is less than 1. Good data gets <strong>201</strong>.",
    starter: "const app = express();\n\napp.post(\"/bookings\", (req, res) => {\n\n  res.status(201).json(req.body);\n});\n\nconsole.log(await request(\"POST\", \"/bookings\", { name: \"Lea\", seats: 0 }));\n", hint: "You can use two ifs, one after the other. Each one returns a 400 answer with its own message.",
    answer: "const app = express();\n\napp.post(\"/bookings\", (req, res) => {\n  if (!req.body.name) {\n    return res.status(400).json({ error: \"Name is required\" });\n  }\n  if (!(req.body.seats >= 1)) {\n    return res.status(400).json({ error: \"Book at least 1 seat\" });\n  }\n  res.status(201).json(req.body);\n});\n\nconsole.log(await request(\"POST\", \"/bookings\", { name: \"Lea\", seats: 0 }));",
    check: async (t) => { const post = (b) => t.request("POST", "/bookings", b), a = await post({ seats: 2 }), b = await post({ name: "Lea", seats: 0 }), c = await post({ name: "Lea", seats: 1 }); return a.status !== 400 ? "A booking without a name should get 400, but I got " + a.status + "." : b.status !== 400 ? "0 seats should get 400, but I got " + b.status + "." : c.status !== 201 ? "Lea with 1 seat is good data. It should get 201, but I got " + c.status + "." : !!(a.body && a.body.error) || "Add a message, such as { error: \"Name is required\" }."; },
    quiz: [
      { q: "The page already checks the form. Must the server check too?", a: ["Yes, always", "No, once is enough", "Only on phones"], why: "Anyone can send a request without your page." },
      { q: "Which status means “your data is wrong”?", a: ["400", "500", "201"], why: "4xx: the request has a problem. 5xx: the server has a problem." }]
  },
  {
    id: "srv-5", lib: true, title: "PUT and DELETE", goal: "Change and remove data with an API",
    learn: ["<code>PUT</code> replaces something. <code>PATCH</code> changes only a part of it. <code>DELETE</code> removes it. All three need to know which one, so the address has the id.", "Together they are called <strong>CRUD</strong>: create, read, update, delete. Most apps are CRUD."],
    example: "const app = express();\nlet pets = [{ id: 1, name: \"Bantay\" }, { id: 2, name: \"Muning\" }];\n\napp.delete(\"/pets/:id\", (req, res) => {\n  pets = pets.filter((p) => p.id !== Number(req.params.id));\n  res.json({ left: pets.length });\n});\n\nconsole.log(await request(\"DELETE\", \"/pets/1\"));", result: "{\"status\":200,\"body\":{\"left\":1}}",
    trace: [[9, "Someone asks to remove pet 1.", "DELETE /pets/1\npets: Bantay, Muning"], [5, "Keep every pet whose id is NOT 1.", "pets: Muning"], [6, "Tell them how many are left.", "pets: Muning", "{\"status\":200,\"body\":{\"left\":1}}"]],
    warm: { code: "// Change the phone number of user 7\n___ /users/7", tiles: ["PATCH", "GET", "POST"], why: "PATCH changes a part of something that already exists." },
    task: "Add <code>PATCH /tasks/:id</code>: find the task and set <code>done</code> to the value in the body, then send the task. Unknown ids get <strong>404</strong>.",
    starter: "const app = express();\nconst tasks = [{ id: 1, title: \"Study\", done: false }];\n\n\n\nconsole.log(await request(\"PATCH\", \"/tasks/1\", { done: true }));\n", hint: "First find it, as in GET /doctors/:id. Then write task.done = req.body.done;",
    answer: "const app = express();\nconst tasks = [{ id: 1, title: \"Study\", done: false }];\n\napp.patch(\"/tasks/:id\", (req, res) => {\n  const task = tasks.find((x) => x.id === Number(req.params.id));\n  if (!task) return res.status(404).json({ error: \"Not found\" });\n  task.done = req.body.done;\n  res.json(task);\n});\n\nconsole.log(await request(\"PATCH\", \"/tasks/1\", { done: true }));",
    check: async (t) => { const a = await t.request("PATCH", "/tasks/1", { done: true }), b = await t.request("PATCH", "/tasks/1", { done: false }), c = await t.request("PATCH", "/tasks/77", { done: true }); return a.status !== 200 ? "PATCH /tasks/1 gave status " + a.status + ". Use app.patch." : a.body.done !== true ? "done should become true." : b.body.done !== false ? "Use the value from req.body.done, so it can also go back to false." : a.body.title !== "Study" ? "Keep the title. PATCH changes only one part." : c.status === 404 || "Task 77 doesn't exist, so the answer should be 404."; },
    quiz: [
      { q: "What does CRUD mean?", a: ["Create, read, update, delete", "Copy, run, undo, download", "Code, review, upload, deploy"], why: "In HTTP: POST, GET, PUT or PATCH, DELETE." },
      { q: "Which request should never change data?", a: ["<code>GET</code>", "<code>POST</code>", "<code>PATCH</code>"], why: "GET only reads, so it is safe to repeat." }]
  },
  {
    id: "srv-mix1", lib: true, title: "Checkpoint: API with a database", goal: "Connect routes, checks and SQL", needs: ["sql"], mix: true, steps: C, uses: ["srv-1", "srv-3", "srv-4", "mix-2"], seed: DISHES,
    plan: ["Make the server", "Answer GET with all the dishes", "On POST, check the data and answer 400 if it is bad", "Save the good data with INSERT", "Answer 201"],
    task: "A carinderia wants its menu in an app. Make <code>GET /dishes</code> (all dishes from the database) and <code>POST /dishes</code> (saves <code>name</code> and <code>price</code>, answers <strong>201</strong>). Without a name, or with a price under 1, answer <strong>400</strong> and save nothing.",
    hint: "GET is one line: res.json(db(\"SELECT * FROM dishes\")). In POST, use ? for both values.",
    answer: "const app = express();\n\napp.get(\"/dishes\", (req, res) => {\n  res.json(db(\"SELECT * FROM dishes\"));\n});\n\napp.post(\"/dishes\", (req, res) => {\n  const { name, price } = req.body;\n  if (!name || !(price >= 1)) {\n    return res.status(400).json({ error: \"Name and price are required\" });\n  }\n  db(\"INSERT INTO dishes (name, price) VALUES (?, ?)\", [name, price]);\n  res.status(201).json({ name, price });\n});",
    check: async (t) => { const n = () => t.db("SELECT id FROM dishes").length, g = await t.request("GET", "/dishes"), start = n(); if (!Array.isArray(g.body) || g.body.length !== start) return "GET /dishes should send all the dishes from the database."; const p = await t.request("POST", "/dishes", { name: "Lola's Pancit", price: 70 }); if (p.status !== 201) return "Good data should get 201, but I got " + p.status + "."; if (n() !== start + 1) return "The dish was not saved in the database."; const a = await t.request("POST", "/dishes", { price: 50 }), b = await t.request("POST", "/dishes", { name: "Free", price: 0 }); return a.status !== 400 ? "A dish without a name should get 400." : b.status !== 400 ? "A price of 0 should get 400." : n() === start + 1 || "Bad data was saved. Use return with the 400 answer."; }
  },
  {
    id: "srv-6", lib: true, title: "MVC: who does what", goal: "Organize code the way teams do", needs: ["sql"], seed: STOPS, exampleSeed: STOPS,
    learn: ["When everything is in one file, it gets messy. <strong>MVC</strong> splits the work into three:", "<strong>Model</strong>: talks to the database. <strong>View</strong>: what people see (your React page). <strong>Controller</strong>: takes the request, asks the model, and sends the answer.", "Think of a carinderia. The kitchen is the model, the table is the view, and the waiter is the controller."],
    example: "const app = express();\n\n// Model\nconst Stop = {\n  all: () => db(\"SELECT name FROM stops\")\n};\n\n// Controller\nfunction listStops(req, res) {\n  res.json(Stop.all());\n}\n\napp.get(\"/stops\", listStops);\nconsole.log(await request(\"GET\", \"/stops\"));", result: "{\"status\":200,\"body\":[{\"name\":\"Imus\"},{\"name\":\"Bacoor\"}]}",
    trace: [[14, "A request comes in from the page, which is the view.", "GET /stops"], [13, "The route sends it to the controller.", "controller: listStops"], [10, "The controller doesn't write SQL. It asks the model.", "controller asks: Stop.all()"], [5, "Only the model talks to the database.", "rows: Imus, Bacoor"], [10, "The controller sends the rows as the answer. Each part has one job.", "", "{\"status\":200,\"body\":[{\"name\":\"Imus\"},{\"name\":\"Bacoor\"}]}"]],
    warm: { code: "// Which part should have this line?\ndb(\"SELECT * FROM users\")\n// ___", tiles: ["Model", "View", "Controller"], why: "The model is the only part that talks to the database." },
    task: "Finish the model with <code>create(name)</code>, and the controller <code>addStop</code>. The controller must <strong>use the model</strong> and answer <strong>201</strong>. No SQL in the controller.",
    starter: "const app = express();\n\n// Model\nconst Stop = {\n  all: () => db(\"SELECT * FROM stops\"),\n\n};\n\n// Controller\nfunction addStop(req, res) {\n\n}\n\napp.post(\"/stops\", addStop);\nconsole.log(await request(\"POST\", \"/stops\", { name: \"Dasma\" }));\n", hint: "In the model: create: (name) => db(\"INSERT INTO stops (name) VALUES (?)\", [name]). In the controller: Stop.create(req.body.name).",
    answer: "const app = express();\n\n// Model\nconst Stop = {\n  all: () => db(\"SELECT * FROM stops\"),\n  create: (name) => db(\"INSERT INTO stops (name) VALUES (?)\", [name])\n};\n\n// Controller\nfunction addStop(req, res) {\n  Stop.create(req.body.name);\n  res.status(201).json({ name: req.body.name });\n}\n\napp.post(\"/stops\", addStop);\nconsole.log(await request(\"POST\", \"/stops\", { name: \"Dasma\" }));",
    pick: ["Stop", "addStop"],
    check: async (t) => { const { Stop, addStop } = t.pick; if (!Stop || typeof Stop.create !== "function") return "Add create to the Stop model."; const n = () => t.db("SELECT id FROM stops").length, a = n(); Stop.create("Silang"); if (n() !== a + 1) return "Stop.create should save the name in the stops table."; if (/\bdb\s*\(/.test(String(addStop))) return "The controller has SQL in it. Move that to the model."; const r = await t.request("POST", "/stops", { name: "Tagaytay" }); if (r.status !== 201) return "POST /stops should answer 201, but I got " + r.status + "."; return n() === a + 2 || "The controller should call Stop.create."; },
    quiz: [
      { q: "In MVC, which part talks to the database?", a: ["Model", "View", "Controller"], why: "The model keeps all the data work in one place." },
      { q: "Why do teams use MVC?", a: ["Each part has one job, so code is easier to change and test", "It makes the internet faster", "It is needed for colors"], why: "You can change the page without touching the database code." }]
  },
  {
    id: "srv-7", lib: true, title: "The page calls the server", goal: "Get and send data with fetch",
    setup: "{ const app = express(); const list = [{ id: 1, name: \"Cleaning\" }, { id: 2, name: \"Braces\" }]; app.get(\"/services\", (req, res) => res.json(list)); app.post(\"/bookings\", (req, res) => req.body.name ? res.status(201).json({ id: 7, name: req.body.name }) : res.status(400).json({ error: \"Name is required\" })); }",
    learn: ["<code>fetch</code> sends a request from the page to the server. The answer needs time, so use <code>await</code>, and mark the function with <code>async</code>.", "To send data, give the <code>method</code>, and turn the data into text with <code>JSON.stringify</code>.", "<code>response.ok</code> is true when the status starts with 2."],
    example: "async function loadServices() {\n  const response = await fetch(\"/services\");\n  const services = await response.json();\n  return services.map((s) => s.name);\n}\n\nconsole.log(await loadServices());", result: "[\"Cleaning\",\"Braces\"]",
    trace: [[7, "Start the function, and wait until it is done.", ""], [2, "Send a GET request. await waits for the server.", "waiting for /services ..."], [3, "The answer arrives as text. json() turns it into a list. This also takes a moment.", "services: [{ id: 1, ... }, { id: 2, ... }]"], [4, "Now it is normal JavaScript.", "names: Cleaning, Braces", "[\"Cleaning\",\"Braces\"]"]],
    warm: { code: "const response = ___ fetch(\"/users\");", tiles: ["await", "return", "const"], why: "Without await, you get a promise and not the answer." },
    task: "Write <code>book(name)</code>. It sends <code>POST /bookings</code> with the name. If it works, return <code>\"Booked!\"</code>. If not, return the <strong>error message</strong> from the server.",
    starter: "async function book(name) {\n  const response = await fetch(\"/bookings\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ name: name })\n  });\n\n}\n\nconsole.log(await book(\"Lea\"));\nconsole.log(await book(\"\"));\n", hint: "Read the answer first: const data = await response.json(). If response.ok, return \"Booked!\". If not, return data.error.",
    answer: "async function book(name) {\n  const response = await fetch(\"/bookings\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ name: name })\n  });\n  const data = await response.json();\n  if (response.ok) {\n    return \"Booked!\";\n  }\n  return data.error;\n}\n\nconsole.log(await book(\"Lea\"));\nconsole.log(await book(\"\"));",
    pick: ["book"],
    check: async (t) => { const a = await t.pick.book("Marco"), b = await t.pick.book(""); return a === undefined ? "book gives nothing back yet. Return Booked! when it works." : a !== "Booked!" ? "With a name, it should return Booked!, but I got " + JSON.stringify(a) + "." : b === "Booked!" ? "An empty name is refused by the server, but you still say Booked!. Check response.ok." : b === "Name is required" || "Return the error message from the server. I got " + JSON.stringify(b) + "."; },
    quiz: [
      { q: "What does <code>await</code> do?", a: ["Waits for a slow answer before the next line", "Makes the server faster", "Stops the page forever"], why: "The rest of the page still works while it waits." },
      { q: "The status is 400. What is <code>response.ok</code>?", a: ["false", "true", "400"], why: "ok is true only for 200 to 299." }]
  },
  {
    id: "srv-8", kind: "react", title: "React loads data", goal: "Fill a page with data from an API", needs: ["react"],
    setup: "{ const app = express(); const list = [{ id: 1, name: \"Lea\" }, { id: 2, name: \"Marco\" }]; app.get(\"/bookings\", (req, res) => res.json(list)); app.get(\"/services\", (req, res) => res.json([{ id: 1, name: \"Cleaning\" }, { id: 2, name: \"Braces\" }, { id: 3, name: \"Checkup\" }])); }",
    learn: ["When a page opens, it often needs data from the server. <code>useEffect</code> runs code <strong>after</strong> the page is drawn.", "The empty list <code>[]</code> at the end means: run it only one time. Without it, it would load again and again.", "While you wait, show something, like Loading."],
    example: "import { useState, useEffect } from \"react\";\n\nfunction App() {\n  const [bookings, setBookings] = useState([]);\n\n  useEffect(() => {\n    fetch(\"/bookings\")\n      .then((response) => response.json())\n      .then((data) => setBookings(data));\n  }, []);\n\n  return (\n    <ul>\n      {bookings.map((b) => (\n        <li key={b.id}>{b.name}</li>\n      ))}\n    </ul>\n  );\n}", result: "• Lea\n• Marco",
    trace: [[4, "Start with an empty list.", "bookings: []"], [13, "Draw the page. The list is still empty.", "bookings: []", "(empty list)"], [7, "Now the effect runs, and asks the server.", "waiting for /bookings ...", "(empty list)"], [9, "The data arrives. then means: when it is ready, do this. The state changes.", "bookings: Lea, Marco", "(empty list)"], [14, "New state, so React draws again.", "bookings: Lea, Marco", "• Lea\n• Marco"]],
    warm: { code: "useEffect(() => {\n  loadData();\n}, ___);\n// Run only one time", tiles: ["[]", "{}", "0"], why: "An empty list means: only after the first draw." },
    task: "Load <code>/services</code> when the page opens, and show the names in a list. While there is no data yet, show <code>&lt;p&gt;Loading...&lt;/p&gt;</code>.",
    starter: "import { useState, useEffect } from \"react\";\n\nfunction App() {\n  const [services, setServices] = useState([]);\n\n\n\n  return (\n    <div>\n\n    </div>\n  );\n}\n", hint: "For the message: {services.length === 0 && <p>Loading...</p>}. The useEffect part is the same as in the example.",
    answer: "import { useState, useEffect } from \"react\";\n\nfunction App() {\n  const [services, setServices] = useState([]);\n\n  useEffect(() => {\n    fetch(\"/services\")\n      .then((response) => response.json())\n      .then((data) => setServices(data));\n  }, []);\n\n  return (\n    <div>\n      {services.length === 0 && <p>Loading...</p>}\n      <ul>\n        {services.map((service) => (\n          <li key={service.id}>{service.name}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}",
    check: async (t) => { const li = t.$$("li").map((x) => x.textContent.trim()); if (JSON.stringify(li) !== '["Cleaning","Braces","Checkup"]') return li.length ? "The list shows " + li.join(", ") + ". Show the name of each service." : "No services on the page yet. Load them with fetch inside useEffect."; if (t.calls() > 1) return `The page asked the server ${t.calls()} times. Add [] at the end of useEffect.`; if (/Loading/.test(t.host.textContent)) return "The data is here, but Loading is still on the page."; return /Loading/.test(t.source) || "Show Loading... while the list is empty."; },
    quiz: [
      { q: "What happens when you forget <code>[]</code> in this useEffect?", a: ["It loads again after every draw", "It never loads", "The page has no colors"], why: "Each load changes the state, which draws again, which loads again." },
      { q: "Why show “Loading”?", a: ["The server needs time, and people should know that", "React needs it", "To hide a bug"], why: "An empty page looks broken." }]
  },
  {
    id: "srv-9", lib: true, title: "When things break", goal: "Keep the server alive when something fails",
    setup: "const payment = { charge: async (amount) => { if (amount > 1000) throw new Error(\"Bank is offline\"); return { paid: amount }; } };",
    learn: ["Other systems fail: a bank, an email service, the internet. <code>try</code> runs the code. If it fails, <code>catch</code> takes over.", "Answer <strong>500</strong> when your side has a problem. Write the real error in your own log, and show people a simple message."],
    example: "try {\n  const result = await payment.charge(5000);\n  console.log(result.paid);\n} catch (error) {\n  console.log(\"Sorry, try again later\");\n}", result: "Sorry, try again later",
    trace: [[2, "Try to charge 5000 pesos.", "waiting for the bank ..."], [2, "The bank is offline, so it throws an error. The next line is skipped.", "error: Bank is offline"], [4, "catch takes over, and the program doesn't crash.", "error: Bank is offline"], [5, "The person sees a friendly message.", "", "Sorry, try again later"]],
    warm: { code: "try {\n  await sendEmail();\n} ___ (error) {\n  console.log(\"Email failed\");\n}", tiles: ["catch", "else", "finally"], why: "catch runs only when something in try fails." },
    task: "Finish <code>POST /pay</code>. Charge <code>req.body.amount</code>. If it works, send the result. If it fails, answer <strong>500</strong> with <code>{ error: \"Payment failed\" }</code>.",
    starter: "const app = express();\n\napp.post(\"/pay\", async (req, res) => {\n\n});\n\nconsole.log(await request(\"POST\", \"/pay\", { amount: 300 }));\nconsole.log(await request(\"POST\", \"/pay\", { amount: 9000 }));\n", hint: "In try: const result = await payment.charge(req.body.amount), then res.json(result). In catch: the 500 answer.",
    answer: "const app = express();\n\napp.post(\"/pay\", async (req, res) => {\n  try {\n    const result = await payment.charge(req.body.amount);\n    res.json(result);\n  } catch (error) {\n    console.log(error.message);\n    res.status(500).json({ error: \"Payment failed\" });\n  }\n});\n\nconsole.log(await request(\"POST\", \"/pay\", { amount: 300 }));\nconsole.log(await request(\"POST\", \"/pay\", { amount: 9000 }));",
    check: async (t) => { const a = await t.request("POST", "/pay", { amount: 100 }), b = await t.request("POST", "/pay", { amount: 2000 }); return !a.body || a.body.paid !== 100 ? "A good payment should send { paid: 100 }. Did you use await?" : b.status !== 500 ? "A failed payment should get 500, but I got " + b.status + "." : /Bank/.test(JSON.stringify(b.body)) ? "Don't show the real error to people. Say Payment failed." : !!(b.body && b.body.error) || "Add a message: { error: \"Payment failed\" }."; },
    quiz: [
      { q: "What is the difference between 400 and 500?", a: ["400: the request is wrong. 500: the server failed", "400 is faster", "They are the same"], why: "It tells you who must fix the problem." },
      { q: "Why hide the real error from people?", a: ["It can show secrets about your system", "It is too long", "Errors are not allowed"], why: "Keep details in your log, where only you can read them." }]
  },
  {
    id: "srv-10", lib: true, title: "Passwords", goal: "Save passwords the safe way",
    learn: ["<strong>Never</strong> save a real password. If someone steals the database, they get everything.", "<code>hash</code> turns a password into a code that can't be turned back. At login, <code>compare</code> checks if the typed password matches the code.", "In real projects, a library such as bcrypt or argon2 does this, or a service like Supabase."],
    example: "const saved = await hash(\"mango123\");\nconsole.log(saved === \"mango123\");\nconsole.log(await compare(\"mango123\", saved));\nconsole.log(await compare(\"banana\", saved));", result: "false\ntrue\nfalse",
    trace: [[1, "hash makes a code from the password. Only this code is saved.", "saved: $h$k3x9..."], [2, "The saved code is not the password.", "saved: $h$k3x9...", "false"], [3, "The right password matches.", "saved: $h$k3x9...", "false\ntrue"], [4, "A wrong one does not.", "saved: $h$k3x9...", "false\ntrue\nfalse"]],
    warm: { code: "// Save a new user\nusers.push({ email, password: await ___(password) });", tiles: ["hash", "compare", "String"], why: "hash before you save. compare when they log in." },
    task: "Finish <code>signUp</code> so it saves only the <strong>hash</strong>. Then write <code>login</code>: return <code>true</code> for the right password, and <code>false</code> for a wrong password or an unknown email.",
    starter: "const users = [];\n\nasync function signUp(email, password) {\n  users.push({ email: email, password: password });\n}\n\nasync function login(email, password) {\n\n}\n\nawait signUp(\"lea@example.com\", \"mango123\");\nconsole.log(await login(\"lea@example.com\", \"mango123\"));\n", hint: "In login: find the user by email. If there is no user, return false. Then return await compare(password, user.password).",
    answer: "const users = [];\n\nasync function signUp(email, password) {\n  users.push({ email: email, password: await hash(password) });\n}\n\nasync function login(email, password) {\n  const user = users.find((u) => u.email === email);\n  if (!user) {\n    return false;\n  }\n  return await compare(password, user.password);\n}\n\nawait signUp(\"lea@example.com\", \"mango123\");\nconsole.log(await login(\"lea@example.com\", \"mango123\"));",
    pick: ["users", "signUp", "login"],
    check: async (t) => { const { users, signUp, login } = t.pick; await signUp("test@example.com", "secret99"); if (JSON.stringify(users).includes("secret99")) return "The real password is in the list! Save await hash(password)."; if (await login("test@example.com", "secret99") !== true) return "The right password should give true."; if (await login("test@example.com", "wrong") !== false) return "A wrong password should give false."; let r; try { r = await login("nobody@example.com", "x"); } catch (e) { return "It crashes for an unknown email. Check if (!user) first."; } return r === false || "An unknown email should give false."; },
    quiz: [
      { q: "How should you save a password?", a: ["As a hash", "As normal text", "In the page's code"], why: "A hash can't be turned back into the password." },
      { q: "How do you check a password at login?", a: ["Compare it with the saved hash", "Turn the hash back into text", "Ask the person twice"], why: "Nobody can turn the hash back, not even you." }]
  },
  {
    id: "srv-11", lib: true, title: "Guard your routes", goal: "Let only the right people in",
    learn: ["Some routes are only for people who are signed in. A <strong>middleware</strong> is a guard that runs <strong>before</strong> the route. It calls <code>next()</code> to let the request pass.", "<strong>401</strong> means “I don't know who you are”. <strong>403</strong> means “I know you, but you can't do this”.", "Who are you? is <strong>authentication</strong>. What can you do? is <strong>authorization</strong>."],
    example: "const app = express();\n\nfunction guard(req, res, next) {\n  if (req.headers.token !== \"abc\") {\n    return res.status(401).json({ error: \"Sign in first\" });\n  }\n  next();\n}\n\napp.get(\"/secret\", guard, (req, res) => res.json(\"Welcome\"));\n\nconsole.log(await request(\"GET\", \"/secret\"));\nconsole.log(await request(\"GET\", \"/secret\", {}, { token: \"abc\" }));", result: "{\"status\":401,\"body\":{\"error\":\"Sign in first\"}}\n{\"status\":200,\"body\":\"Welcome\"}",
    trace: [[12, "A request without a token.", "token: none"], [4, "The guard runs first. The token is wrong.", "token: none"], [5, "Answer 401. The route never runs.", "", "{\"status\":401,\"body\":{\"error\":\"Sign in first\"}}"], [13, "Now with the right token.", "token: abc", "{\"status\":401,\"body\":{\"error\":\"Sign in first\"}}"], [7, "The guard calls next(), so the request continues to the route.", "token: abc", "{\"status\":401,\"body\":{\"error\":\"Sign in first\"}}\n{\"status\":200,\"body\":\"Welcome\"}"]],
    warm: { code: "function log(req, res, next) {\n  console.log(req.path);\n  ___;\n}", tiles: ["next()", "return", "res.json()"], why: "Without next(), the request stops here and never gets an answer." },
    task: "Write the guard <code>adminOnly</code>. No user for the token: <strong>401</strong>. A user who is not an admin: <strong>403</strong>. An admin can pass.",
    starter: "const app = express();\nconst users = [\n  { token: \"t1\", name: \"Lea\", role: \"patient\" },\n  { token: \"t2\", name: \"Dr. Cruz\", role: \"admin\" }\n];\n\nfunction adminOnly(req, res, next) {\n  const user = users.find((u) => u.token === req.headers.token);\n\n}\n\napp.get(\"/report\", adminOnly, (req, res) => res.json({ bookings: 42 }));\n\nconsole.log(await request(\"GET\", \"/report\", {}, { token: \"t2\" }));\n", hint: "Two ifs: if (!user) gives 401, and if (user.role !== \"admin\") gives 403. After both, call next().",
    answer: "const app = express();\nconst users = [\n  { token: \"t1\", name: \"Lea\", role: \"patient\" },\n  { token: \"t2\", name: \"Dr. Cruz\", role: \"admin\" }\n];\n\nfunction adminOnly(req, res, next) {\n  const user = users.find((u) => u.token === req.headers.token);\n  if (!user) return res.status(401).json({ error: \"Sign in first\" });\n  if (user.role !== \"admin\") return res.status(403).json({ error: \"Admins only\" });\n  next();\n}\n\napp.get(\"/report\", adminOnly, (req, res) => res.json({ bookings: 42 }));\n\nconsole.log(await request(\"GET\", \"/report\", {}, { token: \"t2\" }));",
    check: async (t) => { const g = (h) => t.request("GET", "/report", {}, h), a = await g({}), b = await g({ token: "t1" }), c = await g({ token: "t2" }); return a.status !== 401 ? "Without a token, the answer should be 401. I got " + a.status + "." : b.status !== 403 ? "Lea is a patient, so she should get 403. I got " + b.status + "." : c.status === 200 || "Dr. Cruz is an admin and should pass. Did you call next()?"; },
    quiz: [
      { q: "You are signed in, but you open an admin page. Which status?", a: ["403", "401", "404"], why: "The server knows you, but you are not allowed." },
      { q: "Is it enough to hide the Delete button on the page?", a: ["No, the server must check too", "Yes, nobody can see it", "Yes, if the page is private"], why: "Anyone can send the request without the button." }]
  },
  {
    id: "srv-bug", lib: true, title: "Fix it: the broken API", goal: "Debug a real backend problem", mix: true, bug: true, steps: ["code", "quiz"], uses: ["srv-2", "srv-3", "srv-4"],
    task: "This API has <strong>3 bugs</strong>. People say: “GET /items/1 gives 404, bad data gets saved, and new items come back with status 200.” Fix all three.",
    starter: "const app = express();\nconst items = [{ id: 1, name: \"Mask\" }];\n\napp.get(\"/items\", (req, res) => res.json(items));\n\napp.get(\"/items/:id\", (req, res) => {\n  const item = items.find((i) => i.id === req.params.id);\n  if (!item) return res.status(404).json({ error: \"Not found\" });\n  res.json(item);\n});\n\napp.post(\"/items\", (req, res) => {\n  const item = { id: items.length + 1, name: req.body.name };\n  items.push(item);\n  if (!req.body.name) return res.status(400).json({ error: \"Name is required\" });\n  res.json(item);\n});\n\nconsole.log(await request(\"GET\", \"/items/1\"));\n",
    hint: "What type is req.params.id? What happens before the check for the name? Which status means created?",
    answer: "const app = express();\nconst items = [{ id: 1, name: \"Mask\" }];\n\napp.get(\"/items\", (req, res) => res.json(items));\n\napp.get(\"/items/:id\", (req, res) => {\n  const item = items.find((i) => i.id === Number(req.params.id));\n  if (!item) return res.status(404).json({ error: \"Not found\" });\n  res.json(item);\n});\n\napp.post(\"/items\", (req, res) => {\n  if (!req.body.name) return res.status(400).json({ error: \"Name is required\" });\n  const item = { id: items.length + 1, name: req.body.name };\n  items.push(item);\n  res.status(201).json(item);\n});\n\nconsole.log(await request(\"GET\", \"/items/1\"));",
    check: async (t) => { const n = async () => (await t.request("GET", "/items")).body.length, a = await t.request("GET", "/items/1"); if (a.status !== 200) return "GET /items/1 still gives " + a.status + ". Compare the types: text and number."; const x = await n(), b = await t.request("POST", "/items", {}); if (b.status !== 400) return "An item without a name should get 400."; if (await n() !== x) return "The bad item is still saved. Check the name before you save."; const c = await t.request("POST", "/items", { name: "Gloves" }); return c.status === 201 || "A new item should get 201, but I got " + c.status + "."; }
  },
  {
    id: "srv-12", lib: true, title: "Too many requests", goal: "Stop one person from flooding your server",
    learn: ["A server can handle only so many requests at once. When too many come, it gets slow, then it fails for <strong>everyone</strong>. Sometimes it is a bot, or an attack.", "A <strong>rate limit</strong> counts the requests of each person, by their address (IP). Too many gets <strong>429</strong>: slow down.", "Real limits start again after some time, such as every minute."],
    example: "const hits = {};\n\nfunction count(ip) {\n  hits[ip] = (hits[ip] || 0) + 1;\n  return hits[ip];\n}\n\ncount(\"1.1.1.1\");\ncount(\"1.1.1.1\");\nconsole.log(count(\"1.1.1.1\"));\nconsole.log(count(\"2.2.2.2\"));", result: "3\n1",
    trace: [[8, "The first request from 1.1.1.1.", "hits: { }"], [4, "No number yet, so || 0 gives 0. Then add 1.", "1.1.1.1: 1"], [10, "Two more from the same address.", "1.1.1.1: 3", "3"], [11, "Another person has their own count. One noisy person doesn't block the others.", "1.1.1.1: 3\n2.2.2.2: 1", "3\n1"]],
    warm: { code: "if (count > 100) {\n  return res.status(___).json({ error: \"Slow down\" });\n}", tiles: ["429", "404", "201"], why: "429 means too many requests." },
    task: "Write the middleware <code>limit</code>. Each <code>req.ip</code> can make <strong>3</strong> requests. From the 4th, answer <strong>429</strong>. Other people must still get in.",
    starter: "const app = express();\nconst hits = {};\n\nfunction limit(req, res, next) {\n\n}\n\napp.use(limit);\napp.get(\"/\", (req, res) => res.json(\"Hello\"));\n\nfor (const n of [1, 2, 3, 4]) {\n  const answer = await request(\"GET\", \"/\");\n  console.log(n, answer.status);\n}\n", hint: "Count first: hits[req.ip] = (hits[req.ip] || 0) + 1. If it is more than 3, return the 429 answer. If not, next().",
    answer: "const app = express();\nconst hits = {};\n\nfunction limit(req, res, next) {\n  hits[req.ip] = (hits[req.ip] || 0) + 1;\n  if (hits[req.ip] > 3) {\n    return res.status(429).json({ error: \"Slow down\" });\n  }\n  next();\n}\n\napp.use(limit);\napp.get(\"/\", (req, res) => res.json(\"Hello\"));\n\nfor (const n of [1, 2, 3, 4]) {\n  const answer = await request(\"GET\", \"/\");\n  console.log(n, answer.status);\n}",
    check: async (t) => { const from = async (ip) => (await t.request("GET", "/", {}, { ip })).status, a = []; for (let i = 0; i < 5; i++) a.push(await from("9.9.9.9")); if (a[0] !== 200) return "The first request should pass. Call next()."; if (a[2] !== 200) return "The 3rd request should still pass."; if (a[3] !== 429 || a[4] !== 429) return "From the 4th request, the answer should be 429. I got " + a.join(", ") + "."; return await from("8.8.8.8") === 200 || "Another person was blocked too. Count for each req.ip."; },
    quiz: [
      { q: "What can happen when a server gets too many requests?", a: ["It gets slow, then fails for everyone", "It becomes faster", "Nothing"], why: "Memory, database connections and CPU all have a limit." },
      { q: "What does <code>429</code> mean?", a: ["Too many requests", "Not found", "Created"], why: "The person should wait, then try again." }]
  },
  {
    id: "srv-13", lib: true, title: "Remember the answer: cache", goal: "Do slow work only once",
    setup: "let slowCalls = 0; const menu = [\"Adobo\"]; async function slowMenu() { slowCalls++; await sleep(20); return [...menu]; }",
    learn: ["Many people ask for the same thing, like the menu. Reading the database every time is a waste.", "A <strong>cache</strong> keeps a copy of the answer in memory. It is very fast.", "The hard part: when the data changes, the old copy is wrong. You must <strong>clear</strong> it. In real systems, Redis is often used for this."],
    example: "let cache = null;\n\nasync function getMenu() {\n  if (cache) return cache;\n  cache = await slowMenu();\n  return cache;\n}\n\nawait getMenu();\nawait getMenu();\nconsole.log(slowCalls);", result: "1",
    trace: [[9, "First time.", "cache: empty\nslow calls: 0"], [5, "The cache is empty, so do the slow work and keep a copy.", "cache: [\"Adobo\"]\nslow calls: 1"], [10, "Second time.", "cache: [\"Adobo\"]\nslow calls: 1"], [4, "The copy is there, so give it right away. No slow work.", "cache: [\"Adobo\"]\nslow calls: 1"], [11, "Two requests, but only one slow call.", "slow calls: 1", "1"]],
    warm: { code: "// The price changed, so the old copy is wrong\n___;", tiles: ["cache = null", "return cache", "cache = 1"], why: "Clear the cache, and the next request loads fresh data." },
    task: "Make <code>GET /menu</code> use a cache, so <code>slowMenu()</code> runs only when needed. After <code>POST /menu</code>, people must see the <strong>new</strong> menu.",
    starter: "const app = express();\nlet cache = null;\n\napp.get(\"/menu\", async (req, res) => {\n  res.json(await slowMenu());\n});\n\napp.post(\"/menu\", (req, res) => {\n  menu.push(req.body.name);\n  res.status(201).json({ name: req.body.name });\n});\n\nawait request(\"GET\", \"/menu\");\nawait request(\"GET\", \"/menu\");\nconsole.log(\"Slow calls:\", slowCalls);\n", hint: "In GET: if (!cache) cache = await slowMenu(); then send the cache. In POST: cache = null;",
    answer: "const app = express();\nlet cache = null;\n\napp.get(\"/menu\", async (req, res) => {\n  if (!cache) {\n    cache = await slowMenu();\n  }\n  res.json(cache);\n});\n\napp.post(\"/menu\", (req, res) => {\n  menu.push(req.body.name);\n  cache = null;\n  res.status(201).json({ name: req.body.name });\n});\n\nawait request(\"GET\", \"/menu\");\nawait request(\"GET\", \"/menu\");\nconsole.log(\"Slow calls:\", slowCalls);",
    pick: [], extra: "calls: () => slowCalls",
    check: async (t) => { const get = () => t.request("GET", "/menu"); await get(); const a = t.calls(); await get(); await get(); if (t.calls() !== a) return "slowMenu still runs on every request. Keep its answer in the cache."; await t.request("POST", "/menu", { name: "Halo-halo" }); const m = (await get()).body; if (!m.includes("Halo-halo")) return "I added Halo-halo, but the menu is still the old copy. Clear the cache in POST."; const b = t.calls(); await get(); return t.calls() === b || "After the change, the cache should work again."; },
    quiz: [
      { q: "What is the danger of a cache?", a: ["People can see old data", "It deletes the database", "It is slower"], why: "Clear it, or let it expire, when the data changes." },
      { q: "What is a good thing to cache?", a: ["A menu that many people read", "A password", "A payment"], why: "It is read often and changes rarely." }]
  },
  {
    id: "srv-14", lib: true, title: "Queues: wait in line", goal: "Move slow work out of the way",
    learn: ["Some work is slow, like sending an email. If the person has to wait for it, the app feels broken. And with 1,000 people at once, the server falls over.", "A <strong>queue</strong> is a line, like at the jeepney terminal. You put the job in the line and answer right away. A <strong>worker</strong> takes the jobs one by one, first in, first out.", "Status <strong>202</strong> means: accepted, we will do it soon. Real tools are BullMQ with Redis, RabbitMQ and Amazon SQS."],
    example: "const queue = [\"Ana\", \"Ben\"];\n\nasync function worker() {\n  while (queue.length > 0) {\n    const name = queue.shift();\n    await sendEmail(name);\n    console.log(\"Sent to \" + name);\n  }\n}\n\nawait worker();", result: "Sent to Ana\nSent to Ben",
    trace: [[1, "Two jobs are waiting in line.", "queue: Ana, Ben"], [4, "while repeats as long as the line is not empty.", "queue: Ana, Ben"], [5, "shift takes the first one out of the line.", "queue: Ben\nname: Ana"], [6, "Send it, and wait until it is done.", "queue: Ben\nname: Ana", "Sent to Ana"], [5, "Next is Ben.", "queue: empty\nname: Ben", "Sent to Ana"], [7, "The line is empty, so the worker can rest.", "queue: empty", "Sent to Ana\nSent to Ben"]],
    warm: { code: "// Take the first job out of the line\nconst job = queue.___();", tiles: ["shift", "push", "length"], why: "push adds at the end. shift takes from the front." },
    task: "Now, <code>POST /bookings</code> waits for the email. Change it: put the name in the <code>queue</code> and answer <strong>202</strong> right away. Then write the <code>worker</code> that sends the emails in order.",
    starter: "const app = express();\nconst queue = [];\n\napp.post(\"/bookings\", async (req, res) => {\n  await sendEmail(req.body.name);\n  res.status(202).json({ status: \"Email is on its way\" });\n});\n\nasync function worker() {\n\n}\n\nawait request(\"POST\", \"/bookings\", { name: \"Lea\" });\nawait request(\"POST\", \"/bookings\", { name: \"Marco\" });\nconsole.log(\"Waiting:\", queue.length);\nawait worker();\nconsole.log(\"Waiting:\", queue.length);\n", hint: "In the route, use queue.push(req.body.name) and remove sendEmail. The worker is the same as in the example.",
    answer: "const app = express();\nconst queue = [];\n\napp.post(\"/bookings\", async (req, res) => {\n  queue.push(req.body.name);\n  res.status(202).json({ status: \"Email is on its way\" });\n});\n\nasync function worker() {\n  while (queue.length > 0) {\n    const name = queue.shift();\n    await sendEmail(name);\n  }\n}\n\nawait request(\"POST\", \"/bookings\", { name: \"Lea\" });\nawait request(\"POST\", \"/bookings\", { name: \"Marco\" });\nconsole.log(\"Waiting:\", queue.length);\nawait worker();\nconsole.log(\"Waiting:\", queue.length);",
    pick: ["queue", "worker"],
    check: async (t) => { const s = t.sent; s.length = 0; const r = await t.request("POST", "/bookings", { name: "Nina" }); if (s.length) return "The person still waits for the email. Only put the name in the queue."; if (r.status !== 202) return "Answer 202, please. I got " + r.status + "."; await t.request("POST", "/bookings", { name: "Omar" }); if (t.pick.queue.length !== 2) return "Two bookings should be waiting in the queue, but I see " + t.pick.queue.length + "."; await t.pick.worker(); if (s.length !== 2) return "The worker sent " + s.length + " of 2 emails."; return s.join() === "Nina,Omar" || "First in, first out: Nina was first. Use shift."; },
    quiz: [
      { q: "Why use a queue for emails?", a: ["The person gets an answer right away", "Emails look nicer", "It hides errors"], why: "The slow work happens later, at a speed the server can handle." },
      { q: "Which job goes first in a normal queue?", a: ["The one that came first", "The newest one", "The shortest one"], why: "First in, first out, like a line of people." }]
  },
  {
    id: "srv-15", title: "Rush hour", goal: "Save a server from a flood of requests", mix: true, steps: ["sim", "quiz", "explain"], uses: ["srv-12", "srv-13", "srv-14"],
    task: "It is enrollment day, and thousands of students open the site at the same time. Bots join too. Turn on the right tools so that <strong>no request is lost</strong> and nobody waits more than <strong>3 seconds</strong>. The school can pay for only <strong>2 servers</strong>.",
    quiz: [
      { q: "What does a load balancer do?", a: ["Shares the requests between many servers", "Saves passwords", "Makes the page smaller"], why: "Like a barker who sends riders to the jeepney with free seats." },
      { q: "The server is full and has no queue. What happens to extra requests?", a: ["They fail, often with 503", "They wait forever", "They become GET requests"], why: "503 means the service can't answer right now." },
      { q: "Is it always best to add more servers?", a: ["No, first remove waste with limits and caching", "Yes, always", "No, one server is always enough"], why: "Servers cost money. A slow database can also stay slow with more servers." }],
    explain: ["In an interview: “Your site gets 10 times more traffic. What do you do?”", "First I measure what is slow. I add a rate limit against bots, and I cache what many people read. Slow work, like emails, goes in a queue. Then I add servers behind a load balancer, and I watch the database, because it is often the next limit."]
  }
]);

// ---------- Tools of the job ----------
add("ship", "git", [
  {
    id: "git-1", title: "Save your work with Git", goal: "Keep a history of your code",
    learn: ["<strong>Git</strong> keeps every version of your code, so you can always go back. It is like save points in a game.", "First choose the files with <code>git add</code>. Then save them with <code>git commit</code> and a short message. A dot means all files."],
    example: "git status\ngit add .\ngit commit -m \"Add home page\"", result: "Changed: index.html, style.css\nReady to save: index.html, style.css\nSaved on main: Add home page",
    trace: [[1, "First, look. Two files changed.", "changed: index.html, style.css", "Changed: index.html, style.css"], [2, "Choose all of them.", "ready: index.html, style.css", "Changed: index.html, style.css\nReady to save: index.html, style.css"], [3, "Save them with a message. Your team can read what you did.", "main: Add home page", "Changed: index.html, style.css\nReady to save: index.html, style.css\nSaved on main: Add home page"]],
    warm: { code: "git ___ -m \"Fix the login button\"", tiles: ["commit", "save", "add"], why: "commit saves the chosen files with a message." },
    task: "You changed <code>app.js</code> and <code>notes.txt</code>. Save <strong>only</strong> <code>app.js</code>, with the message <code>Add booking form</code>.",
    files: ["app.js", "notes.txt"], hint: "Don't use the dot this time. Write the name of the file after git add.",
    answer: "git add app.js\ngit commit -m \"Add booking form\"",
    check: (g) => { const c = g.log("main").at(-1); return !c || c.id === 0 ? "Nothing is saved yet. Use git add, then git commit -m \"...\"." : c.files.includes("notes.txt") ? "notes.txt was saved too. Add only app.js." : c.message === "Add booking form" || "The message should be: Add booking form"; },
    quiz: [
      { q: "What is a commit?", a: ["A saved version of your code, with a message", "A bug", "A copy of the database"], why: "You can go back to any commit." },
      { q: "Which message is better?", a: ["Fix total when cart is empty", "changes", "asdf"], why: "Your team, and you next month, should understand it." }]
  },
  {
    id: "git-2", title: "Work in a branch", goal: "Work on something new without breaking the app",
    learn: ["A <strong>branch</strong> is your own copy of the code. You can try things, and <code>main</code> stays safe.", "When it is ready, you <strong>merge</strong> it into main. In a team, you first open a <strong>pull request</strong>, so others can review it. <code>git push</code> sends your commits to GitHub."],
    example: "git switch -c dark-mode\ngit add .\ngit commit -m \"Add dark mode\"\ngit switch main\ngit merge dark-mode", result: "New branch: dark-mode\nReady to save: index.html, style.css\nSaved on dark-mode: Add dark mode\nNow on: main\nMerged dark-mode into main",
    trace: [[1, "-c makes a new branch and moves you there.", "on: dark-mode", "New branch: dark-mode"], [3, "Save your work in the branch. main has not changed.", "on: dark-mode\nmain: old", "Saved on dark-mode: Add dark mode"], [4, "Go back to main.", "on: main", "Now on: main"], [5, "Bring the finished work into main.", "main: Add dark mode", "Merged dark-mode into main"]],
    warm: { code: "git switch ___ new-menu\n# make a new branch", tiles: ["-c", "-m", "add"], why: "-c means create." },
    task: "Make a branch <code>login</code>. Save <strong>all</strong> your files there with any message. Then go back to <code>main</code>, merge the branch, and push.",
    files: ["login.js", "style.css"], hint: "Six commands: switch -c, add, commit, switch, merge, push.",
    answer: "git switch -c login\ngit add .\ngit commit -m \"Add login page\"\ngit switch main\ngit merge login\ngit push",
    check: (g) => { const m = g.log("main"), b = g.log("login"); return !b ? "Make the branch first: git switch -c login" : b.length < 2 ? "The branch login has no new commit yet." : m.length < 2 ? "main doesn't have your work yet. Go to main and merge login." : m.at(-1).made !== "login" ? "The work was saved directly on main. Save it on the branch login first." : m.at(-1).files.length < 2 ? "Save all the files. Use git add ." : g.pushed === m.length || "One more: git push, while you are on main."; },
    quiz: [
      { q: "Why work in a branch?", a: ["main keeps working while you try things", "It is faster to type", "It makes the app smaller"], why: "If your idea fails, nothing in main is broken." },
      { q: "What is a pull request?", a: ["Asking the team to review and merge your branch", "Downloading an app", "A kind of GET request"], why: "It is normal daily work for developers." }]
  }
]);
add("ship", "js", [
  {
    id: "test-1", lib: true, title: "Test your code", goal: "Write tests that catch bugs",
    setup: "function fare(km) { return km <= 4 ? 13 : 13 + (km - 4) * 2; }",
    learn: ["A <strong>test</strong> is code that checks your code. Run it after every change, and it tells you when something broke.", "Test the normal case, and also the <strong>edge</strong>, where bugs like to hide: exactly 4 km, 0, or an empty list."],
    example: "test(\"short ride\", () => {\n  expect(fare(3)).toBe(13);\n});\n\ntest(\"long ride\", () => {\n  expect(fare(6)).toBe(17);\n});", result: "PASS short ride\nPASS long ride",
    trace: [[1, "Give the test a clear name.", "fare: up to 4 km is 13, then 2 more for each km"], [2, "We expect 13 for 3 km. The function gives 13, so it passes.", "fare(3): 13", "PASS short ride"], [6, "For 6 km we expect 13 + 2 + 2.", "fare(6): 17", "PASS short ride\nPASS long ride"]],
    warm: { code: "expect(add(2, 3)).___(5);", tiles: ["toBe", "equal", "is"], why: "toBe checks if both values are the same." },
    task: "The function <code>discount(total)</code> takes 10% off when the total is <strong>500 or more</strong>. Write tests for it. I will secretly put bugs in the function, and your tests must <strong>catch all of them</strong>.",
    setupTask: "function discount(total) { return total >= 500 ? total * 0.9 : total; }",
    starter: "test(\"small total\", () => {\n  expect(discount(100)).toBe(100);\n});\n\n", hint: "Test three places: a small total, a big one like 1000, and exactly 500.",
    answer: "test(\"small total\", () => {\n  expect(discount(100)).toBe(100);\n});\n\ntest(\"big total\", () => {\n  expect(discount(1000)).toBe(900);\n});\n\ntest(\"exactly 500\", () => {\n  expect(discount(500)).toBe(450);\n});",
    check: async (t) => { if (!t.tests.length) return "Write at least one test."; const bad = t.tests.find((x) => !x.ok); if (bad) return `The function is correct here, but your test “${bad.name}” fails. Check the number you expect.`; const caught = async (code) => (await t.again(code)).some((x) => !x.ok); if (!await caught("function discount(total) { return total; }")) return "I removed the discount completely, and your tests didn't notice. Test a big total."; if (!await caught("function discount(total) { return total * 0.9; }")) return "I gave everyone the discount, and your tests didn't notice. Test a small total."; return await caught("function discount(total) { return total > 500 ? total * 0.9 : total; }") || "I changed >= to >, and your tests didn't notice. Test exactly 500."; },
    quiz: [
      { q: "What is an edge case?", a: ["A value at the limit, like exactly 500 or an empty list", "A case for a phone", "A test that always fails"], why: "Many bugs hide there." },
      { q: "Why do teams write tests?", a: ["To know right away when a change breaks something", "To make the code longer", "Because Git needs them"], why: "You can change code without fear." }]
  },
  {
    id: "env-1", lib: true, title: "Keep secrets secret", goal: "Keep keys out of your code",
    learn: ["Apps need secrets, like a database password. If you write one in your code and push it to GitHub, bots can find it in minutes.", "Put secrets in <strong>environment variables</strong>. On your computer, they are in a file named <code>.env</code> that Git ignores. On Vercel, you add them in the settings.", "The code reads them with <code>process.env</code>. Anything in the frontend can be read by everyone, so secrets stay on the server."],
    example: "const port = process.env.PORT || 3000;\nconsole.log(port);", result: "8080",
    trace: [[1, "Read PORT from the environment. If it is missing, use 3000.", "PORT: 8080"], [2, "Here it is 8080. On another computer, it can be different, with the same code.", "PORT: 8080", "8080"]],
    warm: { code: "const key = ___.API_KEY;", tiles: ["process.env", "\"secret123\"", "window"], why: "The code only has the name, not the secret itself." },
    task: "This code has a password in it. Read it from <code>process.env.DB_PASSWORD</code>. If it is missing, <code>throw new Error(\"DB_PASSWORD is missing\")</code>.",
    starter: "function connect() {\n  const password = \"clinic-2026\";\n\n  return \"Connected with \" + password.length + \" letters\";\n}\n\nconsole.log(connect());\n", hint: "Change the first line, then add: if (!password) throw new Error(\"...\")",
    answer: "function connect() {\n  const password = process.env.DB_PASSWORD;\n  if (!password) {\n    throw new Error(\"DB_PASSWORD is missing\");\n  }\n  return \"Connected with \" + password.length + \" letters\";\n}\n\nconsole.log(connect());",
    pick: ["connect"],
    check: async (t) => { if (/clinic-2026/.test(t.source)) return "The password is still in the code."; if (t.pick.connect() !== "Connected with 12 letters") return "Read the password from process.env.DB_PASSWORD."; const old = t.process.env.DB_PASSWORD; delete t.process.env.DB_PASSWORD; let m = ""; try { t.pick.connect(); } catch (e) { m = e.message; } t.process.env.DB_PASSWORD = old; return /DB_PASSWORD is missing/.test(m) || "When the password is missing, throw the error with a clear message."; },
    quiz: [
      { q: "You pushed a secret key to GitHub. What do you do first?", a: ["Make a new key and turn off the old one", "Delete the line and push again", "Nothing, the repo is small"], why: "Git keeps the history, so the old key is still there." },
      { q: "Where can a secret key be?", a: ["On the server, in an environment variable", "In the React code", "In a comment"], why: "Everyone can read the code of a page." }]
  }
]);
add("ship", "js", [{
  id: "ship-1", title: "Put it online", goal: "Know every step from your computer to the internet", mix: true, steps: ["order", "quiz", "explain"], uses: ["git-2", "test-1", "env-1"],
  plan: ["Run the tests on your computer", "Push your branch to GitHub", "Open a pull request, and let someone review it", "Merge into main", "Vercel builds the new version", "Open the live site and check it"],
  task: "Your feature works on your computer. Now real people should use it. Put the steps in the right order.",
  quiz: [
    { q: "What does it mean to deploy?", a: ["To put a new version of the app online", "To delete the old code", "To write a test"], why: "Vercel can do it automatically after each merge." },
    { q: "The new version is broken for users. What is the fastest safe step?", a: ["Go back to the last good version", "Write a new feature", "Wait until tomorrow"], why: "First help the users. Then find the bug calmly." },
    { q: "What is CI?", a: ["Tests that run by themselves on every push", "A kind of database", "A color system"], why: "It stands for continuous integration." }],
  explain: ["In an interview: “How does your code get to production?”", "I work in a branch, run the tests, and push. I open a pull request, the tests run automatically, and a teammate reviews it. After the merge, Vercel builds and deploys it. Then I check the live site, and if something is wrong, I roll back to the last good version."]
}]);

// ---------- The final app: a clinic booking system ----------
const built = (id) => (game.built && game.built[id] && game.built[id].v) || LESSONS.find((l) => l.id === id).answer;
const CLINIC_ROWS = "\nINSERT INTO bookings (name, service, day, time) VALUES ('Lea', 'Cleaning', '2027-02-01', '09:00');";
const clinicSeed = () => built("app-2") + CLINIC_ROWS;
add("build", "js", [
  {
    id: "app-1", title: "Understand the problem", goal: "Plan a system before you write code", project: true, mix: true, steps: ["order", "explain"], uses: ["sql-10", "srv-6"],
    plan: ["Talk to the clinic: what goes wrong today?", "Write down who uses the app and what they need", "Design the tables", "Write the model that reads and saves data", "Write the API with its checks", "Protect the staff routes", "Build the page", "Test it, then put it online"],
    task: "Smile Clinic writes bookings in a notebook. Two patients often get the <strong>same time</strong>, and staff spend hours on the phone. You will build a system that fixes this. Put the plan in a good order.",
    explain: ["Before you code: what is the real problem of this clinic, and what is the most important rule in your system?", "The real problem is double bookings and lost time on the phone. So the most important rule is that one day and time can have only one booking. The server and the database must protect that rule, not only the page."]
  },
  {
    id: "app-2", kind: "sql", title: "The table", goal: "Design a table that protects the data", project: true, mix: true, steps: ["code", "explain"], uses: ["sql-10", "sql-5"], seed: "",
    task: "Create the table <code>bookings</code> with <code>id</code> (primary key), <code>name</code>, <code>service</code>, <code>day</code> and <code>time</code>, all <code>TEXT NOT NULL</code>. Add this line at the end of the table, so the database itself refuses a double booking: <code>UNIQUE (day, time)</code>.",
    hint: "NOT NULL means it can't be empty. UNIQUE (day, time) comes after the last column, with a comma before it.",
    answer: "CREATE TABLE bookings (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  service TEXT NOT NULL,\n  day TEXT NOT NULL,\n  time TEXT NOT NULL,\n  UNIQUE (day, time)\n);",
    check: (t) => { const c = t.q("PRAGMA table_info(bookings)"); if (!c.length) return "I can't find a table named bookings."; for (const n of ["id", "name", "service", "day", "time"]) if (!c.some((x) => x.name === n)) return `The column ${n} is missing.`; if (!c.find((x) => x.name === "id").pk) return "Make id the PRIMARY KEY."; if (t.q("SELECT * FROM bookings").length) return "Leave the table empty. The app will fill it."; const put = (...v) => { try { t.q("INSERT INTO bookings (name, service, day, time) VALUES (?, ?, ?, ?)", v); return true; } catch { return false; } }; if (put(null, "a", "b", "c") || put("x", "a", null, "c")) return "Empty values are still allowed. Add NOT NULL to each column."; if (!put("Lea", "Braces", "d1", "09:00")) return "A normal booking is refused. Check the columns."; if (!put("Lea", "Braces", "d1", "10:00") || !put("Lea", "Braces", "d2", "09:00")) return "Another time or another day should be allowed. Put day and time together in one UNIQUE."; return !put("Marco", "Checkup", "d1", "09:00") || "Two people can still get the same day and time. Add UNIQUE (day, time)."; },
    explain: ["Why do we put the double-booking rule in the database too?", "Two people can click at the same moment, and both checks in the code can pass. The database is the last guard. With UNIQUE it refuses the second one, whatever happens in the code."]
  },
  {
    id: "app-3", lib: true, title: "The model", goal: "Keep all database work in one place", project: true, mix: true, steps: ["code", "explain"], uses: ["srv-6", "mix-2", "sql-7"], seed: clinicSeed,
    task: "Write the model <code>Booking</code> with four functions: <code>all()</code> gives every booking sorted by day and time, <code>isTaken(day, time)</code> gives true or false, <code>create({ name, service, day, time })</code> saves one, and <code>remove(id)</code> deletes one.",
    starter: "const Booking = {\n  all: () => \n\n};\n\nconsole.log(Booking.all());\n", hint: "isTaken: SELECT with WHERE day = ? AND time = ?, then check if length is more than 0.",
    answer: "const Booking = {\n  all: () => db(\"SELECT * FROM bookings ORDER BY day, time\"),\n  isTaken: (day, time) => db(\"SELECT id FROM bookings WHERE day = ? AND time = ?\", [day, time]).length > 0,\n  create: ({ name, service, day, time }) => db(\"INSERT INTO bookings (name, service, day, time) VALUES (?, ?, ?, ?)\", [name, service, day, time]),\n  remove: (id) => db(\"DELETE FROM bookings WHERE id = ?\", [id])\n};\n\nconsole.log(Booking.all());",
    pick: ["Booking"],
    check: async (t) => { const B = t.pick.Booking; if (!B) return "Make an object named Booking."; for (const f of ["all", "isTaken", "create", "remove"]) if (typeof B[f] !== "function") return `Booking.${f} is missing.`; if (!Array.isArray(B.all()) || B.all().length !== 1) return "all() should give the list of bookings."; B.create({ name: "O'Neil", service: "Checkup", day: "2027-01-05", time: "10:00" }); if (B.all().length !== 2) return "create doesn't save the booking."; if (B.all()[0].name !== "O'Neil") return "Sort the bookings by day, then time."; if (B.isTaken("2027-01-05", "10:00") !== true) return "isTaken should be true for a time that is booked."; if (B.isTaken("2027-01-05", "11:00") !== false) return "isTaken should be false for a free time."; B.remove(B.all()[0].id); return B.all().length === 1 && B.all()[0].name === "Lea" || "remove(id) should delete only that booking."; },
    explain: ["What is the job of the model, and why is there no res.json in it?", "The model only reads and saves data. It doesn't know about requests or pages. So I can change the database or test the model without touching the controller."]
  },
  {
    id: "app-4", lib: true, title: "The API", goal: "Connect the page and the data, with rules", project: true, mix: true, steps: P, uses: ["srv-3", "srv-4", "srv-6"], seed: clinicSeed, setup: () => built("app-3"),
    plan: ["Send all bookings on GET", "On POST, check that nothing is empty", "Check if the time is already taken", "Save the booking with the model", "Answer 201"],
    task: "Use your <code>Booking</code> model. <code>GET /bookings</code> sends all bookings. <code>POST /bookings</code>: something empty gets <strong>400</strong>, a taken time gets <strong>409</strong> (conflict) with <code>{ error: \"That time is taken\" }</code>, and a good booking is saved and gets <strong>201</strong>.",
    starter: "// Booking is ready to use here. It is the model you wrote.\nconst app = express();\n\n", hint: "Take the four values from req.body. Check them in this order: empty, taken, then create.",
    answer: "// Booking is ready to use here. It is the model you wrote.\nconst app = express();\n\napp.get(\"/bookings\", (req, res) => {\n  res.json(Booking.all());\n});\n\napp.post(\"/bookings\", (req, res) => {\n  const { name, service, day, time } = req.body;\n  if (!name || !service || !day || !time) {\n    return res.status(400).json({ error: \"Please fill in everything\" });\n  }\n  if (Booking.isTaken(day, time)) {\n    return res.status(409).json({ error: \"That time is taken\" });\n  }\n  Booking.create({ name, service, day, time });\n  res.status(201).json({ name, service, day, time });\n});",
    check: async (t) => { const all = async () => (await t.request("GET", "/bookings")).body, post = (b) => t.request("POST", "/bookings", b); if (!Array.isArray(await all())) return "GET /bookings should send the list of bookings."; const good = { name: "Marco", service: "Braces", day: "2027-03-01", time: "13:00" }, a = await post(good); if (a.status !== 201) return "A good booking should get 201, but I got " + a.status + "."; if ((await all()).length !== 2) return "The booking was not saved."; if ((await post({ ...good, day: "2027-03-02", name: "" })).status !== 400) return "An empty name should get 400."; if ((await post({ name: "Nina", service: "Braces", day: "2027-03-02" })).status !== 400) return "A booking without a time should get 400."; const d = await post({ ...good, name: "Nina" }); if (d.status !== 409) return "That time is already taken, so it should get 409. I got " + d.status + "."; if (!d.body || !d.body.error) return "Add the message: { error: \"That time is taken\" }."; return (await all()).length === 2 || "A refused booking was still saved."; },
    explain: ["What happens on the server when someone books a time?", "The route gets a POST request. The controller checks that nothing is empty, asks the model if the time is free, and then saves it. It answers 201 for success, 400 for missing data, and 409 when the time is taken."]
  },
  {
    id: "app-5", lib: true, title: "Staff only", goal: "Protect what patients must not touch", project: true, mix: true, steps: ["code", "explain"], uses: ["srv-11", "srv-5"], seed: clinicSeed, setup: () => built("app-3") + "\n" + built("app-4"),
    task: "Only staff can cancel a booking. Write a guard <code>staffOnly</code>: when <code>req.headers.token</code> is not <code>process.env.STAFF_TOKEN</code>, answer <strong>401</strong>. Use it on <code>DELETE /bookings/:id</code>, which removes the booking and answers <code>{ ok: true }</code>.",
    starter: "// app and Booking are ready to use here. They are your own code.\n\n", hint: "app.delete(\"/bookings/:id\", staffOnly, (req, res) => { ... }). The model already has remove.",
    answer: "// app and Booking are ready to use here. They are your own code.\n\nfunction staffOnly(req, res, next) {\n  if (req.headers.token !== process.env.STAFF_TOKEN) {\n    return res.status(401).json({ error: \"Staff only\" });\n  }\n  next();\n}\n\napp.delete(\"/bookings/:id\", staffOnly, (req, res) => {\n  Booking.remove(Number(req.params.id));\n  res.json({ ok: true });\n});",
    check: async (t) => { const all = async () => (await t.request("GET", "/bookings")).body, id = (await all())[0].id, del = (h) => t.request("DELETE", "/bookings/" + id, {}, h); if (t.source.includes(t.process.env.STAFF_TOKEN)) return "The secret token is in your code. Read it from process.env."; const a = await del({}); if (a.status === 404) return "There is no DELETE /bookings/:id yet."; if (a.status !== 401) return "Without a token, it should answer 401. I got " + a.status + "."; if ((await del({ token: "guess" })).status !== 401) return "A wrong token should also get 401."; if (!(await all()).length) return "The booking was removed without permission!"; const c = await del({ token: t.process.env.STAFF_TOKEN }); return c.status !== 200 ? "Staff should be able to delete. I got " + c.status + "." : !(await all()).length || "The answer is OK, but the booking is still there."; },
    explain: ["Why is it not enough to hide the Cancel button from patients?", "Anyone can send a DELETE request with a tool, without my page. So the server must check who is asking, every time. The button is only for comfort."]
  },
  {
    id: "app-6", kind: "react", title: "The page", goal: "Build the screen that patients use", project: true, mix: true, steps: P, uses: ["srv-7", "srv-8", "react-9"], seed: clinicSeed, setup: () => [built("app-3"), built("app-4"), built("app-5")].join("\n"),
    plan: ["Load the bookings when the page opens", "Show them in a list", "Keep what people type in state", "On submit, send a POST request", "If it is refused, show the server's message", "If it works, load the list again"],
    task: "Build the booking page on top of <strong>your own API</strong>. Show every booking in an <code>&lt;li&gt;</code>. Add <strong>four inputs</strong> in this order: name, service, day, time, and a button. When the server refuses, show its message in <code>&lt;p className=\"error\"&gt;</code>.",
    starter: "import { useState, useEffect } from \"react\";\n\nfunction App() {\n  const [bookings, setBookings] = useState([]);\n  const [form, setForm] = useState({ name: \"\", service: \"\", day: \"\", time: \"\" });\n  const [error, setError] = useState(\"\");\n\n  async function load() {\n    const response = await fetch(\"/bookings\");\n    setBookings(await response.json());\n  }\n\n  // 1. Load the bookings when the page opens\n\n  // 2. Send the form\n  async function book() {\n\n  }\n\n  return (\n    <div>\n      <h1>Smile Clinic</h1>\n      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder=\"Name\" />\n\n    </div>\n  );\n}\n",
    hint: "The other three inputs have the same shape as the first. In book: send the form with fetch, read the answer, then use response.ok to choose between setError(data.error) and load().",
    answer: "import { useState, useEffect } from \"react\";\n\nfunction App() {\n  const [bookings, setBookings] = useState([]);\n  const [form, setForm] = useState({ name: \"\", service: \"\", day: \"\", time: \"\" });\n  const [error, setError] = useState(\"\");\n\n  async function load() {\n    const response = await fetch(\"/bookings\");\n    setBookings(await response.json());\n  }\n\n  useEffect(() => {\n    load();\n  }, []);\n\n  async function book() {\n    const response = await fetch(\"/bookings\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify(form)\n    });\n    const data = await response.json();\n    if (!response.ok) {\n      setError(data.error);\n      return;\n    }\n    setError(\"\");\n    load();\n  }\n\n  return (\n    <div>\n      <h1>Smile Clinic</h1>\n      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder=\"Name\" />\n      <input value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} placeholder=\"Service\" />\n      <input value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} placeholder=\"Day\" />\n      <input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder=\"Time\" />\n      <button onClick={book}>Book</button>\n      {error && <p className=\"error\">{error}</p>}\n      <ul>\n        {bookings.map((b) => (\n          <li key={b.id}>{b.day} {b.time}: {b.name}, {b.service}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}",
    check: async (t) => { const li = () => t.$$("li").map((x) => x.textContent), fill = async (...v) => { const i = t.$$("input"); for (let k = 0; k < 4; k++) await t.type(i[k], v[k]); await t.click(t.$("button")); await t.wait(80); }; if (li().length !== 1 || !/Lea/.test(li()[0])) return "Lea's booking should be on the page when it opens. Call load() in useEffect."; if (t.$$("input").length !== 4) return `Make four inputs. I see ${t.$$("input").length}.`; if (!t.$("button")) return "Add a button."; await fill("Marco", "Braces", "2027-04-01", "14:00"); if (!li().some((x) => /Marco/.test(x))) return "I booked Marco, but he is not in the list. Send the form, then load again."; await fill("Nina", "Braces", "2027-04-01", "14:00"); if (li().some((x) => /Nina/.test(x))) return "Nina got a time that was already taken."; const e = t.$(".error"); return !!(e && e.textContent.trim()) || "Nina's time was taken, but the page says nothing. Show the message in <p className=\"error\">."; },
    explain: ["Follow one click on Book, from the page to the database and back.", "The page sends a POST request with the form. The controller checks it and asks the model. The model saves it with SQL. The server answers 201, and the page loads the list again. If the time is taken, the server answers 409 and the page shows the message."]
  },
  {
    id: "app-7", kind: "react", title: "Open day", goal: "Add your own idea and present your system", project: true, mix: true, steps: ["code", "explain"], uses: ["app-6", "js-10", "js-11"], seed: clinicSeed, setup: () => [built("app-3"), built("app-4"), built("app-5")].join("\n"), start: () => built("app-6"),
    task: "This is your whole system, running for real: your table, your model, your API and your page. The clinic asks for two last things: show <code>Total bookings: 1</code> with the real number in a <code>&lt;p&gt;</code>, and change the heading to <strong>a name you choose</strong>. After that, try to break your app!",
    hint: "The number of bookings is bookings.length.",
    check: async (t) => { const total = () => (t.host.textContent.match(/Total bookings:\s*(\d+)/) || [])[1]; const h = t.$("h1"); if (!h || !h.textContent.trim() || h.textContent.trim() === "Smile Clinic") return "Change the heading to your own clinic name."; if (total() === undefined) return "I can't find Total bookings: with a number."; if (total() !== "1") return "There is 1 booking now, but the page says " + total() + "."; const i = t.$$("input"), v = ["Marco", "Braces", "2027-05-01", "15:00"]; for (let k = 0; k < 4; k++) await t.type(i[k], v[k]); await t.click(t.$("button")); await t.wait(80); return total() === "2" || "After a new booking, the total should be 2. Use bookings.length."; },
    explain: ["Interview question: “Tell me about a project you built.”", "I built a booking system for a clinic that had double bookings. The page is in React, the API is in Express, and the data is in SQL. I used MVC to keep the parts separate. One time can be booked only once, and both the server and the database check that. Staff routes are protected with a token from the environment. Next, I would add reminders with a queue."]
  }
]);

// ---------- Sort everything into place ----------
for (const l of MORE) {
  if (l.trace) TRACE[l.id] = l.trace;
  if (l.warm) WARMUP[l.id] = l.warm;
  if (l.quiz) QUIZ[l.id] = l.quiz;
  if (l.explain) EXPLAIN[l.id] = l.explain;
  GOALS[l.id] = l.goal;
  if (l.after) addAfter(l.after, l); else LESSONS.push(l);
}
LESSONS.find((l) => l.id === "app-7").answer = LESSONS.find((l) => l.id === "app-6").answer.replace("<h1>Smile Clinic</h1>", "<h1>Bright Smile Dental</h1>\n      <p>Total bookings: {bookings.length}</p>");
LESSONS.find((l) => l.id === "app-1").needs = ["sql", "react", "server"];
LESSONS.find((l) => l.id === "srv-1").needs = ["js"];
LESSONS.find((l) => l.id === "mix-5").title = "Booking list";
Object.assign(LESSONS.find((l) => l.id === "js-12"), { plan: ["Start with all the products", "Keep only the ones in stock", "Take only the names"], steps: ["learn", "order", "code", "explain"] });
Object.assign(LESSONS.find((l) => l.id === "sql-clinic"), { plan: ["Start from the bookings table", "Join the patients to get their names", "Keep only the confirmed bookings", "Sort by day"], steps: P });
Object.assign(LESSONS.find((l) => l.id === "mix-5"), { plan: ["Read the bookings from the database", "Show them in a list", "Keep the typed name in state", "On click, insert the name", "Read the table again and update the page"], steps: P });
const TRACKS = ["web", "js", "git", "sql", "react", "mix", "server", "ship", "solo", "build"];
LESSONS.sort((a, b) => TRACKS.indexOf(a.track) - TRACKS.indexOf(b.track));

BADGES.push(
  { id: "web", name: "Page Builder", how: "Finish all web page levels", icon: "page", got: (s) => s.done.web },
  { id: "server", name: "Backend Builder", how: "Finish all backend levels", icon: "server", got: (s) => s.done.server },
  { id: "bugs", name: "Bug Hunter", how: "Finish every Fix it level", icon: "wrench", got: (s) => s.bugs },
  { id: "talk", name: "Interview Ready", how: "Answer 15 interview questions well", icon: "speech", got: (s) => s.talks >= 15 },
  { id: "app", name: "Full-Stack Developer", how: "Finish the clinic app", icon: "road", got: (s) => s.done.build }
);
RANKS[1].xp = 400; RANKS[2].xp = 2500; RANKS[3].xp = 6500;

// ---------- Interview practice ----------
const INTERVIEW = [
  ["web", "What is the difference between HTML, CSS and JavaScript?", "HTML is the structure of the page, CSS is the style, and JavaScript is the behavior. A button is HTML, its color is CSS, and what happens on a click is JavaScript."],
  ["web", "How do you make a page work on a phone?", "I use flexible layouts with flex or grid, avoid fixed widths, and add media queries for small screens. I also test with a real phone size, because buttons need to be easy to tap."],
  ["js", "What is the difference between let and const?", "const can't be given a new value, and let can. I use const by default, and let only when the value must change. An object in a const can still have its details changed."],
  ["js", "What is the difference between == and ===?", "=== compares the value and the type. == changes the types first, so \"1\" == 1 is true. I use === to avoid surprises."],
  ["js", "When do you use map, filter and find?", "map changes every item and gives a new list. filter keeps the items that match. find gives the first match, or undefined, so I check for that."],
  ["js", "What does async and await do?", "Some work takes time, like a request. await waits for the answer before the next line, but it doesn't freeze the page. The function must be async, and I use try and catch for errors."],
  ["react", "What are props and state?", "Props come from the parent, and the component can't change them. State belongs to the component. When state changes, React draws the component again."],
  ["react", "Why do you need a key in a list?", "The key tells React which item is which. When the list changes, React can update the right item. A stable id is best, because an index can cause bugs when the order changes."],
  ["react", "What does useEffect do?", "It runs code after the page is drawn, for example to load data. The list at the end says when to run it again. An empty list means only one time."],
  ["react", "Why should you not change state directly?", "React compares the old and new state. If I push into the same list, React sees the same list and doesn't draw again. So I make a new list with the three dots."],
  ["sql", "What is a primary key and a foreign key?", "A primary key is different for every row. A foreign key is a column that points to the primary key of another table, like customer_id in orders."],
  ["sql", "What does JOIN do?", "It combines rows from two tables that match on a column. An inner join gives only the matches. A left join keeps all rows from the first table, also when there is no match."],
  ["sql", "What is SQL injection, and how do you stop it?", "It is when someone types SQL into a form, and the app runs it. I never put user text directly in the query. I use placeholders, so the database treats it as data only."],
  ["sql", "What is an index?", "It is like the index of a book. The database finds rows faster without reading the whole table. It makes writing a bit slower and uses space, so I add it to columns that I search often."],
  ["server", "What is MVC?", "It splits an app into three parts. The model works with the data, the view is what people see, and the controller takes the request, uses the model and sends the answer. Each part has one job, so the code is easier to change and test."],
  ["server", "What is the difference between GET and POST?", "GET reads data and should not change anything, so it is safe to repeat. POST sends data in the body to create something. Sending a POST twice can create two records."],
  ["server", "What is the difference between PUT and PATCH?", "PUT replaces the whole thing. PATCH changes only the parts you send."],
  ["server", "What do the status codes 200, 201, 400, 401, 403, 404, 409, 429 and 500 mean?", "200 is OK, and 201 is created. 400 is bad data, 401 is not signed in, 403 is not allowed, 404 is not found, 409 is a conflict, and 429 is too many requests. 500 means the server failed."],
  ["server", "What is a REST API?", "It is a way to design an API with addresses for things, like /bookings/5, and HTTP methods for actions, like GET and DELETE. The server doesn't remember earlier requests, so each request has everything it needs."],
  ["server", "What is the difference between authentication and authorization?", "Authentication checks who you are, like a login. Authorization checks what you can do, like admin only. A failed login check is 401, and a missing permission is 403."],
  ["server", "How do you store passwords?", "Never as normal text. I use a slow hash with a salt, like bcrypt or argon2. At login I compare the typed password with the hash. For many projects, I use a trusted login service."],
  ["server", "What is a queue, and when do you use one?", "It is a line of jobs. The server adds a job and answers right away, and a worker does it later. I use it for slow work like emails or reports, and to survive a sudden rush. Jobs can also be tried again when they fail."],
  ["server", "What happens when a server gets too many requests, and what do you do?", "It runs out of CPU, memory or database connections, so it gets slow and then fails. I add rate limits, cache common answers, move slow work to a queue, and add servers behind a load balancer. First I measure, to find the real limit."],
  ["server", "What is caching, and what can go wrong?", "It keeps a copy of an answer, so the slow work happens less often. The problem is old data. So I clear the cache when the data changes, or let it expire after some time."],
  ["server", "What is a load balancer?", "It stands in front of many servers and shares the requests between them. If one server fails, it sends people to the others. For that, the servers should not keep important data only in their own memory."],
  ["server", "What is CORS?", "It is a rule in the browser. A page from one address can't read answers from another address, unless that server allows it with special headers. The server sets which addresses are allowed."],
  ["ship", "What is a merge conflict, and how do you fix it?", "It happens when two branches change the same lines. Git can't choose. I open the file, decide what the right code is, remove the marks, test it and commit. Small and frequent merges help to avoid it."],
  ["ship", "How do you find a bug?", "First I repeat it, so I know the steps. I read the error, check the console and the network tab, and make the problem smaller until I find the line. After the fix, I add a test so it doesn't come back."],
  ["ship", "Where do you keep API keys?", "In environment variables on the server, never in the code or in the frontend. The .env file is ignored by Git. If a key leaks, I make a new one right away."],
  ["build", "Tell me about a hard problem you solved.", "Use a story: the situation, the problem, what you did, and the result. For example: two patients could book the same time. I added a check in the API and a UNIQUE rule in the database, and tested both. Double bookings became impossible."]
].map(([topic, q, a], i) => ({ id: "iv-" + i, topic, q, a }));
