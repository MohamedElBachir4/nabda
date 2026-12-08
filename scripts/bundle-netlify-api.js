"use strict";

/**
 * Bundle the Express API into a single Netlify Function file.
 * Copies Prisma client next to the function so Netlify can resolve it at runtime.
 */
const path = require("path");
const fs = require("fs");
const esbuild = require(path.join(__dirname, "../api/node_modules/esbuild"));

const root = path.join(__dirname, "..");
const functionsDir = path.join(root, "netlify", "functions");
const outfile = path.join(functionsDir, "api.js");
const apiNm = path.join(root, "api", "node_modules");
const fnNm = path.join(functionsDir, "node_modules");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true });
}

async function main() {
  fs.mkdirSync(functionsDir, { recursive: true });

  await esbuild.build({
    entryPoints: [path.join(root, "api", "src", "lambda.ts")],
    outfile,
    bundle: true,
    platform: "node",
    target: "node20",
    format: "cjs",
    sourcemap: false,
    external: ["@prisma/client", ".prisma/client"],
    logLevel: "info",
  });

  // Ship Prisma next to the function for reliable resolution on Netlify
  copyDir(path.join(apiNm, "@prisma"), path.join(fnNm, "@prisma"));
  copyDir(path.join(apiNm, ".prisma"), path.join(fnNm, ".prisma"));

  console.log("Bundled Netlify function →", path.relative(root, outfile));
  console.log("Copied Prisma client into netlify/functions/node_modules");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
