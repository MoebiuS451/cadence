// Cadence's two looks and the Burn button's command. Pure: nothing here
// touches the engine.
//
// 'ribbon' is Ribbon's own warm dark band, colour for colour.
// 'theme' follows the person's theme: theme keys for text, a light veil (or
// none) instead of the brown band, and the cache drawings recoloured and set in
// Agent Burn Windows' typeface (Segoe UI Variable) so the two read as one.

import { BG, EMPTY, LINE, MUTED, ORANGE, TEXT, YELLOW } from './cache-art'

export type LookName = 'ribbon' | 'theme'
export type VeilName = 'none' | 'light' | 'medium'

export type Palette = {
  /** Band background; undefined draws none, so the app's own panel shows through. */
  bg: string | undefined
  text: string
  muted: string
  empty: string
  sevenDay: string
  fiveHour: string
}

/** Hex with alpha: a grey veil that reads on dark and light panels alike. */
const VEILS: Record<VeilName, string | undefined> = {
  none: undefined,
  light: '#8080801a',
  medium: '#80808033',
}

export const paletteOf = (look: LookName, veil: VeilName, surface: string): Palette => {
  if (look !== 'theme') {
    return { bg: BG, text: TEXT, muted: MUTED, empty: EMPTY, sevenDay: ORANGE, fiveHour: YELLOW }
  }
  return {
    // The terminal draws no translucent colour: it keeps its own background.
    bg: surface === 'terminal' ? undefined : VEILS[veil],
    text: 'text',
    muted: 'subtle',
    empty: 'inactive',
    sevenDay: 'claude',
    fiveHour: 'warning',
  }
}

/** Agent Burn Windows' typeface, from its stylesheet. */
const AGENT_BURN_FONT = `"Segoe UI Variable", "Segoe UI", system-ui, sans-serif`

/**
 * Recolours one of the cache drawings for the theme look. CSS rules win over
 * presentation attributes, so the drawing is left as drawn and a style block
 * maps Ribbon's colours to light and dark ones; the brown ground goes clear and
 * the text takes Agent Burn Windows' typeface.
 */
export const themeSvg = (svg: string): string => {
  const rule = (hex: string, dark: string, light: string) =>
    `[fill="${hex}"]{fill:${dark}}@media (prefers-color-scheme: light){[fill="${hex}"]{fill:${light}}}`
  const style =
    '<style>' +
    `svg text{font-family:${AGENT_BURN_FONT}}` +
    `[fill="${BG}"]{fill:transparent}` +
    rule(TEXT, '#ece9e1', '#29261b') +
    rule(MUTED, '#a39d8f', '#6b6658') +
    rule(EMPTY, 'rgba(255,255,255,.16)', 'rgba(0,0,0,.14)') +
    rule(LINE, 'rgba(255,255,255,.10)', 'rgba(0,0,0,.10)') +
    '</style>'
  const open = svg.indexOf('>', svg.indexOf('<svg'))
  return open < 0 ? svg : svg.slice(0, open + 1) + style + svg.slice(open + 1)
}

/** Where the Agent Burn Windows installer puts the app, for one user. */
export const AGENT_BURN_DEFAULT = '%LOCALAPPDATA%\\Agent Burn Windows\\agent-burn-windows.exe'

/**
 * Toggles Agent Burn Windows: not running or hidden in the tray, it starts it
 * (the app is single-instance, so a start brings the hidden window back);
 * minimized, it restores it in front; shown, it minimizes it. The path travels
 * in an environment variable, so no quoting reaches the script.
 */
const TOGGLE = [
  "$ErrorActionPreference = 'Stop'",
  '$exe = [Environment]::ExpandEnvironmentVariables($env:CADENCE_AGENT_BURN)',
  "Add-Type -Namespace Cadence -Name W -MemberDefinition '" +
    '[DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int n);' +
    '[DllImport("user32.dll")] public static extern bool IsIconic(System.IntPtr h);' +
    '[DllImport("user32.dll")] public static extern bool SetForegroundWindow(System.IntPtr h);' +
    "'",
  '$name = [IO.Path]::GetFileNameWithoutExtension($exe)',
  '$p = Get-Process -Name $name -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1',
  'if (-not $p) { if (-not (Test-Path -LiteralPath $exe)) { exit 2 }; Start-Process -FilePath $exe; "opened"; exit 0 }',
  '$h = $p.MainWindowHandle',
  'if ([Cadence.W]::IsIconic($h)) { [void][Cadence.W]::ShowWindow($h, 9); [void][Cadence.W]::SetForegroundWindow($h); "restored" } ' +
    'else { [void][Cadence.W]::ShowWindow($h, 6); "minimized" }',
].join('; ')

export const toggleArgv = (): string[] => [
  'powershell.exe', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', TOGGLE,
]

export const toggleEnv = (path: string): Record<string, string> => ({
  CADENCE_AGENT_BURN: path.trim() || AGENT_BURN_DEFAULT,
})
