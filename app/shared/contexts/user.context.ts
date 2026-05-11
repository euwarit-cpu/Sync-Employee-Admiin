import { createContext, redirect, replace } from "react-router"
import type { User } from "@/types/interfaces"

export const userContext = createContext<User | null>(null)
