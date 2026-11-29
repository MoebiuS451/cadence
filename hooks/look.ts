// Cadence's two looks and the Burn button's command. Pure: nothing here
// touches the engine.
//
// 'ribbon' is Ribbon's own warm dark band, colour for colour.
// 'theme' follows the person's theme: theme keys for text, a light veil (or
// none) instead of the brown band, and the cache drawings recoloured and set in
// Agent Burn Windows' typeface (Segoe UI Variable) so the two read as one.

import { BG, EMPTY, HUE, LINE, MUTED, ORANGE, TEXT, YELLOW } from './cache-art'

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
    // The frozen cat's ice-blue line: a deeper blue on a light panel, where the pale one fades into the ice.
    `@media (prefers-color-scheme: light){[stroke="${HUE.cold}"]{stroke:#3d7d91}}` +
    '</style>'
  const open = svg.indexOf('>', svg.indexOf('<svg'))
  return open < 0 ? svg : svg.slice(0, open + 1) + style + svg.slice(open + 1)
}

/** Where the Agent Burn Windows installer puts the app, for one user. */
export const AGENT_BURN_DEFAULT = '%LOCALAPPDATA%\\Agent Burn Windows\\agent-burn-windows.exe'

/**
 * Win32 helpers for the toggle. `Find` walks every top-level window of the
 * process, hidden ones included (Process.MainWindowHandle skips a window hidden
 * in the notification area). `Front` taps Alt before SetForegroundWindow, the
 * usual way past Windows' foreground lock for a process started in the background.
 */
const WIN32 = [
  'using System; using System.Runtime.InteropServices; using System.Text;',
  'public static class CadenceWin {',
  ' delegate bool EnumProc(IntPtr h, IntPtr l);',
  ' [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc f, IntPtr l);',
  ' [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);',
  ' [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr h, uint c);',
  ' [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);',
  ' [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);',
  ' [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);',
  ' [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int n);',
  ' [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);',
  ' [DllImport("user32.dll")] static extern bool BringWindowToTop(IntPtr h);',
  ' [DllImport("user32.dll")] static extern void keybd_event(byte k, byte s, uint f, UIntPtr e);',
  ' public static IntPtr Find(uint pid, string title) {',
  '  IntPtr exact = IntPtr.Zero; IntPtr any = IntPtr.Zero;',
  '  EnumWindows(delegate (IntPtr h, IntPtr l) {',
  '   uint p; GetWindowThreadProcessId(h, out p);',
  '   if (p != pid || GetWindow(h, 4) != IntPtr.Zero) return true;',
  '   StringBuilder s = new StringBuilder(256); GetWindowText(h, s, 256);',
  '   if (s.ToString() == title) { exact = h; return false; }',
  '   if (any == IntPtr.Zero && s.Length > 0) any = h;',
  '   return true;',
  '  }, IntPtr.Zero);',
  '  return exact != IntPtr.Zero ? exact : any;',
  ' }',
  ' public static void Front(IntPtr h) {',
  '  keybd_event(0x12, 0, 0, UIntPtr.Zero); keybd_event(0x12, 0, 2, UIntPtr.Zero);',
  '  BringWindowToTop(h); SetForegroundWindow(h);',
  ' }',
  '}',
].join(' ')

/**
 * Toggles Agent Burn Windows. Not running: starts it. Hidden in the
 * notification area, or minimized: shows and restores it, in front. Shown:
 * minimizes it. The path travels in an environment variable, so no quoting
 * reaches the script; exit 2 means the app is neither running nor installed there.
 */
const TOGGLE = [
  "$ErrorActionPreference = 'Stop'",
  '$exe = [Environment]::ExpandEnvironmentVariables($env:CADENCE_AGENT_BURN)',
  `Add-Type -TypeDefinition '${WIN32}'`,
  '$name = [IO.Path]::GetFileNameWithoutExtension($exe)',
  '$p = Get-Process -Name $name -ErrorAction SilentlyContinue | Select-Object -First 1',
  'if (-not $p) { if (-not (Test-Path -LiteralPath $exe)) { exit 2 }; Start-Process -FilePath $exe; "opened"; exit 0 }',
  "$h = [CadenceWin]::Find([uint32]$p.Id, 'Agent Burn Windows')",
  'if ($h -eq [IntPtr]::Zero) { Start-Process -FilePath $exe; "opened"; exit 0 }',
  'if (-not [CadenceWin]::IsWindowVisible($h) -or [CadenceWin]::IsIconic($h)) { [void][CadenceWin]::ShowWindow($h, 5); [void][CadenceWin]::ShowWindow($h, 9); [CadenceWin]::Front($h); "restored" } ' +
    'else { [void][CadenceWin]::ShowWindow($h, 6); "minimized" }',
].join('; ')

export const toggleArgv = (): string[] => [
  'powershell.exe', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', TOGGLE,
]

export const toggleEnv = (path: string): Record<string, string> => ({
  CADENCE_AGENT_BURN: path.trim() || AGENT_BURN_DEFAULT,
})
