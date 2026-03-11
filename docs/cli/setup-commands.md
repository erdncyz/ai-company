---
title: Setup Commands
summary: Onboard, run, doctor, and configure
---

Instance setup and diagnostics commands.

## `aicompany run`

One-command bootstrap and start:

```sh
pnpm aicompany run
```

Does:

1. Auto-onboards if config is missing
2. Runs `aicompany doctor` with repair enabled
3. Starts the server when checks pass

Choose a specific instance:

```sh
pnpm aicompany run --instance dev
```

## `aicompany onboard`

Interactive first-time setup:

```sh
pnpm aicompany onboard
```

First prompt:

1. `Quickstart` (recommended): local defaults (embedded database, no LLM provider, local disk storage, default secrets)
2. `Advanced setup`: full interactive configuration

Start immediately after onboarding:

```sh
pnpm aicompany onboard --run
```

Non-interactive defaults + immediate start (opens browser on server listen):

```sh
pnpm aicompany onboard --yes
```

## `aicompany doctor`

Health checks with optional auto-repair:

```sh
pnpm aicompany doctor
pnpm aicompany doctor --repair
```

Validates:

- Server configuration
- Database connectivity
- Secrets adapter configuration
- Storage configuration
- Missing key files

## `aicompany configure`

Update configuration sections:

```sh
pnpm aicompany configure --section server
pnpm aicompany configure --section secrets
pnpm aicompany configure --section storage
```

## `aicompany env`

Show resolved environment configuration:

```sh
pnpm aicompany env
```

## `aicompany allowed-hostname`

Allow a private hostname for authenticated/private mode:

```sh
pnpm aicompany allowed-hostname my-tailscale-host
```

## Local Storage Paths

| Data | Default Path |
|------|-------------|
| Config | `~/.aicompany/instances/default/config.json` |
| Database | `~/.aicompany/instances/default/db` |
| Logs | `~/.aicompany/instances/default/logs` |
| Storage | `~/.aicompany/instances/default/data/storage` |
| Secrets key | `~/.aicompany/instances/default/secrets/master.key` |

Override with:

```sh
AICOMPANY_HOME=/custom/home AICOMPANY_INSTANCE_ID=dev pnpm aicompany run
```

Or pass `--data-dir` directly on any command:

```sh
pnpm aicompany run --data-dir ./tmp/aicompany-dev
pnpm aicompany doctor --data-dir ./tmp/aicompany-dev
```
