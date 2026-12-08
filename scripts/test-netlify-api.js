"use strict";

/**
 * Local smoke test for the Netlify Function wrapper (no DB schema changes).
 * Usage (from repo root): node scripts/test-netlify-api.js
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const envPath = path.join(root, "api", ".env");

if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

const { handler } = require(path.join(root, "netlify", "functions", "api"));

function makeEvent({ method, path: reqPath, body, headers = {} }) {
  return {
    httpMethod: method,
    path: reqPath,
    rawUrl: `https://example.netlify.app${reqPath}`,
    headers: {
      "content-type": "application/json",
      ...headers,
    },
    body: body == null ? null : JSON.stringify(body),
    isBase64Encoded: false,
  };
}

async function invoke(label, event) {
  const res = await handler(event, {});
  const status = res.statusCode;
  let parsed = res.body;
  try {
    parsed = JSON.parse(res.body);
  } catch {
    /* keep text */
  }
  console.log(`\n=== ${label} ===`);
  console.log("status:", status);
  console.log(
    "body:",
    typeof parsed === "string" ? parsed.slice(0, 300) : JSON.stringify(parsed).slice(0, 500),
  );
  return { status, body: parsed };
}

(async () => {
  const health = await invoke("GET /api/health", makeEvent({ method: "GET", path: "/api/health" }));
  if (health.status !== 200 || !health.body?.ok) {
    console.error("HEALTH_FAILED");
    process.exit(1);
  }

  const email = `netlify-test-${Date.now()}@nabda.app`;
  const password = "test1234";

  const register = await invoke(
    "POST /api/auth/register",
    makeEvent({
      method: "POST",
      path: "/api/auth/register",
      body: { email, password, name: "Netlify Test" },
    }),
  );
  if (register.status !== 201 || !register.body?.token) {
    console.error("REGISTER_FAILED");
    process.exit(1);
  }

  const login = await invoke(
    "POST /api/auth/login",
    makeEvent({
      method: "POST",
      path: "/api/auth/login",
      body: { email, password },
    }),
  );
  if (login.status !== 200 || !login.body?.token) {
    console.error("LOGIN_FAILED");
    process.exit(1);
  }

  const me = await invoke(
    "GET /api/auth/me",
    makeEvent({
      method: "GET",
      path: "/api/auth/me",
      headers: { authorization: `Bearer ${login.body.token}` },
    }),
  );
  if (me.status !== 200 || !me.body?.user?.email) {
    console.error("ME_FAILED");
    process.exit(1);
  }

  const journal = await invoke(
    "POST /api/journal/entries",
    makeEvent({
      method: "POST",
      path: "/api/journal/entries",
      headers: { authorization: `Bearer ${login.body.token}` },
      body: {
        date: new Date().toISOString(),
        week: 12,
        text: "اختبار Netlify Function",
        mood: "happy",
      },
    }),
  );
  if (journal.status !== 201 || !journal.body?.id) {
    console.error("JOURNAL_FAILED");
    process.exit(1);
  }

  console.log("\nALL_API_SMOKE_TESTS_PASSED");
})().catch((err) => {
  console.error("SMOKE_TEST_ERROR", err);
  process.exit(1);
});
