---
title: Environment Variables
summary: Full environment variable reference
---

All environment variables that Ai Company uses for server configuration.

## Server Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3100` | Server port |
| `HOST` | `127.0.0.1` | Server host binding |
| `DATABASE_URL` | (embedded) | PostgreSQL connection string |
| `AICOMPANY_HOME` | `~/.aicompany` | Base directory for all Ai Company data |
| `AICOMPANY_INSTANCE_ID` | `default` | Instance identifier (for multiple local instances) |
| `AICOMPANY_DEPLOYMENT_MODE` | `local_trusted` | Runtime mode override |

## Secrets

| Variable | Default | Description |
|----------|---------|-------------|
| `AICOMPANY_SECRETS_MASTER_KEY` | (from file) | 32-byte encryption key (base64/hex/raw) |
| `AICOMPANY_SECRETS_MASTER_KEY_FILE` | `~/.aicompany/.../secrets/master.key` | Path to key file |
| `AICOMPANY_SECRETS_STRICT_MODE` | `false` | Require secret refs for sensitive env vars |

## Agent Runtime (Injected into agent processes)

These are set automatically by the server when invoking agents:

| Variable | Description |
|----------|-------------|
| `AICOMPANY_AGENT_ID` | Agent's unique ID |
| `AICOMPANY_COMPANY_ID` | Company ID |
| `AICOMPANY_API_URL` | Ai Company API base URL |
| `AICOMPANY_API_KEY` | Short-lived JWT for API auth |
| `AICOMPANY_RUN_ID` | Current heartbeat run ID |
| `AICOMPANY_TASK_ID` | Issue that triggered this wake |
| `AICOMPANY_WAKE_REASON` | Wake trigger reason |
| `AICOMPANY_WAKE_COMMENT_ID` | Comment that triggered this wake |
| `AICOMPANY_APPROVAL_ID` | Resolved approval ID |
| `AICOMPANY_APPROVAL_STATUS` | Approval decision |
| `AICOMPANY_LINKED_ISSUE_IDS` | Comma-separated linked issue IDs |

## LLM Provider Keys (for adapters)

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Anthropic API key (for Claude Local adapter) |
| `OPENAI_API_KEY` | OpenAI API key (for Codex Local adapter) |
