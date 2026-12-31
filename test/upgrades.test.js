import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const value = (value) => ({ isExpression: false, value })

test('text numbers become numbers, and preset buttons get their output back', () => {
	const actions = [
		{ actionId: 'video_route', options: { input: value('3'), output: value('16') } },
		{ actionId: 'video_enable', options: { options: value(2), set: value('DIS') } },
		{ actionId: 'video_route', options: { input: value(3), output: value(16) } },
	]
	const { updatedActions, updatedConfig } = UpgradeScripts[0]({}, { config: { port: '23' }, actions })
	assert.deepEqual(
		updatedActions.map(({ options }) => options),
		[
			{ input: value(3), output: value(16) },
			{ output: value(2), set: value('DIS') },
		],
	)
	assert.equal(updatedConfig.port, 23)
})
