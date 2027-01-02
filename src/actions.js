import { AUDIO_MODES, INPUTS, LCD_TIMES, OUTPUTS, RESOLUTIONS } from './choices.js'

const dropdown = (id, label, choices, value = choices[0].id) => ({
	type: 'dropdown',
	id,
	label,
	default: value,
	choices,
})
const input = dropdown('input', 'Input', INPUTS)
const toOutput = dropdown('output', 'To Output', OUTPUTS)
const output = dropdown('output', 'Output', OUTPUTS)
const enable = (what) =>
	dropdown('set', 'Set', [
		{ id: 'EN', label: `Enable ${what} Output` },
		{ id: 'DIS', label: `Disable ${what} Output` },
	])

export function getActions(instance) {
	const action = (name, options, command) => ({
		name,
		options,
		callback: ({ options: values }) => instance.device?.send(command(values)),
	})

	return {
		video_route: action('Video Route', [input, toOutput], ({ input, output }) => `SET OUT${output} VS IN${input}`),
		audio_route: action('Audio Route', [input, toOutput], ({ input, output }) => `SET OUT${output} AS IN${input}`),
		video_enable: action(
			'Enable/Disable Video',
			[output, enable('Video')],
			({ output, set }) => `SET OUT${output} STREAM ${set}`,
		),
		audio_enable: action(
			'Enable/Disable Audio',
			[output, enable('Audio')],
			({ output, set }) => `SET OUT${output} EXA ${set}`,
		),
		video_resolution: action(
			'Video Input Resolution',
			[input, dropdown('set', 'Resolution', RESOLUTIONS)],
			({ input, set }) => `SET IN${input} EDID ${set}`,
		),
		audio_matrix_mode: action(
			'Audio Matrix Mode',
			[dropdown('set', 'Mode', AUDIO_MODES)],
			({ set }) => `SET EXAMX MODE${set}`,
		),
		lcd_on_time: action('LCD On Time', [dropdown('set', 'Time', LCD_TIMES)], ({ set }) => `SET LCD ON T${set}`),
		key_lock: action(
			'Key Lock',
			[
				dropdown('set', 'Set', [
					{ id: 'OFF', label: 'OFF' },
					{ id: 'ON', label: 'ON' },
				]),
			],
			({ set }) => `SET KEY LOCK ${set}`,
		),
		factory_reset: action('Factory Reset Device', [], () => 'SET RST'),
	}
}
