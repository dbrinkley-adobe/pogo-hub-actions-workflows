# Pogo Hub Actions Workflows — Pre-work checklist

> Track high-level readiness before starting project work.
> Mark items `[x]` as you go. Current status snapshot below each section.

---

## 1. GitHub repository

| # | Task | Status |
|---|------|--------|
| 1.1 | Remote `origin` points to `dbrinkley-adobe/pogo-hub-actions-workflows` | ✅ Done |
| 1.2 | First commit pushed to GitHub (`git push -u origin main`) | ⬜ Not done |
| 1.3 | `.gitignore` covers `.env`, `.auth/`, `node_modules/`, `dist/` | ✅ Done |
| 1.4 | Decide branch strategy (just `main`, or `main` + feature branches) | ⬜ Not done |
| 1.5 | (Optional) Branch protection or PR reviews on `main` | ⬜ Not done |

**Quick check:**
```bash
git remote -v          # should show origin → github
git log --oneline -3   # should show commits
git push -u origin main # when ready
```

---

## 2. Local project health

| # | Task | Status |
|---|------|--------|
| 2.1 | Node version matches `.nvmrc` (v22.11.0) | ✅ Done |
| 2.2 | `pnpm install` completed (node_modules present) | ✅ Done |
| 2.3 | `pnpm run lint` passes | ✅ Done |
| 2.4 | `pnpm run build` passes | ✅ Done |
| 2.5 | Template setup complete (`SETUP.md` removed) | ✅ Done |
| 2.6 | `AGENTS.md` project configuration is accurate | ✅ Done |
| 2.7 | Dev server starts (`pnpm dev` → https://localhost:5173) | ✅ Done |

**Quick check:**
```bash
pnpm run lint && pnpm run build   # both should exit 0
pnpm dev                          # opens HTTPS dev server
```

---

## 3. Authentication (IMS + Playwright)

| # | Task | Status |
|---|------|--------|
| 3.1 | `.env` file exists with IMS config | ✅ Done |
| 3.2 | Dev server runs on HTTPS (required for IMS) | ✅ Done |
| 3.3 | IMS sign-in works in browser (manual check) | ⬜ Verify |
| 3.4 | Playwright auth state saved (`.auth/playwright-state.json`) | ⬜ Not done |
| 3.5 | `pnpm playwright:auth` completes successfully | ⬜ Not done |

**Quick check:**
```bash
ls .auth/playwright-state.json    # exists after playwright:auth
pnpm dev                          # then sign in at https://localhost:5173
pnpm playwright:auth              # saves browser auth state
```

---

## 4. Figma connection

| # | Task | Status |
|---|------|--------|
| 4.1 | Figma file access confirmed (can open in browser) | ✅ Done |
| 4.2 | Collect Figma URLs for key screens (fileKey + nodeId) | ✅ Done (1430-54040, 1311-19841) |
| 4.3 | Figma MCP server is enabled in Cursor | ✅ Done |
| 4.4 | Test Figma MCP: pull design context for one node | ✅ Done |
| 4.5 | Map Figma components to Spectrum S2 equivalents | ✅ Done |
| 4.6 | Note any custom components that need building | ✅ Done |

**Quick check:**
- Open Figma file → right-click a frame → "Copy link" → paste URL here
- In Cursor, use Figma MCP `get_design_context` with fileKey + nodeId
- Compare Figma widgets to the Spectrum S2 component list

---

## 5. Adobe services

| # | Task | Status |
|---|------|--------|
| 5.1 | `@adtech/protopack-services-all` installed | ✅ Done |
| 5.2 | Decide which services this project needs (Firefly, PS, LLM, etc.) | ✅ Done (Firefly, Photoshop, Lightroom) |
| 5.3 | Confirm IMS token works with chosen service (test one call) | ⬜ Verify (Firefly wired, needs live test) |

**Quick check:**
```bash
# In a component, after IMS sign-in:
# import { generateV4 } from '@adtech/protopack-services-firefly';
# const result = await generateV4("test prompt", ims.token, ims.apiKey);
```

---

## 6. Pre-flight before project work

| # | Task | Status |
|---|------|--------|
| 6.1 | All sections above green or intentionally skipped | ⬜ |
| 6.2 | Latest state committed and pushed to GitHub | ⬜ |
| 6.3 | Figma screen list ready (URLs + component map) | ⬜ |
| 6.4 | README updated with project-specific description | ⬜ |

---

## Progress summary

| Section | Done | Total | Status |
|---------|------|-------|--------|
| 1. GitHub | 2 | 5 | 🟡 In progress |
| 2. Local project | 7 | 7 | ✅ Complete |
| 3. Auth (IMS) | 2 | 5 | 🟡 In progress |
| 4. Figma | 6 | 6 | ✅ Complete |
| 5. Services | 2 | 3 | 🟢 Almost done |
| 6. Pre-flight | 0 | 4 | 🟡 In progress |

---

## Notes

- **Workspace quirk:** This repo lives under `Documents/Protopack/` which has its own `pnpm-workspace.yaml`. Use `pnpm install --ignore-workspace` if installing from this folder directly.
- **Testing targets:** Claude, Cursor, and Codex (carried over from original TODO).
