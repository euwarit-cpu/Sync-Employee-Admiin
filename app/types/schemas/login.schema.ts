import { zodResolver } from "@hookform/resolvers/zod"
import { z as zod } from "zod"

const loginSchema = zod.object({
	email: zod.email().min(1),
	password: zod.string().min(4),
	name: zod.string().optional(),
})

export type LoginFormData = zod.infer<typeof loginSchema>

export const loginResolver = zodResolver(loginSchema)
