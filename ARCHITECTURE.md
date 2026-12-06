# SafarBelit Project Architecture & Design Patterns

> Project: **safar-bellet-frontend** — hotel booking site (Persian, RTL)
> Stack: **Nuxt 4 + TypeScript (strict) + Nuxt UI v4 + Tailwind CSS 4 + Pinia 3 + vee-validate/yup**

---

## 1. Overall Architectural Pattern: **Layered Architecture**

The project uses a layered architecture with a **one-directional dependency flow**. No page calls `$fetch` directly, and no layer references the layer above it:

```
pages/                →  composables/          →  repositories/       →  useHttp()  ($fetch wrapper)
(presentation)           (orchestration)          (data access)             ↓
                                                                       server/api/*  (Nitro Routes)
                                                                               ↓
                                                             server/utils/*.repository  (fs read/write)
                                                                               ↓
                                                               data/*.json  ←→  public/uploads/
```

| Layer | Path | Responsibility |
|---|---|---|
| Presentation | `app/pages`, `app/components`, `app/layouts` | UI rendering, component composition |
| Orchestration | `app/composables` | Wiring Store ↔ Repository, forms, SEO |
| State | `stores/` | Holding state via Pinia (no network logic) |
| Data access (client) | `repositories/` | Typed API calls |
| HTTP kernel | `app/composables/useApi.ts` | Wrapper over `$fetch` with global loading/error |
| Backend | `server/api` + `server/utils` | Nitro routes and server-side repository |
| Domain model | `types/` + `shared/types` | Types shared across all layers |

---

## 2. Identified Design Patterns

### 2.1 Repository Pattern ⭐ (the project's core pattern)

Implemented **mirrored on both client and server sides**:

- **Client side** — `repositories/hotel.repository.ts`: each repository is a composable named `useXRepository` that encapsulates only the HTTP transport:

```ts
export const useHotelRepository = () => {
  const api = useHttp();
  const getAll = () => api.get<Hotel[]>("/hotels", { showLoading: false });
  const getBySlug = (slug: string) => api.get<Hotel>(`/hotels/${slug}`, ...);
  const filter = (query: HotelFilters = {}) => api.get<Hotel[]>("/hotels", { params: query, ... });
  return { getAll, getBySlug, filter };
};
```

- **Server side** — `server/utils/hotels.repository.ts`: the `readHotels()` / `writeHotels()` functions hide storage details (reading/writing `data/hotels.data.json`) from the API routes.

> Benefit: swapping the current JSON backend for a real database only requires changing the internals of `server/utils/hotels.repository.ts` — without touching any route or component.

### 2.2 Adapter / Facade — `useApi.ts`

`app/composables/useApi.ts` is a **Facade over raw `$fetch`**:
- Automatically adds `baseURL` (from `runtimeConfig.public.apiBase`) and JSON headers
- Global loading management (with an opt-out flag: `showLoading: false`)
- Normalizes errors into a `ref` and returns `null` on failure (instead of throwing)

### 2.3 Container/Presenter (Smart/Dumb Components) + Orchestration via Composables

- Pages (`app/pages`) only **compose**: they call an SEO composable + filter composable + data composable and map entities to card props.
- Components (`app/components/cards`, `sections`, ...) are mostly **dumb/presentational**; logic and side effects live in composables.
- Stores are deliberately "dumb": only state and setters; no fetching inside stores.

### 2.4 Singleton Pattern (Module-Scope State)

`app/composables/useLoading.ts` creates a **global single-instance state** via `useState<boolean>("_loading")`, consumed by the global `<Loading>` overlay in `app.vue`. The same pattern appears via `provide/inject` in `app/app.vue` for `typeSearchOpen`.

### 2.5 Module Augmentation / Declaration Merging

`types/ui.d.ts` augments the `@nuxt/ui` module so custom brand colors (`mokamel`, `primary`, `secondary`) are typed within `ThemeColors` — i.e., type-safe theming.

### 2.6 Design Tokens (three-layer theming)

The design system is implemented with three coordinated layers:

1. **Raw CSS tokens** — `app/assets/css/main.css`: palette as `:root` custom properties (`--primary-color: #192aea`, ...) mapped into Tailwind through a **`@theme`** block (CSS-first config in Tailwind 4), along with fluid typography via `clamp()`, RTL, a branded scrollbar, and custom mask utilities.
2. **Theme registration in Nuxt UI** — `nuxt.config.ts#ui.theme.colors` + `colorMode: false` (light mode only).
3. **Slot-based component overrides** — `app/app.config.ts`: full variant matrix for `ui.button` and `ui.slidoover` per the Nuxt UI v4 "slot theming" API.

