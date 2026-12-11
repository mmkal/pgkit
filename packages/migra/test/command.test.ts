import {execa} from 'execa'
import {resolve} from 'node:path'
import {expect, test} from 'vitest'

test('accepts --unsafe after the two database arguments', async () => {
  const command = resolve(__dirname, '../src/command.ts')
  const {stdout} = await execa('tsx', [command, 'EMPTY', 'EMPTY', '--unsafe'])

  expect(stdout).toBe('')
})
