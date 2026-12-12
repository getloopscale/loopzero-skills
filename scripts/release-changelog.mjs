#!/usr/bin/env node
// Moves the entries under `## [Unreleased]` of a Keep a Changelog file into a `## [<version>] - <date>`
// section, for the version `changeset version` just wrote into the manifest. Run by
// `version-packages` right after `changeset version`, which leaves this file alone because
// `.changeset/config.json` sets `"changelog": false`: the hand-written Keep a Changelog file stays
// the one record, and the release commit carries its own notes.
//
// An empty `[Unreleased]` is not an error (a release can carry no consumer-visible change), so the
// script then writes nothing. A version that already has a section is an error, because moving the
// entries under it would merge two releases into one record.
//
// Usage: node release-changelog.mjs <CHANGELOG.md> <package.json>
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function releaseChangelog(changelog, version, date) {
  const lines = changelog.split("\n");
  const start = lines.findIndex((line) => /^## \[Unreleased\]/i.test(line));
  if (start === -1) throw new Error("the changelog has no `## [Unreleased]` section");
  let end = lines.findIndex((line, index) => index > start && /^## /.test(line));
  if (end === -1) end = lines.length;
  const body = lines.slice(start + 1, end);
  const hasEntries = body.some((line) => line.trim() !== "" && !/^###\s/.test(line));
  if (!hasEntries) return changelog;
  const escaped = version.replace(/[.+]/g, "\\$&");
  if (lines.some((line) => new RegExp(`^## \\[${escaped}\\]`).test(line))) {
    throw new Error(`the changelog already has a section for ${version}`);
  }
  while (body.length > 0 && body[0].trim() === "") body.shift();
  while (body.length > 0 && body[body.length - 1].trim() === "") body.pop();
  return [
    ...lines.slice(0, start + 1),
    "",
    `## [${version}] - ${date}`,
    "",
    ...body,
    "",
    ...lines.slice(end),
  ].join("\n");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [changelogPath, manifestPath] = process.argv.slice(2);
  if (!changelogPath || !manifestPath) {
    console.error("usage: release-changelog.mjs <CHANGELOG.md> <package.json>");
    process.exit(2);
  }
  const { version } = JSON.parse(readFileSync(manifestPath, "utf8"));
  const before = readFileSync(changelogPath, "utf8");
  const after = releaseChangelog(before, version, new Date().toISOString().slice(0, 10));
  if (after === before) {
    console.log(`${changelogPath}: [Unreleased] is empty, nothing to move for ${version}`);
  } else {
    writeFileSync(changelogPath, after);
    console.log(`${changelogPath}: [Unreleased] moved under [${version}]`);
  }
}
