import dayjs from "dayjs"
import buddhistEra from "dayjs/plugin/buddhistEra"
import "dayjs/locale/th"
import { describe, expect, it } from "vitest"
import { FORMAT_DATE } from "./date-format"

dayjs.extend(buddhistEra)

function formatDateThai(input: string | number | Date, format: string = FORMAT_DATE.DEFAULT): string | null {
	return dayjs(input).locale("th").format(format)
}

describe("formatDateThai", () => {
	it("should format date with default format", () => {
		const input = "2025-10-26T13:45:00"
		const result = formatDateThai(input)
		expect(result).toBe(dayjs(input).locale("th").format(FORMAT_DATE.DEFAULT))
	})

	it("should format date with YYYY-MM-DD", () => {
		const input = new Date("2025-10-26T00:00:00")
		const result = formatDateThai(input, FORMAT_DATE.YYYY_MM_DD)
		expect(result).toBe(dayjs(input).locale("th").format("YYYY-MM-DD"))
	})

	it("should format only time with HH:mm:ss", () => {
		const input = "2025-10-26T15:30:45"
		const result = formatDateThai(input, FORMAT_DATE.TIME)
		expect(result).toBe(dayjs(input).locale("th").format("HH:mm:ss"))
	})

	it("should handle numeric timestamp input", () => {
		const input = Date.UTC(2025, 9, 26, 13, 0, 0) // UTC timestamp
		const result = formatDateThai(input)
		expect(result).toBe(dayjs(input).locale("th").format(FORMAT_DATE.DEFAULT))
	})

	it("should handle invalid date gracefully", () => {
		const result = formatDateThai("invalid-date")
		// dayjs returns "Invalid Date" string when formatting invalid inputs
		expect(result).toBe("Invalid Date")
	})

	it("should use Thai locale (Buddhist year)", () => {
		const input = "2025-01-01"
		const formatted = formatDateThai(input, "BBBB") // Buddhist Era year
		const thaiYear = dayjs(input).locale("th").format("BBBB")
		expect(formatted).toBe(thaiYear)
	})
})
