# AGENTS.md — Instructions for agents working on this repo

This repo is the **OpenCode ECC** plugin: an agent operating system for OpenCode (skills, agents, commands, hooks, tools, verification loops).

## Repo structure

```
.opencode/
  opencode.json        # Main config: agents, commands, instructions, skills, hooks
  agents/              # Agent definitions (INSTRUCTIONS.md each)
  commands/            # Slash commands (.md each)
  instructions/        # System instructions
  skills/              # ECC skills (tdd-workflow, security-review, etc.)
  hooks/               # Hook scripts (.js)
  tools/               # Custom tools (.ts)
  index.ts             # Plugin entry point
  package.json
  README.md
scripts/               # install.ps1, install.sh, build.js
skills/                # Replica skill pack (replica-*)
README.md              # English
LEIA-ME.md             # Portuguese
AGENTS.md              # This file
LICENSE
```

## How to add a new agent

1. Create `.opencode/agents/<name>/INSTRUCTIONS.md`
2. Register it in `.opencode/opencode.json` under `"agent"`
3. Optionally add a command in `.opencode/commands/<name>.md` and register under `"command"`

## How to add a new command

1. Create `.opencode/commands/<name>.md`
2. Register it in `.opencode/opencode.json` under `"command"`

## How to add a new skill

1. Create `.opencode/skills/<name>/SKILL.md`
2. Optionally add `skill.json`
3. Add the path to `"instructions"` in `opencode.json` or to `"skills.paths"`

## Testing

- Run `node scripts/build.js` to validate structure
- OpenCode loads `.opencode/opencode.json` automatically when running inside this repo
- Test commands: `/plan`, `/tdd`, `/code-review`, `/security`, `/verify`

## Conventions

- Commits: `feat: ...`, `fix: ...`, `refactor: ...`, `docs: ...`
- Agent instructions in English (INSTRUCTIONS.md)
- Command files in English (.md)
- User-facing docs: README.md (EN) + LEIA-ME.md (PT-BR)

## License

MIT
