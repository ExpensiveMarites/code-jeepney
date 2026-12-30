// Vercel runs this before it publishes. It writes config.js from the project settings (environment variables).
const fs = require("fs");
const { SUPABASE_URL, SUPABASE_PUBLIC_KEY } = process.env;
if (SUPABASE_URL && SUPABASE_PUBLIC_KEY) {
  if (/^sb_secret_|service_role/.test(SUPABASE_PUBLIC_KEY)) throw new Error("This is a secret key. Use the publishable key.");
  fs.writeFileSync("config.js", `const CLOUD = ${JSON.stringify({ url: SUPABASE_URL, key: SUPABASE_PUBLIC_KEY })};\n`);
  console.log("config.js is ready");
} else console.log("No Supabase settings: the game will work without a login");
