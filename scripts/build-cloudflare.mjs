import { readFileSync, readdirSync } from "node:fs";
import { parseEnv } from "node:util";
import { spawnSync } from "node:child_process";

const mode = process.argv[2];

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

if (!["local", "production"].includes(mode)) {
  fail("Specify local or production build mode.");
}

const isProduction = mode === "production";

const envFile = isProduction
  ? ".env.production.local"
  : ".env.local";

const allowedVariables = new Set([
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_TEST_MODE",
]);

const privateVariables = [
  "TURNSTILE_SECRET_KEY",
  "GOOGLE_SHEETS_API_SECRET",
  "GOOGLE_SHEETS_WEB_APP_URL",
  "GMAIL_USER",
  "GMAIL_APP_PASSWORD",
];

function readConfig(file) {
  try {
    return parseEnv(readFileSync(file, "utf8"));
  } catch {
    fail(`Unable to read ${file}.`);
  }
}

// Inspect every root .env file before building.
const envFiles = readdirSync(".").filter(
  (name) => name === ".env" || name.startsWith(".env.")
);

for (const file of envFiles) {
  const values = readConfig(file);

  for (const name of Object.keys(values)) {
    if (!allowedVariables.has(name)) {
      fail(`Unapproved build variable ${name} in ${file}.`);
    }
  }
}

const localConfig = readConfig(".env.local");
const productionConfig = readConfig(".env.production.local");

// Recognise official dummy site key formats.
const dummyPattern = /^[123]x0+(AA|AB|BB|FF)$/;

if (
  !localConfig.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  !dummyPattern.test(localConfig.NEXT_PUBLIC_TURNSTILE_SITE_KEY)
) {
  fail("Local configuration requires a dummy site key.");
}

if (localConfig.TURNSTILE_TEST_MODE !== "true") {
  fail("Local test mode must be true.");
}

if (
  !productionConfig.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  dummyPattern.test(productionConfig.NEXT_PUBLIC_TURNSTILE_SITE_KEY)
) {
  fail("Production configuration requires a real site key.");
}

if (productionConfig.TURNSTILE_TEST_MODE !== "false") {
  fail("Production test mode must be false.");
}

const config = isProduction
  ? productionConfig
  : localConfig;

const siteKey = config.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const testMode = config.TURNSTILE_TEST_MODE;

// Explicitly select the compile-time build mode.
const buildEnv = {
  ...process.env,
  UKDBUK_BUILD_MODE: mode,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: siteKey,
  TURNSTILE_TEST_MODE: testMode,
};

delete buildEnv.NODE_ENV;

// Remove known private runtime credentials
// from both local and production build environments.
for (const name of privateVariables) {
  delete buildEnv[name];
}

console.log("----------------------------------------");
console.log(`UKDBUK Cloudflare build: ${mode}`);
console.log(`Compile-time build mode: ${mode}`);
console.log(`Environment file: ${envFile}`);
console.log(`Turnstile test mode: ${testMode}`);
console.log("Environment file validation: PASSED");
console.log("Site key validation: PASSED");
console.log("Private build environment cleanup: PASSED");
console.log("----------------------------------------");

const result = spawnSync(
  "npx",
  ["--no-install", "opennextjs-cloudflare", "build"],
  {
    env: buildEnv,
    stdio: "inherit",
  }
);

if (result.error || result.status !== 0) {
  fail("Cloudflare build failed.");
}

console.log(`SUCCESS: ${mode} Cloudflare build completed.`);