import { expect, mock, test } from 'claude-code/testing'

const WINDOWS = [
  { kind: 'five_hour', percentUsed: 58, resetsAt: '2099-01-01T00:00:00Z' },
  { kind: 'seven_day', percentUsed: 12.5 },
]

const PROPS = {
  hasSurvey: false,
  isCollapsed: false,
  isWorking: false,
  maxRows: 4,
  bodyColumns: 100,
  scroll: { offset: 0, bodyRows: 4 },
  view: {},
} as const

const start = async ($: any, on: any) => {
  mock.store(on)
  mock.clock(on, { now: Date.parse('2098-12-31T22:00:00Z') })
  on('session.start', ($: any, e: any) => ({ cwd: e.cwd }))
  on('session.usage', () => ({
    value: { startedAt: 0, context: { window: 200000 }, rateLimits: WINDOWS },
  }))
  await $.session.start({ surface: 'desktop', isInteractive: true, cwd: '/work' })
}

test('the ribbon look keeps the brown band, its buttons on an inverseText patch', { options: { look: 'ribbon-original' } }, async ($, on) => {
  await start($, on)
  const band = await $.ui.mount({ plugin: 'cadence', surface: 'desktop', component: 'AbovePrompt', props: PROPS })
  expect(JSON.stringify(await band.find({ type: 'Box' }))).toContain('#24221c')
  const all = JSON.stringify(await band.find({ type: 'Box' }))
  expect(all).toContain('"backgroundColor":"inverseText"')
  const burn = JSON.stringify(await band.find({ type: 'Button' }))
  expect(burn).not.toContain('#e8e2d2')
  await band.unmount()
})

test('theme-look is the default', async ($, on) => {
  await start($, on)
  const band = await $.ui.mount({ plugin: 'cadence', surface: 'desktop', component: 'AbovePrompt', props: PROPS })
  expect(JSON.stringify(await band.find({ type: 'Box' }))).not.toContain('#24221c')
  await band.unmount()
})

test('the theme look drops the brown band for a light veil and theme colours', { options: { look: 'theme-look' } }, async ($, on) => {
  await start($, on)
  const band = await $.ui.mount({ plugin: 'cadence', surface: 'desktop', component: 'AbovePrompt', props: PROPS })
  const all = JSON.stringify(await band.find({ type: 'Box' }))
  expect(all).not.toContain('#24221c')
  expect(all).toContain('#8080801a')
  expect(await band.find({ text: '87.5% left' })).toBeDefined()
  await band.unmount()
})

test('the Burn button sits in the band and toggles Agent Burn Windows through PowerShell', async ($, on) => {
  const calls: { argv: readonly string[]; env?: Record<string, string> }[] = []
  on('process.run', ($: any, e: any) => {
    calls.push({ argv: e.argv, env: e.init?.env })
    return { value: { exitCode: 0, stdout: 'opened', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  await start($, on)
  const band = await $.ui.mount({ plugin: 'cadence', surface: 'desktop', component: 'AbovePrompt', props: PROPS })
  expect(JSON.stringify(await band.find({ type: 'Box' }))).toContain('Burn')
  await band.press({ key: 'burn-open' })
  expect(calls.length).toBe(1)
  const call = calls[0]
  expect(call?.argv[0]).toBe('powershell.exe')
  expect(call?.argv.at(-1)).toContain('ShowWindow')
  expect(call?.env?.CADENCE_AGENT_BURN).toContain('agent-burn-windows.exe')
  await band.unmount()
})

test('the Burn button can be turned off', { options: { burnButton: false } }, async ($, on) => {
  await start($, on)
  const band = await $.ui.mount({ plugin: 'cadence', surface: 'desktop', component: 'AbovePrompt', props: PROPS })
  expect(JSON.stringify(await band.find({ type: 'Box' }))).not.toContain('Burn')
  await band.unmount()
})
