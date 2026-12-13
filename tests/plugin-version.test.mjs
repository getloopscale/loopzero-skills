// The Claude Code plugin manifest carries a version of its own, and Claude Code reads it to decide
// whether an installed plugin is out of date. `npm run version-packages` copies the npm version into
// it, so the plugin and the package that ships it never name two different releases.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { syncPluginVersion } from "../scripts/sync-plugin-version.mjs";

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));

test("the plugin manifest names the same version as package.json", () => {
  assert.equal(read(".claude-plugin/plugin.json").version, read("package.json").version);
});

test("syncPluginVersion writes the package version and keeps every other field and the layout", () => {
  const manifest = `${JSON.stringify({ name: "x", version: "0.9.2", keywords: ["a"] }, null, 2)}\n`;
  assert.equal(
    syncPluginVersion(manifest, "0.1.1"),
    `${JSON.stringify({ name: "x", version: "0.1.1", keywords: ["a"] }, null, 2)}\n`,
  );
});

test("syncPluginVersion refuses a manifest without a version field", () => {
  assert.throws(() => syncPluginVersion('{"name":"x"}\n', "0.1.1"), /no `version`/);
});