Components then wrap primitives (`BtnPrimary`, `HotelCard` around `UCard`) and consume semantic classes (`text-muted`, `bg-elevated`).

### 2.7 Schema-Based Validation

Form validation follows the **Schema Object** pattern: three yup files in `app/validation/` (e.g., `hotel-search.schema.ts` with Persian messages and a cross-field check-in/check-out date test), consumed by search composables (`app/composables/search/`) via vee-validate — forms keep no inline rules.

### 2.8 Mock Backend / File-Based Persistence

The current backend is a **temporary file-based persistence layer** (a Persian comment in `server/api/hotels/index.get.ts` explicitly states it will be replaced later):
- `data/*.json` = the "database"
- `server/api/upload.post.ts` = hardened upload (folder allow-list, MIME/size limits, UUID filenames) into `public/uploads/`
- Admin CRUD in `server/api/dashboard/**` with Persian `createError` messages

### 2.9 Auto-Import Component Composition

All components are `<script setup lang="ts">` and auto-imported by Nuxt with **pathPrefix**: `<SectionsBanner/>`, `<FilterContentSearch/>`, `<IconsXmark/>`, `<LazyLayoutNavbar/>`. Props are typed with generics (`defineProps<{...}>()` + `withDefaults`); two-way binding uses `defineModel`.

---

## 3. Conventions & Structural Notes

| Topic | Status |
|---|---|
| Pinia style | **Mixed**: Setup Style in `stores/hotels.ts` (newer/preferred) vs Options Style in `stores/home.ts` and `stores/ui.ts` |
| Domain imports | `~~/types/x` for root-level and `~/` for `app/` |
| SSR | `useAsyncData` on the home page (`useHome.ts`); rest is client-side |
| i18n | No abstraction — hardcoded Persian-first (RTL, validation messages, Persian literal unions like `FoodMenuType`, slug generation via a hand-written Persian→Latin map in `server/utils/hotels.repository.ts`) |
| Lazy loading | `Lazy*` prefix for heavy components such as the navbar |

### Known Improvement Points

- Inconsistent store styles (Setup vs Options) — unifying on Setup Style is recommended.
- `shared/types/api.ts` (the `ApiResponse<T>` envelope) is defined but never consumed.
- `useFilters.ts` passes a second argument to `repo.filter(payload, citySlug)` which the repository signature does not accept.
- Duplicated JSON data between `data/` and `server/data/`.
- Inconsistent naming/typos: `SortOtionsLg.vue`, `RoomFrom.vue`, mixed lowercase/PascalCase (`starRating.vue` next to `Star.vue`).

---

## 4. Summary in One Sentence

> SafarBelit is a **layered Nuxt 4 application** whose backbone is a **two-sided Repository Pattern (client HTTP + server fs)**, **composable orchestration**, **dumb Pinia state** and a **token-based design system (CSS Variables + @theme + Nuxt UI slot theming)**.

### 2.7 UI Implementation Strategy — Utility-First Styling

The project follows a strict **Nuxt UI + Tailwind CSS 4 utility-first approach**.

- **Component Library:** Nuxt UI v4 is the primary component library. Always reuse its components and variants whenever possible.
- **Utility-First Styling:** Tailwind CSS 4 is the only default styling approach for Vue components.
- **No Component-Level CSS:** Vue components must not contain `<style>`, `<style scoped>`, or inline `style` attributes.
- **No Component-Level Media Queries:** Responsive layouts must use Tailwind responsive utilities.
- **Centralized Customization:** Nuxt UI component styles belong in `app/app.config.ts`; global CSS and design tokens belong in `app/assets/css/main.css`.
- **Custom CSS Exception:** Only use global CSS when a requirement cannot reasonably be implemented with Nuxt UI or Tailwind utilities.

**Styling priority:**

1. Existing Nuxt UI components.
2. Tailwind CSS 4 utility classes.
3. Existing global utilities and design tokens.
4. New global CSS in `main.css` only when absolutely necessary.

The goal is to keep Vue components free of custom CSS, maintain consistent UI, and prevent scattered styling logic across the project.