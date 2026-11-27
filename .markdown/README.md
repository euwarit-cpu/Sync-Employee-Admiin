# Work Summary

## 1. Initial request and discovery
- Located `WebAdminconfig.html` at the repository root.
- Confirmed it was a standalone HTML file and not wired into `app/routes.ts`.
- Reviewed project structure and protected route behavior.

## 2. Planned migration decisions
- Chosen target: migrate into current app structure.
- Chosen route scope: protected route.
- Chosen URL path: `/admin-config`.

## 3. First implementation pass (React component migration)
- Created `app/features/admin-config/pages/admin-config.page.tsx` as a React page.
- Added protected route in `app/routes.ts`.
- Added tests at `app/features/admin-config/pages/admin-config.page.test.tsx`.

## 4. Test/toolchain troubleshooting
- `pnpm` was initially unavailable in shell.
- Installed Playwright browsers using `pnpm exec playwright install`.
- Re-ran `pnpm test` successfully.

## 5. Dev server and runtime setup
- `pnpm dev` failed on Windows due to Unix-style env syntax.
- Used Windows script `pnpm win-dev` instead.
- Dev server runs at `http://localhost:5173`.
- `.env` configured with `VITE_API_URL=` (empty — relative URLs go through Vite proxy), `VITE_APP_NAME=SyncEmployee`, `VITE_CLIENT_ID=12345`.

## 6. Login implementation & bug fixes (`app/features/auth/pages/login.page.tsx`)
- Fixed `clientLoader`: replaced broken `context.get` with localStorage + JWT expiry check.
- Added `try/catch` around API call — returns `"Invalid email or password"` on failure.
- Added `type="password"` to password field so input is masked.
- Removed optional `name` field — login only requires email + password.
- Wired `admin-config` as a protected route in `app/routes.ts`.
- Login success redirects to `/admin-config`; already-authenticated users visiting `/login` also redirect there.

## 7. API alignment
- Fixed Axios `PUBLIC_API_URI`: `/login` → `/api/auth/v1/login`.
- Fixed request body: `username` → `email` to match actual API contract.
- Endpoint: `POST /api/auth/v1/login` with body `{ email, password }`.

## 8. Full login response shape
API returns: `{ accessToken, refreshToken, expiresInSeconds: 900, tokenType: "Bearer" }`.
- `LocalStorageKey` enum: added `EXPIRES_IN = "expiresIn"`, `TOKEN_TYPE = "tokenType"`.
- `AuthUser` interface: added `expiresInSeconds: number`, `tokenType: string`.
- `auth.service.ts`: extracted `LoginResponse` type with all 4 fields.
- `login.page.tsx`: stores all 4 fields to localStorage after login.
- `auth.provider.tsx`: reads and hydrates all 4 fields on session restore.

## 9. CORS fix — Vite proxy
- Backend at `http://localhost:5035` has no CORS headers.
- Solution: set `VITE_API_URL=` (empty) so Axios uses relative URLs, then forward through Vite proxy.
- `vite.config.ts` proxy entries:
  - `/api` → `http://localhost:5035`
  - `/SystemConfig` → `http://localhost:5035`
  - `/SyncEmployeeData` → `http://localhost:5035`

## 10. Axios interceptor — Bearer token
- `app/lib/axios-client.lib.ts` reads `tokenType` from `LocalStorageKey.TOKEN_TYPE` (localStorage).
- Authorization header: `` `${tokenType} ${token}` `` — falls back to `"Bearer"` if not set.
- `PUBLIC_API_URI` list skips token injection for public endpoints.

## 11. Admin-config dynamic API cards
Feature: `app/features/admin-config/`

### Interface (`interfaces/sync-system-config.interface.ts`)
```ts
SyncSystemConfig { syncSystemId, name, description, companyCode, type, platform, schedule, isActive }
SyncSystemConfigResponse { status, result: SyncSystemConfig[] }
```

### Service (`services/admin-config.service.ts`)
- `getSyncSystemConfigs()` → `GET /SystemConfig/v1/SyncSystemConfigData`
- `syncSourceJob(id)` → `POST /SyncEmployeeData/v1/SyncEmployeeCenterDataJob`
- `syncTargetJob(id)` → `POST /SyncEmployeeData/v1/SyncEmployeeTargetDataJob`

### Page (`pages/admin-config.page.tsx`)
- `useQuery(syncConfigQuery)` fetches cards on mount.
- `ApiCard` component: own `useMutation`, dispatches source or target job by `config.type`.
- `parseCronSchedule`: converts quartz cron → human-readable (e.g. `"0 0/45 * * * ?"` → `"Every 45 minutes"`).

## 12. Admin-config page styling — matches `Req/Design/WebAdminconfig.html`
- Fixed dark sidebar (72px, `#0F172A`) with indigo gear icon and user avatar.
- Sticky header: "API Management" title, subtitle, `API v2.4.1` badge, pulsing green "System Online" dot.
- Tab bar: "API Run" (active), "API Config", "API Logs" — `useState<Tab>` switches content.
- `ApiCard`: white card, `border-radius: 12px`, `border: 1px solid #E2E8F0`, hover shadow.
- `POST` badge: `.badge-info` style — `#E0F2FE` bg / `#0EA5E9` text.
- Status dot: `#94A3B8` idle, `#10B981` active/running with glow.
- Execute button: green gradient `#059669 → #10B981`, hover lift + shadow.
- `RecentExecutions` section: rendered below card grid after any execution, with color-coded left border.
- IBM Plex Sans + IBM Plex Mono fonts loaded via Google Fonts in `app/root.tsx`.

