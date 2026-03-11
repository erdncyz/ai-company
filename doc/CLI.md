# CLI Reference

Ai Company CLI now supports both:

- instance setup/diagnostics (`onboard`, `doctor`, `configure`, `env`, `allowed-hostname`)
- control-plane client operations (issues, approvals, agents, activity, dashboard)

## Base Usage

Use repo script in development:

```sh
pnpm aicompany --help
```

First-time local bootstrap + run:

```sh
pnpm aicompany run
```

Choose local instance:

```sh
pnpm aicompany run --instance dev
```

## Deployment Modes

Mode taxonomy and design intent are documented in `doc/DEPLOYMENT-MODES.md`.

Current CLI behavior:

- `aicompany onboard` and `aicompany configure --section server` set deployment mode in config
- runtime can override mode with `AICOMPANY_DEPLOYMENT_MODE`
- `aicompany run` and `aicompany doctor` do not yet expose a direct `--mode` flag

Target behavior (planned) is documented in `doc/DEPLOYMENT-MODES.md` section 5.

Allow an authenticated/private hostname (for example custom Tailscale DNS):

```sh
pnpm aicompany allowed-hostname dotta-macbook-pro
```

All client commands support:

- `--data-dir <path>`
- `--api-base <url>`
- `--api-key <token>`
- `--context <path>`
- `--profile <name>`
- `--json`

Company-scoped commands also support `--company-id <id>`.

Use `--data-dir` on any CLI command to isolate all default local state (config/context/db/logs/storage/secrets) away from `~/.aicompany`:

```sh
pnpm aicompany run --data-dir ./tmp/aicompany-dev
pnpm aicompany issue list --data-dir ./tmp/aicompany-dev
```

## Context Profiles

Store local defaults in `~/.aicompany/context.json`:

```sh
pnpm aicompany context set --api-base http://localhost:3100 --company-id <company-id>
pnpm aicompany context show
pnpm aicompany context list
pnpm aicompany context use default
```

To avoid storing secrets in context, set `apiKeyEnvVarName` and keep the key in env:

```sh
pnpm aicompany context set --api-key-env-var-name AICOMPANY_API_KEY
export AICOMPANY_API_KEY=...
```

## Company Commands

```sh
pnpm aicompany company list
pnpm aicompany company get <company-id>
pnpm aicompany company delete <company-id-or-prefix> --yes --confirm <same-id-or-prefix>
```

Examples:

```sh
pnpm aicompany company delete PAP --yes --confirm PAP
pnpm aicompany company delete 5cbe79ee-acb3-4597-896e-7662742593cd --yes --confirm 5cbe79ee-acb3-4597-896e-7662742593cd
```

Notes:

- Deletion is server-gated by `AICOMPANY_ENABLE_COMPANY_DELETION`.
- With agent authentication, company deletion is company-scoped. Use the current company ID/prefix (for example via `--company-id` or `AICOMPANY_COMPANY_ID`), not another company.

## Issue Commands

```sh
pnpm aicompany issue list --company-id <company-id> [--status todo,in_progress] [--assignee-agent-id <agent-id>] [--match text]
pnpm aicompany issue get <issue-id-or-identifier>
pnpm aicompany issue create --company-id <company-id> --title "..." [--description "..."] [--status todo] [--priority high]
pnpm aicompany issue update <issue-id> [--status in_progress] [--comment "..."]
pnpm aicompany issue comment <issue-id> --body "..." [--reopen]
pnpm aicompany issue checkout <issue-id> --agent-id <agent-id> [--expected-statuses todo,backlog,blocked]
pnpm aicompany issue release <issue-id>
```

## Agent Commands

```sh
pnpm aicompany agent list --company-id <company-id>
pnpm aicompany agent get <agent-id>
pnpm aicompany agent local-cli <agent-id-or-shortname> --company-id <company-id>
```

`agent local-cli` is the quickest way to run local Claude/Codex manually as a Ai Company agent:

- creates a new long-lived agent API key
- installs missing Ai Company skills into `~/.codex/skills` and `~/.claude/skills`
- prints `export ...` lines for `AICOMPANY_API_URL`, `AICOMPANY_COMPANY_ID`, `AICOMPANY_AGENT_ID`, and `AICOMPANY_API_KEY`

Example for shortname-based local setup:

```sh
pnpm aicompany agent local-cli codexcoder --company-id <company-id>
pnpm aicompany agent local-cli claudecoder --company-id <company-id>
```

## Approval Commands

```sh
pnpm aicompany approval list --company-id <company-id> [--status pending]
pnpm aicompany approval get <approval-id>
pnpm aicompany approval create --company-id <company-id> --type hire_agent --payload '{"name":"..."}' [--issue-ids <id1,id2>]
pnpm aicompany approval approve <approval-id> [--decision-note "..."]
pnpm aicompany approval reject <approval-id> [--decision-note "..."]
pnpm aicompany approval request-revision <approval-id> [--decision-note "..."]
pnpm aicompany approval resubmit <approval-id> [--payload '{"...":"..."}']
pnpm aicompany approval comment <approval-id> --body "..."
```

## Activity Commands

```sh
pnpm aicompany activity list --company-id <company-id> [--agent-id <agent-id>] [--entity-type issue] [--entity-id <id>]
```

## Dashboard Commands

```sh
pnpm aicompany dashboard get --company-id <company-id>
```

## Heartbeat Command

`heartbeat run` now also supports context/api-key options and uses the shared client stack:

```sh
pnpm aicompany heartbeat run --agent-id <agent-id> [--api-base http://localhost:3100] [--api-key <token>]
```

## Local Storage Defaults

Default local instance root is `~/.aicompany/instances/default`:

- config: `~/.aicompany/instances/default/config.json`
- embedded db: `~/.aicompany/instances/default/db`
- logs: `~/.aicompany/instances/default/logs`
- storage: `~/.aicompany/instances/default/data/storage`
- secrets key: `~/.aicompany/instances/default/secrets/master.key`

Override base home or instance with env vars:

```sh
AICOMPANY_HOME=/custom/home AICOMPANY_INSTANCE_ID=dev pnpm aicompany run
```

## Storage Configuration

Configure storage provider and settings:

```sh
pnpm aicompany configure --section storage
```

Supported providers:

- `local_disk` (default; local single-user installs)
- `s3` (S3-compatible object storage)
