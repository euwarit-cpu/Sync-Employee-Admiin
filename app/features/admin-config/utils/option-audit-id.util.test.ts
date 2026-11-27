import { describe, expect, it } from "vitest"
import { auditIdToOptionId, optionIdToAuditId } from "./option-audit-id.util"

describe("option audit id", () => {
	it("matches the backend encoding and round-trips", () => {
		expect(optionIdToAuditId(5)).toBe("00000000-0000-0000-0000-000000000005")
		expect(optionIdToAuditId(26)).toBe("00000000-0000-0000-0000-00000000001a")
		expect(optionIdToAuditId(2n ** 63n - 1n)).toBe("00000000-0000-0000-7fff-ffffffffffff")
		expect(auditIdToOptionId("00000000-0000-0000-0000-00000000001A")).toBe(26)
	})

	it("returns null for ids that are not option audit ids", () => {
		expect(auditIdToOptionId("3bdbebd5-5fbd-4f63-a85a-6c587d0117f1")).toBeNull()
		expect(auditIdToOptionId("00000000-0000-0000-zzzz-000000000001")).toBeNull()
	})
})
