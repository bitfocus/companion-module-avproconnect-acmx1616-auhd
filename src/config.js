export function getConfigFields() {
	return [
		{ type: 'textinput', id: 'host', label: 'Address of the matrix', width: 6, minLength: 1 },
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			description: 'Default: 23',
			width: 6,
			default: 23,
			min: 1,
			max: 65535,
		},
	]
}
