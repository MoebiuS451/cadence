# cadence

A Claude Code mod: a band above the prompt that shows how much of your 7-day and 5-hour usage is left
and when each window resets, whether the prompt cache is warm or cold, and what the next message would
cost to re-cache. A **Burn** button opens [Agent Burn Windows](#agent-burn-windows-installed-alongside)
for history and projection graphs.

## A fork of Ribbon

Cadence is a **fork of [Ribbon](https://github.com/robonuggets/ribbon)** by Jay E / RoboNuggets (MIT,
version 1.0.0, commit `eecb8f9`). Ribbon has not been maintained since 2026-10-20. Cadence keeps its code
and Git history (remote `upstream`) and stays as close to it as possible:

| Look | What you get |
|---|---|
| `ribbon-original` (default) | Ribbon as it shipped (band, cache card, colours), with two changes: pressing **USAGE** folds and unfolds the card in place of Ribbon's Show / Hide button, and a **Burn** button sits where Show / Hide was |
| `theme-look` | the same band following your Claude theme: theme colours, a translucent veil (`none`, `light`, `medium`) instead of the brown band, cache drawings recoloured for light and dark and set in Agent Burn Windows' typeface (Segoe UI Variable) |

Settings: `look`, `veil`, `burnButton`, `agentBurnPath` (the plugin's config menu, or
`/plugin configure cadence@cadence` in a terminal session).

Ribbon's original README is kept in [docs/README-ribbon.md](docs/README-ribbon.md). Ribbon's MIT licence
applies; Cadence's changes are released under the same licence.

## How it works

The mod computes and downloads nothing: usage comes from Claude Code itself (`session.usage()`,
`session.measure`), as in Ribbon. It reads no token and makes no network call. The only program it runs is
PowerShell, when you press **Burn**, to open, restore or minimize the Agent Burn Windows window.

Limits inherited from Ribbon: warm or cold is inferred from an assumed 60-minute cache lifetime, and costs
come from a fixed price table (`hooks/cache-art.ts`). Both are estimates.

## Agent Burn Windows (installed alongside)

Cadence does not draw projection graphs: they come from
[scarlabeboy/agent-burn-windows-wsl](https://github.com/scarlabeboy/agent-burn-windows-wsl) (MIT), a
standalone Windows app derived from [agent-burn](https://github.com/Melvynx/agent-burn) (Melvynx), itself
derived from [ccusage](https://github.com/ccusage/ccusage). It is installed separately and maintained by its
author; Cadence only opens it.

Before installing it: the app reads Claude Code's OAuth sign-in to query quotas. Keep its "Renew the Claude
Code sign-in" setting off (the default) so it never rewrites `~\.claude\.credentials.json`. Claude quota
history is only recorded while the app runs.

## Install (per machine)

```powershell
git clone <cadence repository> "$env:USERPROFILE\dev\cadence"
claude plugin marketplace add "$env:USERPROFILE\dev\cadence"
claude plugin install cadence@cadence
```

Ribbon and Cadence both draw a band: disable Ribbon first (`claude plugin disable ribbon@robonuggets`),
then start a new session.

## Development

```powershell
claude plugin validate .
claude plugin test .
```

Versioning: only the build number moves until the project is finished (0.5.0, 0.5.1, 0.5.2…).
