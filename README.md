<p align="center">
  <a href="https://getloopscale.com">
    <img src="https://getloopscale.com/logo-128.png" alt="LoopZero" height="80" />
  </a>
</p>

<h1 align="center">loopzero-sdk skill for Claude Code</h1>

<p align="center">
  <strong>Install once, and Claude Code writes correct <code>@getloopscale/loopzero-sdk</code> code.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-Apache--2.0-blue?style=flat-square"></a>
  <img alt="Claude Code" src="https://img.shields.io/badge/Claude%20Code-plugin-6B48FF?style=flat-square">
</p>

---

A [Claude Code](https://code.claude.com) plugin that teaches your assistant the [`@getloopscale/loopzero-sdk`](https://www.npmjs.com/package/@getloopscale/loopzero-sdk) surface — the TypeScript SDK for the LoopZero agent harness. It loads accurate, up-to-date knowledge (verified against the shipped type declarations) so Claude writes correct SDK code without you scaffolding a `.claude/` directory into every project.

## What it knows

`Agent.create` / `Agent.prompt` · `Tool.create` with Zod schemas · streaming `SDKMessage` events (`system` / `user` / `assistant` / `thinking` / `tool_call` / `status` / `task` / `request`) · `run.wait` / `run.cancel` · MCP servers · subagents · cron jobs · memory / context / skills · resource disposal (`await using`) · the `LoopZeroAgentError` hierarchy · and the anti-patterns to avoid (no `new Agent()`, no removed `define*` factories, no `@getloopscale/loopzero-sdk/internal/*` imports).

## Install

```text
/plugin marketplace add getloopscale/loopzero-skill
/plugin install loopzero-sdk@getloopscale
```

Then start writing SDK code — the skill loads automatically when you work with `@getloopscale/loopzero-sdk`, or invoke it directly with `/loopzero-sdk`. Run `/reload-plugins` if you installed it mid-session.

## Why a plugin (vs `npx loopzero-init-claude`)

`loopzero-init-claude` scaffolds SDK knowledge **into each project's** `.claude/`. This plugin installs the same expertise **once, globally**, so every project's Claude Code has it — nothing committed to your repo, one place to update.

## Staying accurate

The skill is authored against the exported types of `@getloopscale/loopzero-sdk`, which are the canonical contract. When the SDK ships a breaking surface change (a new major), regenerate the skill from the current type declarations and cut a new plugin version. The skill deliberately covers only verified-real exports — it will not teach a subpath or factory that isn't in the shipped `.d.ts`.

## License

Apache-2.0 — see [LICENSE](LICENSE).

## Links

- SDK: [`@getloopscale/loopzero-sdk`](https://www.npmjs.com/package/@getloopscale/loopzero-sdk) · [source](https://github.com/getloopscale/loopzero-sdk)
- LoopZero: [getloopscale.com](https://getloopscale.com) · [Discord](https://discord.getloopscale.com/)
