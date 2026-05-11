import dayjs from "dayjs"
import buddhistEra from "dayjs/plugin/buddhistEra"
import "dayjs/locale/th"

// Extend dayjs with Buddhist era plugin
dayjs.extend(buddhistEra)

export enum FORMAT_DATE {
	DEFAULT = "YYYY-MM-DD HH:mm:ss",
	YYYY_MM_DD = "YYYY-MM-DD",
	TIME = "HH:mm:ss",
}

function formatDateThai(input: string | number | Date, format: string = FORMAT_DATE.DEFAULT): string | null {
	return dayjs(input).locale("th").format(format)
}

export { formatDateThai }
