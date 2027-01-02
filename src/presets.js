import { combineRgb } from '@companion-module/base'
import { PORTS } from './choices.js'

const local = (name) => ({ isExpression: true, value: `$(local:${name})` })

export function getPresets() {
	const presets = {}
	const preset = (id, name, text, size, actionId, options = {}, variables = {}) => {
		presets[id] = {
			type: 'simple',
			name,
			style: { text, size, color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
			steps: [{ down: [{ actionId, options }], up: [] }],
			feedbacks: [],
			localVariables: Object.entries(variables).map(([variableName, startupValue]) => ({
				variableType: 'simple',
				variableName,
				startupValue,
			})),
		}
		return id
	}

	const routes = (kind, name) => {
		const presetId = preset(
			`${kind}_route`,
			`${name} Route`,
			'In $(local:input)\nOut $(local:output)',
			24,
			`${kind}_route`,
			{ input: local('input'), output: local('output') },
			{ input: 1, output: 1 },
		)
		return PORTS.map((output) => ({
			id: `${kind}_route_${output}`,
			name: `Output ${output}`,
			type: 'template',
			presetId,
			templateVariableName: 'input',
			templateValues: PORTS.map((input) => ({ name: `In ${input} Out ${output}`, value: input })),
			commonVariableValues: { output },
		}))
	}

	const enables = (kind, label) =>
		['EN', 'DIS'].map((set) => {
			const presetId = preset(
				`${kind}_${set}`,
				`${label} ${set}`,
				`${label} $(local:output)\n${set}`,
				24,
				`${kind}_enable`,
				{ output: local('output'), set },
				{ output: 1 },
			)
			const all = preset(`${kind}_${set}_all`, `${label} All ${set}`, `${label} All\n${set}`, 18, `${kind}_enable`, {
				output: 0,
				set,
			})
			return [
				{ id: `${kind}_${set}_all`, name: `All: ${set}`, type: 'simple', presets: [all] },
				{
					id: `${kind}_${set}`,
					name: set === 'EN' ? 'Enable' : 'Disable',
					type: 'template',
					presetId,
					templateVariableName: 'output',
					templateValues: PORTS.map((output) => ({ name: `${label} ${output} ${set}`, value: output })),
				},
			]
		})

	const system = [
		['Audio Mode: Bind Output', 'audio_matrix_mode', 0],
		['Audio Mode: Bind Input', 'audio_matrix_mode', 1],
		['Audio Mode: Matrix', 'audio_matrix_mode', 2],
		['LCD Always On', 'lcd_on_time', 0],
		['LCD Timeout 15 sec', 'lcd_on_time', 1],
		['LCD Timeout 30 sec', 'lcd_on_time', 2],
		['LCD Timeout 60 sec', 'lcd_on_time', 3],
		['Key Lock On', 'key_lock', 'ON'],
		['Key Lock Off', 'key_lock', 'OFF'],
		['Factory Reset', 'factory_reset'],
	]

	const structure = [
		{ id: 'video_routes', name: 'Video Route', definitions: routes('video', 'Video') },
		{ id: 'audio_routes', name: 'Audio Route', definitions: routes('audio', 'Audio') },
		{ id: 'video_enable', name: 'En/Dis Video Out', definitions: enables('video', 'Out').flat() },
		{ id: 'audio_enable', name: 'En/Dis Audio Out', definitions: enables('audio', 'Ch').flat() },
		{
			id: 'system',
			name: 'System Commands',
			definitions: system.map(([name, actionId, set], i) =>
				preset(`system_${i}`, name, name, 14, actionId, set === undefined ? {} : { set }),
			),
		},
	]
	return { structure, presets }
}
