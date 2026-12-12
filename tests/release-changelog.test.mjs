// The changelog step of `npm run version-packages`: changesets bumps the version and this moves the
// hand-written [Unreleased] entries under it, so the Keep a Changelog file stays the release record.
import assert from "node:assert/strict";
import { test } from "node:test";
import { releaseChangelog } from "../scripts/release-changelog.mjs";

const CHANGELOG = [
  "# Changelog",
  "",
  "Intro.",
  "",
  "## [Unreleased]",
  "",
  "### Fixed",
  "",
  "- The installer links on Windows.",
  "",
  "## [0.1.0] - 2026-11-30",
  "",
  "- First release.",
  "",
].join("\n");

test("moves the [Unreleased] entries under the new version and keeps an empty [Unreleased]", () => {
  const out = releaseChangelog(CHANGELOG, "0.1.1", "2026-12-12");
  assert.equal(
    out,
    [
      "# Changelog",
      "",
      "Intro.",
      "",
      "## [Unreleased]",
      "",
      "## [0.1.1] - 2026-12-12",
      "",
      "### Fixed",
      "",
      "- The installer links on Windows.",
      "",
      "## [0.1.0] - 2026-11-30",
      "",
      "- First release.",
      "",
    ].join("\n"),
  );
});

test("writes nothing when [Unreleased] holds only empty category headings", () => {
  const empty = CHANGELOG.replace("- The installer links on Windows.\n", "");
  assert.equal(releaseChangelog(empty, "0.1.1", "2026-12-12"), empty);
});

test("refuses a version that already has a section", () => {
  assert.throws(() => releaseChangelog(CHANGELOG, "0.1.0", "2026-12-12"), /already has a section for 0\.1\.0/);
});

test("refuses a changelog without [Unreleased]", () => {
  assert.throws(() => releaseChangelog("# Changelog\n\n## [0.1.0]\n", "0.1.1", "2026-12-12"), /no `## \[Unreleased\]`/);
});

test("moves the last section when nothing follows it", () => {
  const out = releaseChangelog("# Changelog\n\n## [Unreleased]\n\n- Only entry.\n", "0.1.1", "2026-12-12");
  assert.equal(out, "# Changelog\n\n## [Unreleased]\n\n## [0.1.1] - 2026-12-12\n\n- Only entry.\n");
});
