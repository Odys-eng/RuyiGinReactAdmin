import assert from 'node:assert/strict'
import { test } from 'node:test'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { analyzeProject } from './check-import-boundaries.mjs'

const fixtureRoot = fileURLToPath(new URL('./fixtures/boundaries', import.meta.url))

test('accepts imports that follow the dependency direction', async () => {
  const violations = await analyzeProject(path.join(fixtureRoot, 'valid'))
  assert.deepEqual(violations, [])
})

test('reports reverse, cross-module, and deep imports', async () => {
  const violations = await analyzeProject(path.join(fixtureRoot, 'invalid'))
  assert.equal(violations.length, 4)
  assert.deepEqual(
    violations.map(({ reason }) => reason).sort(),
    [
      'layouts cannot depend on business modules',
      'module dashboard must be imported through @modules/dashboard',
      'module users cannot depend on module dashboard',
      'shared layer cannot depend on higher-level application code',
    ].sort(),
  )
})
