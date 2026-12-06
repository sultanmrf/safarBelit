# AGENTS.md — Coding Agents Guide

## ⚠️ Step One: Read This File Before Anything Else

Before writing or modifying any code, you must first read [`ARCHITECTURE.md`](./ARCHITECTURE.md) at the project root to understand the project's design patterns, layering, and design system. Summary: layered architecture + two-sided Repository Pattern + Composable Orchestration + Pinia + token-based Nuxt UI theming.

---

## Project Overview

**SafarBelit** — hotel booking frontend, fully Persian and RTL (`lang="fa"`, `dir="rtl"`).

- **Stack**: Nuxt 4 · TypeScript (strict) · Nuxt UI v4 · Tailwind CSS 4 · Pinia 3 · vee-validate + yup · VueUse
- **Backend**: Nitro server routes over mock JSON data (`data/*.json`) — temporary, to be replaced with a real API later.
- **Language**: Responses/commits/UI messages: Persian. Validation and error messages must always be in Persian.

---

## Project Structure (Summary)

```
app/
  pages/            pages (index, hotels/[CitySlug]/[slug], admin/*)
  components/       cards/ sections/ layout/ filter/ search/ ui/ dashboard/ icons/ skeleton/
  composables/      orchestration logic + useApi.ts (HTTP kernel) + search/ + seo/
  layouts/          default.vue (public) and admin.vue (panel)
  validation/       yup schemas with Persian messages
  utils/            pure helpers (auto-imported)
  assets/css/       main.css → :root tokens + Tailwind 4 @theme
repositories/      client-side repositories (useXRepository) — HTTP only
stores/            Pinia stores — state and setters only, no fetching
types/             domain models (BaseEntity, Hotel, Room, HotelFilters, ...)
shared/types/      shared client/server types (#shared)
server/api/        Nitro routes (hotels, dashboard CRUD, upload)
server/utils/      server-side repository (fs read/write on data/)
data/              current JSON "database"
plugins/           datepicker.client.ts, fancybox.client.ts
```

**Mandatory data flow:**
`page → composable → repository → useHttp() → server/api → server/utils.repository → data/*.json`

---

## Coding Rules

1. **Pages never call `$fetch` directly** — only via `composable → repository`.
2. **No network logic inside stores** — stores hold only state and setters; fetching lives in composables.
3. Every new endpoint: first a typed method in `repositories/*.repository.ts`, then consumed by the related composable.
4. Import domain types only from `~~/types/x`; no inline type definitions inside components except local props.
5. All components use `<script setup lang="ts">`; props typed with generics; two-way binding via `defineModel`; emits preferably typed.
6. Auto-import uses pathPrefix: `<SectionsBanner/>`, `<FilterContentSearch/>`, `<IconsXmark/>`. Folder name = component name prefix.
7. Colors and fonts only from tokens: `:root` / `@theme` variables in `main.css` and the theme in `nuxt.config.ts#ui`. A new raw color = add a token, never hardcode hex inside components.
8. Override Nuxt UI component appearance only in `app/app.config.ts` (slot theming), not by scattering classes across files.
9. Form validation only with yup schemas in `app/validation/` + vee-validate; messages in Persian.
10. Do not throw API errors upward — follow the `useApi` pattern: return `null` + an error ref; use the `showLoading: false` flag for silent requests.
11. Store style: **Setup Style** (`defineStore("x", () => {...})`) like `stores/hotels.ts` — do not write Options Style.
12. No unnecessary comments; comment only for non-obvious logic. Existing project comments are in Persian.
13. Write SSR-safe code: access `window`/localStorage only inside `onMounted` or client-only composables.

---

## Workflow

- **Run**: `npm run dev` (Laragon — local address) · **Build**: `npm run build` · **Preview build**: `npm run preview`
- **Testing**: the project has no automated tests; verify changes with `npx nuxi typecheck` and manually checking the relevant page.
- **Before delivering any task**: typecheck passes; the layered data-flow path is respected; UI is correct in RTL and mobile.
- **Admin CRUD**: route in `server/api/dashboard/**` + client repository method + form in `app/components/dashboard/forms/` + consumed in the admin page.
- **File upload**: only via `server/api/upload.post.ts` (do not tamper with MIME/size/folder restrictions).

### 14. UI Styling Rules — Strictly No Component-Level CSS

**Mandatory:** All UI styling must use Nuxt UI components and Tailwind CSS 4 utility classes.

1. **Nuxt UI First:** Always prioritize existing Nuxt UI v4 components (`UButton`, `UInput`, `UCard`, `UModal`, `USelect`, etc.) instead of creating custom components from scratch when a suitable component exists.
2. **Tailwind First:** Use Tailwind CSS 4 utility classes for all layouts, spacing, sizing, typography, colors, borders, backgrounds, shadows, responsive behavior, and positioning.
3. **Absolutely No Internal CSS:** Never write component-specific CSS inside Vue files. This means:
   - No `<style>` or `<style scoped>` blocks.
   - No inline `style=""` attributes.
   - No dynamically generated inline CSS for visual styling.
4. **No Unnecessary Custom Classes:** Do not create custom CSS classes when an equivalent Tailwind utility or existing project utility already exists.
5. **Responsive Design:** Use Tailwind responsive variants (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`) instead of writing media queries.
6. **Nuxt UI Theming:** Customize Nuxt UI component appearances through `app/app.config.ts` and the existing theme configuration, not through component-level CSS overrides.
7. **Global CSS Exception:** If a visual requirement genuinely cannot be implemented using Nuxt UI or Tailwind utilities, add the necessary CSS only to the appropriate global stylesheet (`app/assets/css/main.css`). Never put it inside a `.vue` file. First check whether an existing utility or token can solve the problem.
8. **Existing Design Tokens:** Use the existing CSS variables and semantic theme colors. Never introduce arbitrary hardcoded colors when a project token is available.

**Priority order:**
`Nuxt UI Components → Tailwind CSS 4 Utilities → Existing Global Utilities → Global CSS (only as a last resort)`

Before implementing any UI, inspect existing components, Tailwind utilities, and theme configuration to avoid unnecessary custom CSS.