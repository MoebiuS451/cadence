English | [Français](README.fr.md)

<img src=".claude-plugin/icon.png" alt="Cadence's cat" width="96" align="right">

# cadence

A Claude Code mod: a band above the prompt that shows how much of your 7-day and 5-hour usage is left
and when each window resets, whether the prompt cache is warm or cold, and what the next message would
cost to re-cache. A **Burn** button opens [Agent Burn Windows](#1-agent-burn-windows-optional-install-it-first)
for history and projection graphs.

![The band in the theme look on a light theme: warm cache above the prompt, then cold cache with the card unfolded; below, the dark theme with a cold cache and a low 5-hour window](docs/preview.png?v=2026-11-30b)

Cadence builds on [Ribbon](https://github.com/robonuggets/ribbon) by Jay E / RoboNuggets: it starts from
Ribbon's code and adds its own look, a cat mascot and the Burn button (see [Based on Ribbon](#based-on-ribbon)).

## Looks

| Look | What you get |
|---|---|
| `theme-look` (default) | follows your current Claude theme, light or dark: theme colours, a translucent veil (`none`, `light`, `medium`) instead of a solid band, cache drawings recoloured for light and dark and set in Agent Burn Windows' typeface (Segoe UI Variable), and an animated cat head as the cache mascot, asleep when the cache is cold |
| `ribbon-original` | Ribbon's original look (dark brown band, orange and yellow, cache card, its pixel robot), kept as a tribute |

In both looks, pressing **USAGE** folds and unfolds the cache card, and the **Burn** button sits at the
right end of the band. It shows a flame (🔥) rather than the word, so it fits whatever the theme's font.

Settings: `look`, `veil`, `burnButton`, `agentBurnPath` (the plugin's config menu, or
`/plugin configure cadence@cadence` in a terminal session).

## Install (per machine)

### 1. Agent Burn Windows (optional, install it first)

The **Burn** button only opens another app; Cadence draws no graphs itself. If you want it, install
**Agent Burn Windows** before Cadence:
[scarlabeboy/agent-burn-windows-wsl — Releases](https://github.com/scarlabeboy/agent-burn-windows-wsl/releases)
(MIT). Run its Windows installer; it goes to `%LOCALAPPDATA%\Agent Burn Windows\` by default, which is where
Cadence looks for it. Installed elsewhere: set `agentBurnPath`.

Before installing it: the app reads Claude Code's OAuth sign-in to query quotas. Keep its "Renew the Claude
Code sign-in" setting off (the default) so it never rewrites `~\.claude\.credentials.json`. Claude quota
history is only recorded while the app runs. It is maintained by its author, not by Cadence.

Without it, set `burnButton` to `false` to hide the button.

### 2. Cadence

```powershell
claude plugin marketplace add MoebiuS451/cadence
claude plugin install cadence@cadence
```

Then start a new session.

## How it works

The mod computes and downloads nothing: usage comes from Claude Code itself (`session.usage()`,
`session.measure`). It reads no token and makes no network call. The only program it runs is PowerShell,
when you press **Burn**, to open, restore or minimize the Agent Burn Windows window.

Warm or cold is inferred from an assumed 60-minute cache lifetime, and costs come from a fixed price table
(`hooks/cache-art.ts`). Both are estimates.

## Based on Ribbon

Cadence is a fork of [Ribbon](https://github.com/robonuggets/ribbon) by Jay E / RoboNuggets (MIT). Ribbon
had a single release, 1.0.0 (commit `eecb8f9`), and none since 2026-10-20. Cadence keeps its code and Git
history, and keeps Ribbon's look as `ribbon-original`, as a tribute: the same band, with USAGE in place of
Ribbon's Show / Hide button and Burn in its spot.

Agent Burn Windows is derived from [agent-burn](https://github.com/Melvynx/agent-burn) (Melvynx), itself
derived from [ccusage](https://github.com/ccusage/ccusage).

Ribbon's original README is kept in [docs/README-ribbon.md](docs/README-ribbon.md). Ribbon's MIT licence
applies; Cadence's changes are released under the same licence.

## Development

```powershell
claude plugin validate .
claude plugin test .
```

Versioning: only the build number moves until the project is finished (0.5.0, 0.5.1, 0.5.2…).
