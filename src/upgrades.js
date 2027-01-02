const isNumberText = (value) => typeof value === 'string' && /^\s*\d+\s*$/.test(value)

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: numbers were text, and the enable/disable presets stored the output under the wrong name
	(_context, { config, actions }) => {
		const updatedActions = []
		for (const action of actions) {
			let changed = false
			if (/^(video|audio)_enable$/.test(action.actionId) && action.options.options) {
				action.options.output ??= action.options.options
				delete action.options.options
				changed = true
			}
			for (const id of ['input', 'output', 'set']) {
				const option = action.options[id]
				if (!option || option.isExpression || !isNumberText(option.value)) continue
				option.value = Number(option.value)
				changed = true
			}
			if (changed) updatedActions.push(action)
		}
		const updatedConfig = isNumberText(config?.port) ? { ...config, port: Number(config.port) } : null
		return { updatedConfig, updatedActions, updatedFeedbacks: [] }
	},
]
