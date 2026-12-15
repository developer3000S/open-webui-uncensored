import * as XLSX from 'xlsx';

export interface ExcelTableResult {
	html: string;
	rowCount: number;
}

export const excelToTable = async (worksheet: XLSX.WorkSheet): Promise<ExcelTableResult> => {
	if (!worksheet) {
		return { html: '', rowCount: 0 };
	}

	const html = XLSX.utils.sheet_to_html(worksheet, {
		editable: false
	});
	const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as unknown[][];

	return {
		html,
		rowCount: Array.isArray(rows) ? rows.length : 0
	};
};
