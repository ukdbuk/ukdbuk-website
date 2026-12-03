import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { spawn } from "node:child_process";

const envFile = ".dev.vars";

let config;

try {
  config = parseEnv(readFileSync(envFile, "utf8"));
} catch {
  console.error("ERROR: Unable to read local runtime configuration.");
  process.exit(1);
}

const requiredVariables = [
  "GOOGLE_SHEETS_API_SECRET",
  "GOOGLE_SHEETS_WEB_APP_URL",
  "TURNSTILE_SECRET_KEY",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_TEST_MODE",
];

for (const name of requiredVariables) {
  if (!config[name]?.trim()) {
    console.error(`ERROR: Missing ${name}.`);
    process.exit(1);
  }
}

if (config.TURNSTILE_TEST_MODE !== "true") {
  console.error("ERROR: Local Turnstile test mode must be enabled.");
  process.exit(1);
}

// Recognise official dummy site key formats.
const dummySiteKeyPattern = /^[123]x0+(AA|AB|BB|FF)$/;

if (
  !dummySiteKeyPattern.test(
    config.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  )
) {
  console.error("ERROR: Local development requires a dummy site key.");
  process.exit(1);
}

// Prevent real production Turnstile secrets
// from being used during local development.
const dummySecretPattern = /^[123]x0+AA$/;

if (!dummySecretPattern.test(config.TURNSTILE_SECRET_KEY)) {
  console.error("ERROR: Local development requires a dummy Turnstile secret.");
  process.exit(1);
}

const runtimeEnv = {
  ...process.env,
};

for (const name of requiredVariables) {
  runtimeEnv[name] = config[name];
}

// Explicitly select local compile-time mode.
runtimeEnv.UKDBUK_BUILD_MODE = "local";

delete runtimeEnv.NODE_ENV;

console.log("----------------------------------------");
console.log("UKDBUK Next.js local development");
console.log("Compile-time build mode: local");
console.log("Runtime configuration: .dev.vars");
console.log("Turnstile test mode: true");
console.log("Configuration validation: PASSED");
console.log("----------------------------------------");

const child = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "dev",
    "--hostname",
    "127.0.0.1",
  ],
  {
    env: runtimeEnv,
    stdio: "inherit",
  }
);

child.on("error", () => {
  console.error("ERROR: Unable to start Next.js.");
  process.exitCode = 1;
});

child.on("exit", (code, signal) => {
  process.exitCode = code ?? (signal === "SIGINT" ? 130 : 1);
});