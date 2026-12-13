#!/usr/bin/env node
// Copies the npm version into the Claude Code plugin manifest. Run by `version-packages` after
// `changeset version`, so `.claude-plugin/plugin.json` always names the release that ships it.
//
// Usage: node sync-plugin-version.mjs <plugin.json> <package.json>
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function syncPluginVersion(manifest, version) {
  const plugin = JSON.parse(manifest);
  if (typeof plugin.version !== "string") {
    throw new Error("the plugin manifest has no `version` field to keep in step with package.json");
  }
  plugin.version = version;
  return `${JSON.stringify(plugin, null, 2)}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [pluginPath, manifestPath] = process.argv.slice(2);
  if (!pluginPath || !manifestPath) {
    console.error("usage: sync-plugin-version.mjs <plugin.json> <package.json>");
    process.exit(2);
  }
  const { version } = JSON.parse(readFileSync(manifestPath, "utf8"));
  writeFileSync(pluginPath, syncPluginVersion(readFileSync(pluginPath, "utf8"), version));
  console.log(`${pluginPath}: version ${version}`);
}
