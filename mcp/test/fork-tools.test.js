// The fork's write tools beside upstream's: a name upstream starts using would stop the server at startup.
import { describe, test, expect } from 'vitest'
import { ALL_TOOLS, buildServer } from '../src/server.js'
import { WRITE_TOOLS } from '../src/write.js'

describe('fork write tools', () => {
  test('no name is taken twice, and the server builds with them', () => {
    const names = [...ALL_TOOLS, ...WRITE_TOOLS].map(t => t.name)
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([])
    const reg = buildServer({ extraWrites: WRITE_TOOLS })._registeredTools
    for (const t of WRITE_TOOLS) expect(reg[t.name].annotations.readOnlyHint).toBe(false)
  })
  test('left out by default (HTTPS) and for a scoped token', () => {
    const all = { plans: 'apply', workouts: 'apply', bodyweight: 'apply', measurements: 'apply' }
    for (const reg of [buildServer()._registeredTools, buildServer({ scopes: all, extraWrites: WRITE_TOOLS })._registeredTools]) {
      for (const t of WRITE_TOOLS) expect(reg[t.name]).toBeUndefined()
    }
  })
})
