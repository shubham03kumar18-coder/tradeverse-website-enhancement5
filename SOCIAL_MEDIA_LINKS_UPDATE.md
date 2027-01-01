# Tradeverse City — Social Media Links & WhatsApp Redirect Update

**Repository:** `shubham03kumar18-coder/tradeverse-website-enhancement5`  
**Branch:** `main`  
**Local folder:** `C:\Users\SHUBHAM\tradeverse-website-enhancement5`  
**Live website:** `https://tradeverse-website-enhancement5.vercel.app/`

---

## 1. Updated Social Media Destinations & Display Labels

| Platform | Old Destination | New Destination | Display Label |
| --- | --- | --- | --- |
| **Telegram** | `https://t.me/+919318336747` (plus `?start=...` in course modal) | `https://t.me/tradeversecitybharat` | `@tradeversecitybharat` |
| **Instagram** | `https://instagram.com/TRADEVERSE_CITY` | `https://www.instagram.com/tradeverse_city_/` | `@TRADEVERSE_CITY_` |
| **WhatsApp** | `https://wa.me/919318336747?...` | `https://wa.me/919315382010?text=...` | `+91 93153 82010` |

> **Note on voice call phone number:** `PHONE` (`919318336747`), `PHONE_DISPLAY` (`+91 93183 36747`), and `TEL_LINK` (`tel:+919318336747`) in `lib/constants.ts` were intentionally preserved exclusively for voice call (`tel:`) links. The contact section label above the call link in `components/footer.tsx` was updated from `"Call / WhatsApp us directly"` to `"Call us directly"` so it no longer associates the call number with WhatsApp.

---

## 2. Centralized Constants (`lib/constants.ts`)

All shared social media URLs, display labels, and WhatsApp message builders are centralized in `lib/constants.ts`:

- `WA_PHONE = "919315382010"`
- `WA_PHONE_DISPLAY = "+91 93153 82010"`
- `TG_HANDLE = "@tradeversecitybharat"`
- `TG_LINK = "https://t.me/tradeversecitybharat"`
- `IG_HANDLE = "@TRADEVERSE_CITY_"`
- `IG_LINK = "https://www.instagram.com/tradeverse_city_/"`
- `AUTO_MSG` / `AUTO_MSG_ENCODED = encodeURIComponent(AUTO_MSG)`
- `WA_BASE = https://wa.me/${WA_PHONE}?text=${AUTO_MSG_ENCODED}`
- `makeWA(extra?: string)` — returns `WA_BASE` when no extra message is provided, or appends `%0A%0A${encodeURIComponent(extra)}` when a context-specific message is passed.

Unused duplicate `const PHONE = "919318336747"` declarations were removed from 10 component files (`batch-countdown.tsx`, `course-modal.tsx`, `courses.tsx`, `exit-intent-popup.tsx`, `floating-buttons.tsx`, `hero.tsx`, `lead-capture-form.tsx`, `learning-centers.tsx`, `navbar.tsx`, `quick-questions.tsx`).

---

## 3. Files Changed

| File | Changes |
| --- | --- |
| `lib/constants.ts` | Added `WA_PHONE`, `WA_PHONE_DISPLAY`, `TG_HANDLE`, `IG_HANDLE`, `AUTO_MSG`; derived `AUTO_MSG_ENCODED` via `encodeURIComponent`; built `WA_BASE` from `WA_PHONE`. |
| `components/navbar.tsx` | Removed duplicate `PHONE`; imported shared constants; added compact WhatsApp (`WA_BASE`), Telegram (`TG_LINK`), and Instagram (`IG_LINK`) icon links to desktop nav (visible in both logged-in and logged-out states); moved mobile Call / WhatsApp / Telegram / Instagram block outside the logged-out-only branch so mobile social links are always visible in both auth states. |
| `components/footer.tsx` | Replaced local duplicates with imports from `lib/constants.ts`; updated WhatsApp card/button label to `+91 93153 82010`, Telegram card/button/footer labels to `@tradeversecitybharat`, Instagram card/footer/bottom-bar labels to `@TRADEVERSE_CITY_`, and `"Call / WhatsApp us directly"` to `"Call us directly"`. |
| `components/floating-buttons.tsx` | Replaced local constants with `WA_BASE`, `TG_LINK`, `IG_LINK`, `IG_HANDLE`; updated Instagram tooltip to `Follow @TRADEVERSE_CITY_`. |
| `components/batch-countdown.tsx` | Removed duplicate `PHONE`; built `WA_BATCH` via `makeWA(...)`. |
| `components/course-modal.tsx` | Removed duplicate `PHONE`/`TG_LINK`/`AUTO_MSG`; uses `TG_LINK` (no `?start=`) and `${WA_BASE}%0A%0A${course.waText}`. |
| `components/courses.tsx` | Removed duplicate `PHONE`; built `WA_ALL_COURSES` via `makeWA(...)`. |
| `components/exit-intent-popup.tsx` | Removed duplicate `PHONE`/`TG_LINK`; imports `TG_LINK` and `makeWA`; added `noopener,noreferrer` to `window.open(...)`. |
| `components/hero.tsx` | Removed duplicate `PHONE`; built `WA_HERO` via `makeWA(...)`. |
| `components/lead-capture-form.tsx` | Removed duplicate `PHONE`; uses `makeWA(...)`; added `noopener,noreferrer` to `window.open(...)`. |
| `components/learning-centers.tsx` | Removed duplicate `PHONE`/`WA_ALL`; uses `WA_BASE` and `WA_PHONE`. |
| `components/quick-questions.tsx` | Removed duplicate `PHONE`; uses `WA_BASE` and `WA_PHONE`. |

