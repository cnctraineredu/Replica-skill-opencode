# OpenCode ECC

ECC-style agent system for OpenCode: agents, commands, skills, hooks, tools, memory and security.

Português: [LEIA-ME.md](./LEIA-ME.md)

## What is this?

A complete agent operating system for OpenCode, inspired by [ECC](https://github.com/affaan-m/ECC) (the Claude Code agent harness). It brings the same concepts — **skills, agents, commands, hooks, custom tools, instincts, verification loops** — to OpenCode.

## What's inside

| Component | Count | What it does |
|-----------|-------|--------------|
| Agents | 12 | build, planner, architect, code-reviewer, security-reviewer, tdd-guide, build-error-resolver, e2e-runner, doc-updater, refactor-cleaner, loop-operator, harness-optimizer |
| Commands | 27 | /plan, /tdd, /code-review, /security, /build-fix, /e2e, /refactor-clean, /orchestrate, /learn, /checkpoint, /verify, /eval, /update-docs, /test-coverage, /skill-create, /instinct-*, /evolve, /promote, /projects, /quality-gate, /harness-audit, /setup-pm, /go-review, /rust-review, /model-route, /loop-start, /loop-status |
| Skills | 6 (+12 replica-*) | tdd-workflow, security-review, strategic-compact, verification-loop, api-design, e2e-testing |
| Hooks | 6 | prettier, typescript-check, console-log-audit, session-context, notification-idle, git-push-reminder |
| Tools | 8 | run-tests, check-coverage, security-audit, format-code, lint-check, git-summary, changed-files, dependency-analyzer |

The repo also includes the **Replica Skill Pack** (12 skills for clean-room app cloning: recon → architect → design → build → backend → test → diff → entrepreneur → brand → launch → deploy).

## Installation

### Option 1: Direct clone (recommended)

```bash
git clone https://github.com/cnctraineredu/Replica-skill-opencode.git
cd Replica-skill-opencode
opencode
```

OpenCode automatically loads `.opencode/opencode.json` and the skills in `.opencode/skills/` and `skills/`.

### Option 2: Per-project

```bash
# In your project root
mkdir -p .opencode
cp -r /path/to/Replica-skill-opencode/.opencode/* .opencode/
```

### Option 3: Global (all projects)

```bash
# Windows (PowerShell)
Copy-Item -Path ".opencode" -Destination "$env:USERPROFILE\.config\opencode\" -Recurse -Force

# Linux/macOS
cp -r .opencode ~/.config/opencode/
```

Or use the installer scripts:

```bash
# Windows
powershell -ExecutionPolicy Bypass -File scripts/install.ps1

# Linux/macOS
bash scripts/install.sh
```

## Quick start

```bash
/plan "Add user registration with email and password"
/tdd
/code-review
/security
/verify
```

## Replica Skill Pack (app cloning)

The 12 `replica-*` skills let you clone any app clean-room style:

```
replica-recon → replica-architect → replica-design → replica-build →
replica-backend → replica-test → replica-diff → replica-entrepreneur →
replica-brand → replica-launch → replica-deploy
```

See [LEIA-ME.md](./LEIA-ME.md) for the full workflow in Portuguese.

## Configuration

Edit `.opencode/opencode.json` to customize agents, commands, instructions, skills, and hooks.

```json
{
  "instructions": [".opencode/instructions/SYSTEM.md"],
  "agent": { "build": { "prompt": ".opencode/agents/build/INSTRUCTIONS.md" } },
  "command": { "plan": { "prompt": ".opencode/commands/plan.md" } },
  "hooks": { "enabled": true, "profile": "standard" }
}
```

## License

MIT — same as the original [replica-skill](https://github.com/Jakeschincariol/replica-skill).

## Credits

- **ECC** (affaan-m/ECC) — agent harness system that inspired this OpenCode port
- **Jake Schincariol** — [replica-skill](https://github.com/Jakeschincariol/replica-skill) (original Claude Code skills)
- **OpenCode team** — excellent platform for agents/skills
