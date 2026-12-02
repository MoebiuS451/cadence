# Changelog

## 0.5.15 — 2026-12-02

- Repository renamed `MoebiuS451/claude-usage-cadence` (repositories start with their target, the plugin name
  drops it); GitHub redirects the earlier addresses. Display name: Usage Cadence. No change to the code or the
  settings.

## 0.5.14 — 2026-12-02

- Renamed: the plugin and its marketplace are now `usage-cadence`, the repository `MoebiuS451/claude-cadence`
  (a plugin name cannot start with `claude-`). Install it from the MoebiuS451 marketplace: `usage-cadence@moebius451`.
- An install named `cadence@cadence` no longer updates: uninstall it, then install `usage-cadence`. The new name
  starts from the default settings and an empty cache state.
- `plugin.json` gains `homepage` and `repository`.

## 0.5.13 — 2026-11-30

- The release date closes the plugin description. First tag and GitHub release.

## 0.5.12 — 2026-11-29

- The Burn button shows a flame instead of the word: two columns wide whatever the theme's font, so it is no
  longer clipped to "Bu" at the end of a full row. A button takes text only, so the app's own icon cannot be used.

## 0.5.11 — 2026-11-29

- Plugin icon: the cat in orange on a light ground (`.claude-plugin/icon.png`, 512 px).
- Settings list `theme-look` first, the default; `ribbon-original` second, kept as a tribute to Ribbon.

## 0.5.10 — 2026-11-29

- `theme-look`: when the cache is cold the cat sleeps, in ice blue, breathing slowly with three Zs rising
  above its ear; no ice block, which made the 26 px icon unreadable. `ribbon-original` keeps Ribbon's frozen
  robot.
- USAGE and Burn are the app's own buttons in both looks, with no styling of ours, as Ribbon drew Show / Hide.
  Under a light theme they fade on Ribbon's brown band, as Ribbon's own button did; `theme-look` is the default.

## 0.5.9 — 2026-11-29

- `ribbon-original`: USAGE and Burn are native buttons, drawn as Ribbon drew its Show / Hide button (no
  `plain`, no coloured label); the 0.5.8 patch looked like a white box.
- The frozen cat fills more of its ice block, in the full ice hue and a heavier line, without the glints
  that crossed its ears; in theme-look its blue deepens on a light panel.
- `theme-look`: the unfolded card shows a big cat at its right end, as tall as the graphs, where the cost
  columns leave room for it (wide and stacked layouts).

## 0.5.8 — 2026-11-29

- The cat is the mascot of `theme-look` only; `ribbon-original` keeps Ribbon's robot, true to Ribbon's look.
- `ribbon-original`: the desktop draws a Button's label in its own theme colour and ignores the colour asked
  for, so the grey of 0.5.6 never showed. USAGE and Burn now sit on an `inverseText` patch (light under a light
  theme, dark under a dark one), on which the label always stands out.

## 0.5.7 — 2026-11-29

- Ribbon's pixel robot is replaced by a cat head drawn from Olivier's vector cat (variant B): it bobs with
  a flicking ear and twitching whiskers while the cache is warm, and sits frozen in the ice block when cold.
  Strokes are thicker than the source so the lines hold at 26 px.

## 0.5.6 — 2026-11-29

- `ribbon-original`: the USAGE and Burn labels use Ribbon's mid grey. The desktop draws a native button
  behind them, light under a light theme, on which the cream text vanished.
- `theme-look` is now the default look.
- README: Agent Burn Windows is an optional prerequisite, to install first; French README added.

## 0.5.5 — 2026-11-29

- Looks renamed `ribbon-original` and `theme-look`.
- USAGE back to plain letters (the Unicode bold did not show as bold).
- Burn is a plain button whose label uses the band's own colour, so it stays readable on Ribbon's dark band
  when the Claude app uses a light theme.

## 0.5.4 — 2026-11-29

- Burn now finds Agent Burn Windows' window even when it is hidden in the notification area, shows it and
  brings it to the front (Alt tap before SetForegroundWindow, past Windows' foreground lock).
- USAGE is drawn bold on the desktop (Unicode bold sans-serif capitals; the button keeps the label USAGE).

## 0.5.3 — 2026-11-29

- The USAGE label folds and unfolds the cache card (a plain button); Ribbon's Show / Hide button is gone and
  the Burn button takes its place.

## 0.5.2 — 2026-11-29

- The `ribbon` look is Ribbon as it shipped again: the band is rebuilt from Ribbon's own `register.tsx`
  with only the Burn button added next to Show/Hide.
- The Agent Burn button is now **Burn**: one press opens or restores Agent Burn Windows, the next one
  minimizes it. Setting renamed `burnButton`.
- `theme` look: the cache drawings use Agent Burn Windows' typeface (Segoe UI Variable).
- Everything in English (code, settings, README, changelog). Veil options renamed `none`, `light`, `medium`.

## 0.5.1 — 2026-11-29

- Show/Hide available before the first reply; Agent Burn button moved into the unfolded panel, toggling the app.

## 0.5.0 — 2026-11-29

- Fork of Ribbon 1.0.0 (`eecb8f9`), renamed `cadence` (state key `cadence`).
- `theme` look: theme colours, adjustable translucent veil, cache drawings recoloured.
- Agent Burn button that opens Agent Burn Windows; adjustable path.
