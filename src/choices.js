export const PORTS = Array.from({ length: 16 }, (_, i) => i + 1)

export const INPUTS = PORTS.map((id) => ({ id, label: `Input ${id}` }))
export const OUTPUTS = [{ id: 0, label: 'All Outputs' }, ...PORTS.map((id) => ({ id, label: `Output ${id}` }))]

export const AUDIO_MODES = [
	{ id: 0, label: 'Bind To Output' },
	{ id: 1, label: 'Bind To Input' },
	{ id: 2, label: 'Matrix' },
]

export const LCD_TIMES = [
	{ id: 0, label: 'Always ON' },
	{ id: 1, label: '15 sec' },
	{ id: 2, label: '30 sec' },
	{ id: 3, label: '60 sec' },
]

const FORMATS = ['1080P', '1080P_3D', '4K30HZ_3D', '4K60HzY420_3D', '4K60HZ_3D']
const CHANNELS = ['2CH', '6CH', '8CH']
export const RESOLUTIONS = [
	...['', '_HDR'].flatMap((hdr) =>
		FORMATS.flatMap((format) => CHANNELS.map((channels) => `${format}_${channels}${hdr}`)),
	),
	'USER1_EDID',
	'USER2_EDID',
	'USER3_EDID',
].map((label, id) => ({ id, label }))