## 13. Execute button color by `isActive`
- `ApiCard` Execute button is now conditional on `config.isActive`:
  - `isActive: true` → green gradient `#059669 → #10B981`
  - `isActive: false` → red gradient `#DC2626 → #EF4444`

## 14. Status filter buttons — All / Active / Inactive
- Added `StatusFilter = "all" | "active" | "inactive"` state in `AdminConfigPage`.
- Filter row rendered above the card grid (inside "API Run" tab).
- `filteredConfigs` derived from `data.result` based on active filter.
- Button style matches Execute button: `rounded-lg`, gradient background, `hover:-translate-y-px`, colored shadow on active; white border style when inactive.
  - **All** → indigo gradient `#4338CA → #4F46E5`
  - **Active** → green gradient `#059669 → #10B981`
  - **Inactive** → red gradient `#DC2626 → #EF4444`

## 15. Admin-config component extraction
Refactored the single 280-line `admin-config.page.tsx` into a `components/` folder. The page is now ~85 lines (state + composition only); all state stays at the page and is passed down via `value`/`onChange` props (controlled components).

### New folder `app/features/admin-config/components/`
| Component | Source block in `Req/Design/WebAdminconfig.html` |
|---|---|
| `icons.tsx` (`ExecuteIcon`, `SpinnerIcon`, `GearIcon`) | reused SVGs |
| `api-card.tsx` (`ApiCard` + `parseCronSchedule` co-located) | API Run cards |
| `recent-executions.tsx` (`RecentExecutions`) | Recent Executions list |
| `status-filter.tsx` (`StatusFilterBar`) | All / Active / Inactive filter |
| `admin-sidebar.tsx` (`AdminSidebar`) | dark 72px sidebar |
| `admin-header.tsx` (`AdminHeader` + tabs) | sticky header + tab bar |
| `index.ts` | barrel export |

### Shared UI types moved to `interfaces/admin-config-ui.interface.ts`
- `AdminTab = "execute" | "config" | "logs"`, `StatusFilter = "all" | "active" | "inactive"`, `ExecutionRecord`.
- Re-exported from `interfaces/index.ts` so components import via `../interfaces`.

### Not yet built (still placeholders, as before)
- API Config tab (config tables), API Logs tab (log panels), and the select/update/insert/delete modal — design exists in the HTML, code shows "coming soon".

### Verification
- `pnpm typecheck` passes; full suite **119/119 tests pass** (existing `admin-config.page.test.tsx` unchanged — `ApiCard` still tested through the page).

## Current state
- `/login` → validates email + password → `POST /api/auth/v1/login` → stores 4 tokens → redirects to `/admin-config`.
- `/admin-config` is a protected route (auth-gated via `LocalStorageKey.ACCESS_TOKEN` JWT check).
- Admin-config page renders dynamic API cards from real backend (`GET /SystemConfig/v1/SyncSystemConfigData`).
- Execute button color reflects `isActive` (green = active, red = inactive).
- Filter buttons (All / Active / Inactive) above card grid narrow visible cards by `isActive`.
- Execute buttons call real sync job endpoints; results appear in "Recent Executions" list.
- Styling matches `Req/Design/WebAdminconfig.html` (sidebar, header, tabs, cards, button, badges).
- Dev server: `http://localhost:5173`. Backend expected at `http://localhost:5035` (proxied by Vite).
- `pnpm typecheck` passes clean.

## Key files
| File | Purpose |
|---|---|
| `app/features/auth/pages/login.page.tsx` | Login page — clientAction + clientLoader |
| `app/features/auth/services/auth.service.ts` | `login()` API call |
| `app/features/admin-config/pages/admin-config.page.tsx` | Admin-config page — state + composition of components (~85 lines) |
| `app/features/admin-config/components/` | Extracted UI: `ApiCard`, `RecentExecutions`, `StatusFilterBar`, `AdminSidebar`, `AdminHeader`, `icons` (barrel `index.ts`) |
| `app/features/admin-config/services/admin-config.service.ts` | Config + sync job API calls |
| `app/features/admin-config/interfaces/sync-system-config.interface.ts` | Response types |
| `app/features/admin-config/interfaces/admin-config-ui.interface.ts` | Shared UI types: `AdminTab`, `StatusFilter`, `ExecutionRecord` |
| `app/lib/axios-client.lib.ts` | Axios client with Bearer token interceptor |
| `app/types/enums/local-storage.enum.ts` | `ACCESS_TOKEN`, `REFRESH_TOKEN`, `EXPIRES_IN`, `TOKEN_TYPE` |
| `app/shared/providers/auth.provider.tsx` | Hydrates auth state from localStorage on load |
| `app/routes.ts` | Route wiring — admin-config under protected layout |
| `vite.config.ts` | Vite proxy: `/api`, `/SystemConfig`, `/SyncEmployeeData` → `localhost:5035` |
| `.env` | `VITE_API_URL=` (empty for proxy), `VITE_APP_NAME`, `VITE_CLIENT_ID` |
| `Req/Design/WebAdminconfig.html` | Design reference for admin-config page |
