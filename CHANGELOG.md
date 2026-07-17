# Changelog

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed
- Tool example used the wrong spec field `execute` — the canonical `Tool.create` field is `handler` (returns a string, or a typed value with `outputSchema`). Corrected in the skill (0.1.1).

## [0.1.0]

### Added
- Initial release. The `loopzero-sdk` authoring skill for `@getloopscale/loopzero-sdk`, authored against the shipped type declarations (Agent.create/prompt, Tool.create with Zod, streaming SDKMessage events, run.wait/cancel, MCP servers, subagents, cron, memory/context/skills, resource disposal, LoopZeroAgentError hierarchy, and anti-patterns).
- npx installer (`@getloopscale/loopzero-skill`): `npx @getloopscale/loopzero-skill` copies the skill into `~/.claude/skills` (personal, all projects); `--project` targets `./.claude/skills`; `--force` overwrites.
- Also distributable as a native Claude Code plugin via the `loopzero` marketplace (`/plugin marketplace add getloopscale/loopzero-skill` + `/plugin install loopzero-sdk@getloopscale`).
