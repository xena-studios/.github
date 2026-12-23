#!/usr/bin/env node
// Checks the profile and the community files. No dependencies: Node 24 is all it needs.
//
//   node scripts/check.mjs            # every local link and file is there
//   node scripts/check.mjs --online   # and every outside image and page answers (CI runs this)
//
// The profile shows images from other repositories (the brand repo, a product's press kit),
// so a file moved there breaks it here: --online catches that.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const online = process.argv.includes("--online");
const problems = [];

/** Every Markdown file, outside .git. */
function markdown(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === ".git" || name === "node_modules") return [];
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdown(path);
    return name.endsWith(".md") ? [path] : [];
  });
}

// Sites the profile links before they're up: --online names them without checking them. Take one
// out once it answers.
const notUpYet = new Set(["https://infusionmc.net"]);

const outside = new Set();
for (const file of markdown(root)) {
  const doc = relative(root, file);
  const text = readFileSync(file, "utf8");
  const targets = [
    ...text.matchAll(/\]\(([^)\s]+)\)/g),
    ...text.matchAll(/(?:src|srcset)="([^"]+)"/g),
  ].map((m) => m[1]);
  for (const target of targets) {
    if (target.startsWith("#") || target.startsWith("mailto:")) continue;
    if (/^https?:/.test(target)) {
      outside.add(target);
      continue;
    }
    const path = resolve(dirname(file), target.split("#")[0]);
    if (!existsSync(path)) problems.push(`${doc} links ${target}, which isn't there`);
    else if (relative(root, path).startsWith("..")) problems.push(`${doc} links outside the repo: ${target}`);
  }
}

// GitHub shows the default community files only from these names.
for (const name of ["CODE_OF_CONDUCT.md", "CONTRIBUTING.md", "SECURITY.md", "SUPPORT.md", "profile/README.md"]) {
  if (!existsSync(join(root, name))) problems.push(`${name} is missing`);
}

if (online) {
  const urls = [...outside].filter((url) => !notUpYet.has(url));
  let next = 0;
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (next < urls.length) {
        const url = urls[next++];
        try {
          const res = await fetch(url, {
            method: "GET",
            redirect: "follow",
            headers: { "user-agent": "xena-github-check (+https://xenastudios.co)" },
          });
          if (!res.ok) problems.push(`${url} answered ${res.status}`);
          await res.body?.cancel();
        } catch (e) {
          problems.push(`${url}: ${e instanceof Error ? e.message : e}`);
        }
      }
    }),
  );
}

if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  process.exit(1);
}
const skipped = [...outside].filter((url) => notUpYet.has(url));
console.log(`ok${online ? `, ${outside.size - skipped.length} outside links answer` : ""}`);
if (online && skipped.length) console.log(`not checked, not up yet: ${skipped.join(", ")}`);
