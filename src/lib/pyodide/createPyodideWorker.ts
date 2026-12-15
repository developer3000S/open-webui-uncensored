export const createPyodideWorker = () => {
	return {
		execute: async (_code: string) => ({
			stdout: '',
			stderr: 'Pyodide browser runtime is not staged in this environment.',
			result: null
		}),
		terminate: () => {}
	};
};