Unchanged consumers automatically inheriting the centralized constants:
- `app/courses/[slug]/page.tsx`
- `app/learning/[slug]/page.tsx`
- `components/sub-page-cta.tsx`

---

## 4. WhatsApp Redirect Message Behavior

### Default Message
```text
Hi TRADEVERSE CITY, I want to start learning the stock market and would like more information about your training program.
```

Encoded `WA_BASE`:
```text
https://wa.me/919315382010?text=Hi%20TRADEVERSE%20CITY%2C%20I%20want%20to%20start%20learning%20the%20stock%20market%20and%20would%20like%20more%20information%20about%20your%20training%20program.
```

### Preserved Context-Specific Messages
- **Navbar (`Enroll Now`):** Default + `Please share course details and fees.`
- **Hero CTA (`WA_HERO`):** Default + `Please guide me which course is best for a beginner.`
- **Batch Countdown (`WA_BATCH`):** Default + `I want to reserve my seat in the upcoming batch. Please confirm availability.`
- **Courses (`View All 14 Courses`):** Default + `Please share the complete course details, fees, and next batch date.`
- **Course Modal (`waLink`):** Default + each course's existing `course.waText` (including emoji encoding).
- **Exit-Intent Popup:** Default + `I want a FREE callback for course guidance. My number is ${phone.trim()}. Please call me.`
- **Lead Capture Form:** Default + `My name is ${name.trim()} and my number is ${phone.trim()}.\nI'm interested in: ${selectedCourse}.\nPlease share complete details, fees & next batch date.`
- **Learning Centers (per-center `Enquire`):** `Hi TRADEVERSE CITY, I am interested in the ${center.title}. Please share more details.`
- **Quick Questions (6 pills):** Each question's exact pre-filled text (`Course Fees?`, `Batch Schedule?`, `Beginner Friendly?`, `Online or Offline?`, `Certificate?`, `1-on-1 Mentorship?`).
- **Course Detail Pages (`app/courses/[slug]/page.tsx`):** Default + `I am interested in the "${course.title}" course at Tradeverse City. Please share complete details, fees, schedule, and how to enroll.`
- **Learning Hub Pages (`app/learning/[slug]/page.tsx`):** Default + `I am interested in the ${hub.title} at Tradeverse City. Please share complete details, schedule, and how to join.`
- **Sub-Page CTA (`components/sub-page-cta.tsx`):** Default + topic-specific enquiry message when `topic` is provided.
- **Footer, Floating Buttons, Navbar social icons, Learning Centers general CTA, Quick Questions main button:** Default `WA_BASE` message.

---

## 5. Desktop & Mobile Navigation Changes

- **Desktop navbar (`components/navbar.tsx`):** Added compact WhatsApp (`WA_BASE`), Telegram (`TG_LINK`), and Instagram (`IG_LINK`) icon links next to the call link in the right actions area — visible in **both logged-in and logged-out states**, preserving existing visual styling.
- **Mobile navbar (`components/navbar.tsx`):** Previously, the Call, Telegram, and Instagram buttons were nested inside the logged-out branch only. Moved the Call, WhatsApp (`WA_BASE`), Telegram (`TG_LINK`), and Instagram (`IG_LINK`) block outside the auth conditional so all social links remain accessible in **both logged-in and logged-out states**.
- **Security attributes:** All 38 social `<a>` tags across 13 files were verified to include `target="_blank"` and `rel="noopener noreferrer"`; both `window.open(...)` calls include `"noopener,noreferrer"`.

---

## 6. Verification & Build Results

- **Old URL / label regex search:** `0` remaining old Telegram (`t.me/+`, `t.me/?...`), old Instagram (`instagram.com/TRADEVERSE_CITY`, `@TRADEVERSE_CITY` without trailing `_`), or old WhatsApp (`wa.me/919318336747`, `wa.me/${PHONE}`) references.
- **Old number `919318336747` / `93183` search:** Present only in `lib/constants.ts:1-2` for voice `TEL_LINK` (`tel:+919318336747`).
- **Node runtime verification (`lib/constants.ts`):** Passed (`WA_BASE`, `makeWA()`, `decodeURIComponent`, `URL` parsing, and all exported labels/URLs match exact required values).
- **External link security audit:** 38/38 social `<a>` tags contain both `target="_blank"` and `rel="noopener noreferrer"`.
- **Production build (`pnpm build`), lint (`pnpm lint`), and TypeScript check (`tsc --noEmit`):** **Not executed in this environment** — `node_modules` is not installed locally, `pnpm` is not installed on PATH, Corepack has no cached `pnpm`, and no ESLint config or `eslint` dependency exists in `package.json`. Per project constraints, no dependencies were installed and no lockfiles were modified.
- **Live website verification:** Not claimed from local checks; see deployment status after push.

---

## 7. Remaining Issues / Follow-Ups

1. Confirm whether the voice call (`tel:`) number in `lib/constants.ts` (`PHONE` / `PHONE_DISPLAY`, currently `+91 93183 36747`) should stay as-is or also be updated to `+91 93153 82010`.
2. Run `pnpm install`, `pnpm build`, and `tsc --noEmit` in an environment with `pnpm` / dependencies available (or verify the Vercel build logs after push).
3. Verify Vercel auto-deployment status in the Vercel dashboard (commit `cc2066a` previously had no `vercel[bot]` deployment entry on GitHub API — check **Settings → Git** and commit-author access if auto-deploy does not trigger).
4. Once deployed, verify the live buttons and rendered links on `https://tradeverse-website-enhancement5.vercel.app/` (both desktop and mobile, logged-in and logged-out).
