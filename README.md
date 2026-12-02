English | [Français](README.fr.md)

<img src=".claude-plugin/icon.png" alt="Cadence's cat" width="96" align="right">

# Cadence

A Claude Code mod: a band above the prompt that shows how much of your 7-day and 5-hour usage is left and
when each window resets, whether the prompt cache is warm or cold, and what the next message would cost to
re-cache. A **Burn** button opens [Agent Burn Windows](#agent-burn-windows-optional) for history and
projection graphs.

Part of the [MoebiuS451 mods](https://github.com/MoebiuS451/claude-plugins): one marketplace for Cadence and
the animated desktop backgrounds.

![The band in the theme look on a light theme: warm cache above the prompt, then cold cache with the card unfolded; below, the dark theme with a cold cache and a low 5-hour window](docs/preview.png?v=2026-11-30b)

Cadence builds on [Ribbon](https://github.com/robonuggets/ribbon) by Jay E / RoboNuggets: it starts from
Ribbon's code and adds its own look, a cat mascot and the Burn button (see [Credits and licence](#credits-and-licence)).

## What it does

- **Usage**: the 7-day and 5-hour windows as dots, the share left and the time to each reset.
- **Prompt cache**: WARM with the minutes left, or COLD once the cache has expired, with the estimated cost of
  re-caching the conversation on the next message. The cat bobs while the cache is warm and sleeps when it is
  cold.
- **USAGE** folds and unfolds the cache card (graphs and cost columns).
- **Burn** (🔥, a flame so it fits any theme's font) opens, restores or minimizes Agent Burn Windows.

## Looks

| Look | What you get |
| :-- | :-- |
| `theme-look` (default) | Follows your current Claude theme, light or dark: theme colours, a translucent veil instead of a solid band, cache drawings recoloured for light and dark, set in Agent Burn Windows' typeface (Segoe UI Variable), and the animated cat |
| `ribbon-original` | Ribbon's original look (dark brown band, orange and yellow, cache card, its pixel robot), kept as a tribute |

## Install

### From the MoebiuS451 marketplace (recommended)

In the Claude desktop app (Code tab), where `/plugin` does not run: click **+** next to the prompt box, then
**Plugins**, **Add marketplace** with `MoebiuS451/claude-plugins`, then **Add plugin** and pick **usage-cadence**.

In a terminal:

```powershell
claude plugin marketplace add MoebiuS451/claude-plugins
claude plugin install usage-cadence@moebius451
```

Then start a new session. Turn on automatic updates for the marketplace to get new versions.

### Earlier installs

Until 0.5.13 the plugin was called `cadence` (`cadence@cadence`, repository `MoebiuS451/cadence`). That install
no longer updates. Replace it, then start a new session:

```powershell
claude plugin uninstall cadence@cadence
claude plugin marketplace remove cadence
claude plugin install usage-cadence@moebius451
```

Settings start again from their defaults.

### Agent Burn Windows (optional)

The **Burn** button only opens another app; Cadence draws no history graphs itself. If you want it, install
**Agent Burn Windows** before Cadence:
[scarlabeboy/agent-burn-windows-wsl — Releases](https://github.com/scarlabeboy/agent-burn-windows-wsl/releases)
(MIT). Run its Windows installer; it goes to `%LOCALAPPDATA%\Agent Burn Windows\` by default, which is where
Cadence looks for it. Installed elsewhere: set `agentBurnPath`.

Before installing it: the app reads Claude Code's OAuth sign-in to query quotas. Keep its "Renew the Claude
Code sign-in" setting off (the default) so it never rewrites `~\.claude\.credentials.json`. Claude quota
history is only recorded while the app runs. It is maintained by its author, not by Cadence.

Without it, set `burnButton` to `false` to hide the button.

## Settings

In the plugin's settings dialog, or `/plugin configure usage-cadence@moebius451` in a terminal session.

| Setting | Values (default in bold) | What it does |
| :-- | :-- | :-- |
| Band look (`look`) | **theme-look**, ribbon-original | theme-look follows your Claude theme, with the cat; ribbon-original is Ribbon's brown band with its robot. |
| Band veil (`veil`) | none, **light**, medium | How opaque the band's background is in theme-look; none lets the app's panel show through. No effect in the terminal. |
| Burn button (`burnButton`) | **on**, off | Shows the flame button that opens Agent Burn Windows; a second press minimizes it. Windows only. |
| Agent Burn Windows path (`agentBurnPath`) | **empty** | Empty uses the installer's default location; otherwise the full path to `agent-burn-windows.exe`. |

## How it works

The mod computes and downloads nothing: usage comes from Claude Code itself (`session.usage()`,
`session.measure`). It reads no token and makes no network call.

| Hook | Effect |
| :-- | :-- |
| `session.start` | Reads the current usage and redraws the band every tick, so the countdowns move. |
| `classic.SessionStart` | On resume or fork, rebuilds the cache state from the time since the last reply; on clear or compact, resets it. |
| `session.measure` | Keeps the usage windows and the context size up to date. |
| `turn.step` | Notes the time of each main-thread request (not subagents'), to tell warm from cold. |
| `turn.complete` | Updates the cache state and the cost estimate at the end of each turn. |
| `ui.render` (`AbovePrompt`) | Draws the band and, unfolded, the cache card. |

The only program it runs is PowerShell, when you press **Burn**, to open, restore or minimize the Agent Burn
Windows window. No `eval`, no app or binary patching.

Warm or cold is inferred from an assumed 60-minute cache lifetime, and costs come from a fixed price table
(`hooks/cache-art.ts`). Both are estimates.

## Credits and licence

Cadence is a fork of [Ribbon](https://github.com/robonuggets/ribbon) by Jay E / RoboNuggets (MIT). Ribbon had
a single release, 1.0.0 (commit `eecb8f9`), and none since 2026-10-20. Cadence keeps its code and Git history,
and keeps Ribbon's look as `ribbon-original`, as a tribute: the same band, with USAGE in place of Ribbon's
Show / Hide button and Burn in its spot. Ribbon's original README is kept in
[docs/README-ribbon.md](docs/README-ribbon.md).

Agent Burn Windows is derived from [agent-burn](https://github.com/Melvynx/agent-burn) (Melvynx), itself
derived from [ccusage](https://github.com/ccusage/ccusage).

MIT: Ribbon's licence applies, and Cadence's changes are released under the same licence ([LICENSE](LICENSE)).

## Other MoebiuS451 mods

Animated backgrounds for the Claude desktop app, from the same marketplace:
[Desktop Blue Marble](https://github.com/MoebiuS451/claude-desktop-blue-marble),
[Desktop Event Horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon),
[Desktop FourFiveOne](https://github.com/MoebiuS451/claude-desktop-fourfiveone),
[Desktop Matrix Rain](https://github.com/MoebiuS451/claude-desktop-matrix-rain).

## Development

```powershell
claude plugin validate .
claude plugin test .
```

`tools/banner-light.html` (and `banner.html`, dark) render the social preview banner (`docs/social-preview.png`, light; earlier and dark versions kept beside it), at 1280 x 640 by Edge
headless. Versioning: only the build number moves until the project is finished (0.5.0, 0.5.1, 0.5.2…).
