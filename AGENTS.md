# AGENTS.md — CBIT Lab Monitor (frontend-only final defense project)

> Handoff document. The repository itself is the source of truth for code. Where this file and the repo disagree, trust the repo and tell the user. Items marked **[UNVERIFIED]** were given to the user as code in chat but the user never confirmed they work.

---

## 1. Project overview

**Owner:** Roldan James, BSIT 3rd year, MSU-Naawan (Mindanao State University at Naawan). Timezone Asia/Manila.

**Course:** CCC 181 (Applications Development and Emerging Technologies), Section A. This is a **group** project; every member must have commits in the GitHub repo and be able to explain the whole project.

**Product:** "CBIT Lab Monitor" — *Class Monitoring and Management System for the Computer Laboratory of the College of Business and Information Technology (CBIT)*. In the real capstone it has an instructor web dashboard, a Java Student Client, a Spring Boot server and MySQL. **For this course deliverable only a React frontend is built, with mock data.** The backend, the Java client and remote workstation control are capstone work for next semester and are NOT part of this repo or this grade.

**What this repo is:** one integrated React app containing:
- the instructor screens (SRS section 7.1 lists 14 instructor screens), and
- the student screens (SRS lists 11), built as ordinary pages in the same app, simulating the Student Client window.

**Hard deadlines and grading**
- Submit in Google Classroom by **Dec 10, 2026, 6:00 PM (Asia/Manila)**: Vercel production URL + GitHub repo link.
- Oral defense + live demo + 5-minute bug-fixing round + individual Q&A in Week 19 (date assigned by instructor). Absence = score 0.
- Graded by two panelists (Group 50 + Individual 50 each). Group rubric: SRS alignment (8), mock data alignment incl. empty and error cases (5), UI/UX and responsiveness phone/tablet/desktop (8), frontend functionality: working navigation, validated forms, loading/error/empty states, no dead links (9), Vercel deployment + green CI + PR with CI check and Vercel preview comment (6), Docker (5), bug fixing within 5 min (5), presentation (4).
- Course requirements (from the instructor's handouts): app aligned with the group SRS (FR-01 to FR-15), mock data follows the SRS data dictionary, responsive, forms validated, loading/error/empty states, Dockerized (Week 17), GitHub Actions CI + Vercel (Week 18), README with "Run with Docker" and "Deployment" sections, no secrets in the repo, the **full PR loop used at least once** (feature branch → PR → green CI + Vercel preview comment → merge → production deploy), every member's commits visible.
- Defense checklist: production link opens in Incognito with no console errors and refresh on inner pages gives no 404; Docker Desktop running with the container ready; SRS available on screen; team can explain what happens after `git push` and how to roll back a bad deployment.

**Related work already finished (not in this repo):** capstone Chapter 5, DFD, ERD, data dictionary and other diagrams (draw.io). Chapter 5 is on hold until next semester. The SRS must not be changed.

---

## 2. Tech stack, tools, versions

- **React + TypeScript**, Vite `react-ts` template. Check `package.json` for exact versions.
- **react-router-dom** (`BrowserRouter` in `main.tsx`, nested layout routes with `Outlet`, `NavLink`, `Link`, `useNavigate`).
- **lucide-react** for icons. Library use is OK if small; avoid big UI kits.
- **Plain CSS only.** The professor did not teach Tailwind. CSS variables in `src/index.css`. Font: Inter / system-ui.
- TS config enforces: `verbatimModuleSyntax` (types must be `import type { X }`), unused imports/locals are errors (`TS6133`). `npm run build` = `tsc -b && vite build`; CI runs the same, so a failing build means red CI.
- **Docker:** multi-stage `Dockerfile` (node:24-alpine build → nginx:alpine serve), `nginx.conf` with `try_files $uri /index.html`, `.dockerignore`, `docker-compose.yml` mapping `8080:80`.
- **CI:** `.github/workflows/ci.yml`, job name `build-and-test`, Node 24.
- **Deploy:** Vercel (Vite preset) with `vercel.json` rewriting all paths to `/index.html` (needed because of React Router). Live URL seen working: `https://class-monitoring-frontend.vercel.app` (confirm the Vercel account owner with the group).
- **Repo:** public GitHub repo named `class-monitoring-frontend`.
- **User's machine (Windows 11):** Node v24.21.0, Git 2.56.0, Docker Desktop with WSL 2. (Java 21 Oracle JDK, MySQL 8.4 and a Spring Boot 4.2.0 server exist locally in a separate `class-monitoring-system` folder — **never push that folder; not graded.**)
- **Design source:** Figma file key `KOH06cMT5i51pbTFI8KwRW` (frames are labeled with SRS FR ids; screens are 1440x900 desktop, there is no phone design — responsive behavior is our decision).

### Design tokens (`src/index.css` `:root`)
Variable names used everywhere: `--navy` `#13213A`, `--navy-active` `#1B2C4A`, `--gold` `#C49A3A`, `--page-bg` `#F3F5F8`, `--card-bg` (white), `--text` `#161C27`, `--text-muted`, `--border`, `--blue` `#2B5CAB`, `--blue-soft` (very light blue, about `#E8EFFB`), `--green` `#1F7A4D`, `--green-soft` (about `#E6F4EC`), `--orange` `#C26A0C`, `--orange-soft` (about `#FDF1E1`), `--red`, `--red-soft`, `--radius: 8px`, `--space: 16px`. Exact values for the ones without hex live in the user's `index.css`. **Bug history:** `--blue-soft` once had a dark value, which made chips unreadable; keep all `-soft` variables as pale tints.

---

## 3. Decisions made so far (and why)

| Decision | Reason |
|---|---|
| Frontend-only, mock data, no backend | Course rule: "No self-built backend or database is required." Real Spring Boot server is for the capstone next semester. |
| No real server or Node API now; no simulated HTTP error layer | User chose to skip it: "ignore the server where it has error handler". Pages read the mock data/stores directly. Ask the adviser later whether a real running server is expected; if yes, an Express/json-server API can be added behind the stores without changing pages. |
| Student screens live in the same React app | Guide says "one integrated frontend application that includes all your group's modules". |
| Plain CSS, no Tailwind | Not taught in class. |
| Shared state in React Context (`LabProvider`, `SessionProvider`) | Classes, students, enrollments and the running session are read/changed by several screens (top bar, Dashboard, Sessions, Classes, Student Accounts, Class Selection). State lives in memory, so a page refresh resets to the mock data. This is accepted for the demo. |
| Student counts are derived from enrollments, not stored | Prevents numbers disagreeing between screens. |
| `Session.type` values are `'Laboratory Activity'` and `'Laboratory Examination'` | Matches the Figma wording. |
| Top bar lives in the layout (`TopBar`), not in each page | Figma shows it on every instructor screen. |
| Mobile: sidebar hidden under 800px, hamburger bar + slide-in menu with overlay | Rubric grades phone layout; Figma has no phone design. |
| Tables scroll horizontally inside their card on small screens | Avoids page-level sideways scroll. |
| Reusable `ConfirmDialog` | Used for starting an examination and deactivating an account; reuse for other destructive actions. |
| Keep `rule_id (FK)` in Event Record (SRS differs) | User decision from the capstone documentation work. Do not change the SRS. |
| Priorities from SRS: FR-10 (examination controls) is Must Have but FR-06 only Should Have | Open question for the adviser (see section 7). |

---

## 4. Current state

### Done and confirmed working by the user
- Repo setup, Dockerfile/nginx/compose/.dockerignore, README sections (Run locally / Run with Docker / Deployment), `ci.yml`, `vercel.json`, Vercel deploy (live link works, dashboard route opens directly so the rewrite works).
- Router, sidebar layout, `index.css` tokens.
- Instructor Login page (mock auth: `instructor.a` / `password123`).
- Class Selection page incl. empty state ("No classes yet").
- Dashboard (summary cards, workstation grid by rows A–D, "Needs attention" panel, "Recent activity", empty state "No active session"). Seen rendering correctly on the Vercel build.
- Mobile menu in `InstructorLayout` (hamburger bar under 800px).
- Top bar moved into the layout (`TopBar`), session shared via context.

### Built, code given, **[UNVERIFIED]** that it fully works
- **Instructor Registration page** (`InstructorRegister.tsx`): code was given, but the last `App.tsx` the user pasted had **no `/instructor/register` route**, so the "Create an instructor account" link may lead to a blank page. Verify the route, and that a new account then shows the "No classes yet" state.
- **Sessions page** (start form, running view, exam confirmation dialog, End session). The user fixed typos in the file; behavior not confirmed.
- **Classes page** (class table with Select/Rename, students table, Create class, Enroll a student). The user saw the layout; we were still adjusting table CSS (see issues). Latest CSS changes (fixed table layout, 52px rows, 900px breakpoint) not confirmed.
- **Student Accounts page** (table, Edit name, Deactivate with dialog, Reactivate, Create account form with validation). Not confirmed.
- Sticky sidebar fix (`.layout-sidebar` made sticky) — user confirmed the sidebar no longer scrolls away. Compact spacing CSS for short windows not confirmed.

### Not started
Activity Distribution, Application Rules, Notifications, Submissions, Event Records, Dashboard extra states (connection lost, enlarged preview, session expired), login-after-inactivity state, **all student screens**, real seal image, polish/responsive pass, mobile design for tables of other screens, bug-fix practice.

### Known broken / needs fixing
1. **Sidebar footer line "Signed in: Instructor A" is cut off** on short browser windows (user's visible page height is small). Fix given: reduce paddings (`.sidebar` padding 12px; `.sidebar-brand` padding `4px 12px 14px`; `.sidebar-nav` gap 2px; `.sidebar-link` padding `8px 12px`; `.sidebar-footer p` padding `4px 12px 0`), `.sidebar { height: 100%; overflow-y: auto }`, `.sidebar-footer { margin-top: auto; flex-shrink: 0 }`. User reported "nothing changes" until they found zooming out lets them scroll the sidebar; compact CSS was the last thing given. Verify.
2. `Sidebar.tsx`: label should read **"Student Accounts"** (Figma), and the Classes link path should be lowercase `/instructor/classes`.
3. `Sidebar.tsx` imports `clearSession` from `'../services/sessions'` while this document (and the original instructions) name the file `session.ts`. **Check the real file name and make every import match.**
4. "Signed in: Instructor A" is hard-coded; should show the signed-in instructor's `fullName`.
5. The seal/logo is a **placeholder gold circle** (login, class selection) and absent in the sidebar; the Figma has the real MSU-Naawan seal next to "CBIT Lab Monitor". Needs the logo file in `public/` (e.g. `public/seal.png`) from the user.
6. The running mock session (`currentSession`, "Activity 1", Class A) is global, so a newly registered instructor sees Instructor A's running session and the Dashboard grid. Acceptable for the demo; could be made per-instructor.
7. `SessionProvider.startSession` falls back to `'Class A'` and `startedBy: 'Instructor A'` hard-coded; should use the selected class and signed-in instructor.
8. `Classes.css` is imported by `StudentAccounts.tsx` and its `cls-*` classes are reused (tables, forms, chips). Fine for now; consider moving shared table/form styles to a common CSS file in the polish pass.
9. File-name inconsistencies in the user's copy (they sometimes type singular names): `src/data/instructor.ts` (singular) and `src/data/notification.ts` (singular) are what the imports use. Keep spelling consistent rather than renaming without checking all imports.

### Git state
- Work was on branch `feature/instructo-sessions` (typo). The user was told to rename it (`git branch -m feature/instructor-screens`), push with `git push -u origin feature/instructor-screens`, and open a PR to `main`. **Not confirmed pushed.** The user earlier said there was no PR in GitHub and that a push "did not go to main". A previous commit message "Add class selection and dashboard summary" was made. The PR loop evidence (green `build-and-test` check + Vercel preview comment + merge) has **not** been captured yet. Check `git status`, `git branch -vv`, GitHub PR list, Vercel deployments (which branch produced the live deployment?).
- Groupmates: they must be invited as collaborators, and one member must own the Vercel project (free Hobby plan cannot deploy a private org repo). Decide and test early.

---

## 5. Conventions and preferences

### How the user works (important)
- **The user wants to type the code themselves** to learn it, not copy-paste whole files or receive a zip. Give **small steps with a short explanation of why**, one screen or part at a time, and wait for "next".
- Iterative: confirm the approach, build a small part, let the user test, then continue. Ask the user to run `npm run build` and `npm run dev` after each step; give a concrete **Check** list (what they should see, plus an intentional break/restore test).
- Their typical mistakes (check these first when something looks wrong): VS Code **auto-imports** unrelated symbols (e.g. `import type { instructors } from "./instructor"`, `Divide`, `CircleParking`), misspelled class names (`dash-ship`, `dash-laber`), misspelled CSS variables (`--card-between`), `typeof=` instead of `type=`, missing `{}` in JSX, a stray `</div>` inside a string, forgetting to save, forgetting to import a new CSS file, stale dev server (restart + Ctrl+Shift+R). They paste whole files back when stuck; compare line by line.
- Match the Figma design closely, then add what Figma lacks (responsive, empty/error states).
- Don't dump big refactors. Prefer extending existing files with small edits.
- Plain, direct communication; the user is tired and busy late at night; keep explanations short.

### Code conventions
- TypeScript, function components, default exports for pages/components, named exports for providers; `import type` for types.
- Page-scoped CSS prefixes to avoid collisions: login `login-*`, class selection `class-*`, dashboard `dash-*`, top bar `topbar-*`, sessions `ses-*`, classes and student accounts `cls-*` (and `stu-*` for student-account extras), workstation card `ws-*`, dialog `dialog-*`, layout `layout-*`/`mobile-*`, sidebar `sidebar-*`.
- Files: pages in `src/pages/instructor/` (and `src/pages/student/` for student screens), reusable pieces in `src/components/`, mock data in `src/data/`, Context in `src/context/`, tiny helpers in `src/services/`.
- Context pattern: `xContext.ts` (createContext + `useX` hook + value type) and `XProvider.tsx` (component only), to keep React fast-refresh happy.
- Forms: `noValidate` + own validation, inline error text under the field with a red border, `aria-*` where cheap. Destructive actions use `ConfirmDialog`.
- Tables: wrapper `overflow-x: auto`, `table-layout: fixed`, row height 52px, 4-column widths 26/18/22/34%.
- Responsive breakpoints used so far: 1100px (dashboard side column drops under the grid), 1000px (dashboard stat cards 2 columns), 900px (classes/student accounts stack; session type cards 1 column), 800px (mobile sidebar + login stacking), 600px/500px (single columns).
- Never commit secrets or `.env`. Never push the old backend folder.

### Git workflow
- Feature branch per screen group (`feature/<name>`), commit often with plain messages, push, PR to `main`, wait for green CI + Vercel preview comment, merge. Each group member takes screen groups on their own branches so every member's commits show.
- Commit messages used so far are short imperative sentences ("Add classes page"). If this agent creates commits, add the trailer lines the user's harness requires if any; otherwise plain messages.

### Documentation/diagram preferences (capstone docs, if asked)
- draw.io XML imported via diagrams.net (Extras → Edit Diagram or File → Import).
- Diagrams: clean, minimal flow lines, **one label per arrow** (no combined "/" labels). Gane-Sarson DFD, crow's foot ERD.
- Prefers quick chat answers over generating documents unnecessarily.

---

## 6. Key code, schemas and structure

### Folder structure (expected; verify against repo)
```
class-monitoring-frontend/
├─ .github/workflows/ci.yml
├─ Dockerfile  nginx.conf  .dockerignore  docker-compose.yml  vercel.json  README.md
├─ public/                      (put seal.png here)
└─ src/
   ├─ main.tsx                  BrowserRouter > LabProvider > SessionProvider > App
   ├─ App.tsx                   all routes
   ├─ index.css                 CSS variables + base
   ├─ components/
   │  ├─ Sidebar.tsx/.css       9 nav links + Sign out
   │  ├─ InstructorLayout.tsx/.css   mobile bar, sticky sidebar wrapper, overlay, <TopBar/>, <Outlet/>
   │  ├─ TopBar.tsx/.css
   │  ├─ PlaceholderPage.tsx    for screens not built yet
   │  ├─ WorkstationCard.tsx/.css
   │  └─ ConfirmDialog.tsx/.css
   ├─ context/
   │  ├─ labContext.ts  LabProvider.tsx
   │  └─ sessionContext.ts  SessionProvider.tsx
   ├─ data/   instructor.ts  classes.ts  students.ts  enrollments.ts
   │          workstations.ts  sessions.ts  notification.ts  activity.ts
   ├─ services/ session.ts (sessionStorage helper; see issue 3 on file name)
   └─ pages/instructor/
      InstructorLogin.tsx/.css   InstructorRegister.tsx   ClassSelection.tsx/.css
      Dashboard.tsx/.css   Sessions.tsx/.css   Classes.tsx/.css   StudentAccounts.tsx/.css
```

### Routes (`App.tsx`)
```tsx
<Routes>
  <Route path="/" element={<Navigate to="/instructor/login" />} />
  <Route path="/instructor/login" element={<InstructorLogin />} />
  <Route path="/instructor/register" element={<InstructorRegister />} />   {/* verify this exists */}
  <Route path="/instructor/select-class" element={<ClassSelection />} />
  <Route element={<InstructorLayout />}>
    <Route path="/instructor/dashboard" element={<Dashboard />} />
    <Route path="/instructor/classes" element={<Classes />} />
    <Route path="/instructor/sessions" element={<Sessions />} />
    <Route path="/instructor/students" element={<StudentAccounts />} />
    <Route path="/instructor/distribution" element={<PlaceholderPage title="Activity Distribution" />} />
    <Route path="/instructor/rules" element={<PlaceholderPage title="Application Rules" />} />
    <Route path="/instructor/notifications" element={<PlaceholderPage title="Notifications" />} />
    <Route path="/instructor/submissions" element={<PlaceholderPage title="Submissions" />} />
    <Route path="/instructor/events" element={<PlaceholderPage title="Event Records" />} />
  </Route>
</Routes>
```
Student routes are not defined yet; plan `/student/...` pages in the same app.

### Mock data (as currently defined)

`src/data/instructor.ts`
```ts
export type Instructor = { id: string; fullName: string; username: string; password: string }
export const instructors: Instructor[] = [
  { id: 'INS-001', fullName: 'Instructor A', username: 'instructor.a', password: 'password123' },
]
export function addInstructor(fullName: string, username: string, password: string): Instructor {
  const newInstructor: Instructor = {
    id: `INS-${String(instructors.length + 1).padStart(3, '0')}`,
    fullName, username, password,
  }
  instructors.push(newInstructor)
  return newInstructor
}
```

`src/data/classes.ts`
```ts
export type ClassItem = { id: string; name: string; instructorId: string }
export const initialClasses: ClassItem[] = [
  { id: 'CLS-001', name: 'Class A', instructorId: 'INS-001' },
  { id: 'CLS-002', name: 'Class B', instructorId: 'INS-001' },
]
```

`src/data/students.ts` (14 accounts; SAMPLE-0006 / Student F is deactivated)
```ts
export type Student = { id: string; name: string; active: boolean }
export const initialStudents: Student[] = [
  { id: 'SAMPLE-0001', name: 'Student A', active: true },
  { id: 'SAMPLE-0002', name: 'Student B', active: true },
  { id: 'SAMPLE-0003', name: 'Student C', active: true },
  { id: 'SAMPLE-0004', name: 'Student D', active: true },
  { id: 'SAMPLE-0005', name: 'Student E', active: true },
  { id: 'SAMPLE-0006', name: 'Student F', active: false },
  { id: 'SAMPLE-0007', name: 'Student G', active: true },
  { id: 'SAMPLE-0008', name: 'Student H', active: true },
  { id: 'SAMPLE-0009', name: 'Student I', active: true },
  { id: 'SAMPLE-0010', name: 'Student J', active: true },
  { id: 'SAMPLE-0011', name: 'Student K', active: true },
  { id: 'SAMPLE-0012', name: 'Student L', active: true },
  { id: 'SAMPLE-0013', name: 'Student M', active: true },
  { id: 'SAMPLE-0014', name: 'Student N', active: true },
]
```

`src/data/enrollments.ts` (Class A = 7 students, Class B = 2)
```ts
export type Enrollment = { classId: string; studentId: string }
export const initialEnrollments: Enrollment[] = [
  { classId: 'CLS-001', studentId: 'SAMPLE-0001' },
  { classId: 'CLS-001', studentId: 'SAMPLE-0006' },
  { classId: 'CLS-001', studentId: 'SAMPLE-0013' },
  { classId: 'CLS-001', studentId: 'SAMPLE-0002' },
  { classId: 'CLS-001', studentId: 'SAMPLE-0003' },
  { classId: 'CLS-001', studentId: 'SAMPLE-0004' },
  { classId: 'CLS-001', studentId: 'SAMPLE-0005' },
  { classId: 'CLS-002', studentId: 'SAMPLE-0007' },
  { classId: 'CLS-002', studentId: 'SAMPLE-0008' },
]
```

`src/data/workstations.ts` (12 PCs, rows A–D, 3 per row; PC-03 has a rule conflict; PC-04 disconnected; PC-06 and PC-10 have no student)
```ts
export type WorkstationStatus = 'connected' | 'disconnected'
export type Workstation = {
  id: string; row: 'A' | 'B' | 'C' | 'D'; status: WorkstationStatus
  studentName: string | null; studentNumber: string | null
  activeApp: string | null; ruleConflict: boolean
}
export const workstations: Workstation[] = [
  { id: 'PC-01', row: 'A', status: 'connected', studentName: 'Student A', studentNumber: 'SAMPLE-0001', activeApp: 'code.exe', ruleConflict: false },
  { id: 'PC-02', row: 'A', status: 'connected', studentName: 'Student B', studentNumber: 'SAMPLE-0002', activeApp: 'winword.exe', ruleConflict: false },
  { id: 'PC-03', row: 'A', status: 'connected', studentName: 'Student C', studentNumber: 'SAMPLE-0003', activeApp: 'game.exe', ruleConflict: true },
  { id: 'PC-04', row: 'B', status: 'disconnected', studentName: 'Student D', studentNumber: 'SAMPLE-0004', activeApp: null, ruleConflict: false },
  { id: 'PC-05', row: 'B', status: 'connected', studentName: 'Student E', studentNumber: 'SAMPLE-0005', activeApp: 'chrome.exe', ruleConflict: false },
  { id: 'PC-06', row: 'B', status: 'connected', studentName: null, studentNumber: null, activeApp: null, ruleConflict: false },
  { id: 'PC-07', row: 'C', status: 'connected', studentName: 'Student G', studentNumber: 'SAMPLE-0007', activeApp: 'excel.exe', ruleConflict: false },
  { id: 'PC-08', row: 'C', status: 'connected', studentName: 'Student H', studentNumber: 'SAMPLE-0008', activeApp: 'code.exe', ruleConflict: false },
  { id: 'PC-09', row: 'C', status: 'connected', studentName: 'Student I', studentNumber: 'SAMPLE-0009', activeApp: 'winword.exe', ruleConflict: false },
  { id: 'PC-10', row: 'D', status: 'connected', studentName: null, studentNumber: null, activeApp: null, ruleConflict: false },
  { id: 'PC-11', row: 'D', status: 'connected', studentName: 'Student K', studentNumber: 'SAMPLE-0011', activeApp: 'chrome.exe', ruleConflict: false },
  { id: 'PC-12', row: 'D', status: 'connected', studentName: 'Student L', studentNumber: 'SAMPLE-0012', activeApp: 'code.exe', ruleConflict: false },
]
```

`src/data/sessions.ts`
```ts
export type Session = {
  id: string; name: string
  type: 'Laboratory Activity' | 'Laboratory Examination'
  status: 'Running' | 'Ended'
  className: string; startedBy: string
}
export const currentSession: Session = {
  id: 'SES-001', name: 'Activity 1', type: 'Laboratory Activity',
  status: 'Running', className: 'Class A', startedBy: 'Instructor A',
}
```

`src/data/notification.ts`
```ts
export type NotificationItem = {
  id: string; kind: 'rule-conflict'; title: string; detail: string
  status: 'pending' | 'reviewed'
}
export const notifications: NotificationItem[] = [
  { id: 'NTF-001', kind: 'rule-conflict', title: 'Application Rule Conflict Detected',
    detail: 'PC-03, Student C, game.exe, 10:42', status: 'pending' },
]
```
(The Notifications screen will need more kinds: closure requested, examination violation. Extend `kind` and `status` accordingly.)

`src/data/activity.ts`
```ts
export type ActivityItem = { id: string; time: string; text: string }
export const recentActivity: ActivityItem[] = [
  { id: 'ACT-4', time: '10:46', text: 'PC-04: Workstation disconnected' },
  { id: 'ACT-3', time: '10:01', text: 'PC-03: Student signed in' },
  { id: 'ACT-2', time: '10:01', text: 'PC-01: Student signed in' },
  { id: 'ACT-1', time: '10:00', text: 'Session started' },
]
```

### Sign-in memory: `src/services/session.ts` (sessionStorage; all calls in try/catch)
```ts
const KEY = 'instructorId'
export function saveSession(id: string) { try { sessionStorage.setItem(KEY, id) } catch { /* ignore */ } }
export function getSessionId(): string | null { try { return sessionStorage.getItem(KEY) } catch { return null } }
export function clearSession() { try { sessionStorage.removeItem(KEY) } catch { /* ignore */ } }
```
Login saves `match.id`, then `navigate('/instructor/select-class')`. ClassSelection redirects to login when `getSessionId()` is null. Sidebar "Sign out" calls `clearSession`.

### `src/context/sessionContext.ts`
```ts
import { createContext, useContext } from 'react'
import type { Session } from '../data/sessions'
export type SessionContextValue = {
  session: Session | null
  startSession: (name: string, type: Session['type']) => void
  endSession: () => void
}
export const SessionContext = createContext<SessionContextValue | null>(null)
export function useSession(): SessionContextValue {
  const value = useContext(SessionContext)
  if (!value) throw new Error('useSession must be used inside SessionProvider')
  return value
}
```

### `src/context/SessionProvider.tsx`
```tsx
import { useState } from 'react'
import type { ReactNode } from 'react'
import { currentSession } from '../data/sessions'
import type { Session } from '../data/sessions'
import { SessionContext } from './sessionContext'
import { useLab } from './labContext'

export function SessionProvider({ children }: { children: ReactNode }) {
  const { selectedClass } = useLab()
  const [session, setSession] = useState<Session | null>(currentSession)

  function startSession(name: string, type: Session['type']) {
    setSession({
      id: `SES-${Date.now()}`, name, type, status: 'Running',
      className: selectedClass?.name ?? 'Class A',
      startedBy: 'Instructor A',
    })
  }
  function endSession() { setSession(null) }

  return (
    <SessionContext.Provider value={{ session, startSession, endSession }}>
      {children}
    </SessionContext.Provider>
  )
}
```

### `src/context/labContext.ts`
```ts
import { createContext, useContext } from 'react'
import type { ClassItem } from '../data/classes'
import type { Student } from '../data/students'
import type { Enrollment } from '../data/enrollments'

export type LabContextValue = {
  classes: ClassItem[]
  students: Student[]
  enrollments: Enrollment[]
  selectedClass: ClassItem | null
  selectClass: (id: string) => void
  createClass: (name: string) => ClassItem
  renameClass: (id: string, name: string) => void
  enrollStudent: (classId: string, studentId: string) => void
  removeEnrollment: (classId: string, studentId: string) => void
  addStudent: (id: string, name: string) => void
  renameStudent: (id: string, name: string) => void
  setStudentActive: (id: string, active: boolean) => void
}
export const LabContext = createContext<LabContextValue | null>(null)
export function useLab(): LabContextValue {
  const value = useContext(LabContext)
  if (!value) throw new Error('useLab must be used inside LabProvider')
  return value
}
```

### `src/context/LabProvider.tsx`
```tsx
import { useState } from 'react'
import type { ReactNode } from 'react'
import { initialClasses } from '../data/classes'
import type { ClassItem } from '../data/classes'
import { initialStudents } from '../data/students'
import type { Student } from '../data/students'
import { initialEnrollments } from '../data/enrollments'
import type { Enrollment } from '../data/enrollments'
import { getSessionId } from '../services/session'
import { LabContext } from './labContext'

export function LabProvider({ children }: { children: ReactNode }) {
  const [classes, setClasses] = useState<ClassItem[]>(initialClasses)
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [enrollments, setEnrollments] = useState<Enrollment[]>(initialEnrollments)
  const [selectedClassId, setSelectedClassId] = useState<string | null>('CLS-001')
  const selectedClass = classes.find((c) => c.id === selectedClassId) ?? null

  function selectClass(id: string) { setSelectedClassId(id) }
  function createClass(name: string): ClassItem {
    const newClass: ClassItem = {
      id: `CLS-${String(classes.length + 1).padStart(3, '0')}`,
      name, instructorId: getSessionId() ?? '',
    }
    setClasses([...classes, newClass])
    return newClass
  }
  function renameClass(id: string, name: string) {
    setClasses(classes.map((c) => (c.id === id ? { ...c, name } : c)))
  }
  function enrollStudent(classId: string, studentId: string) {
    const already = enrollments.some((e) => e.classId === classId && e.studentId === studentId)
    if (already) return
    setEnrollments([...enrollments, { classId, studentId }])
  }
  function removeEnrollment(classId: string, studentId: string) {
    setEnrollments(enrollments.filter((e) => !(e.classId === classId && e.studentId === studentId)))
  }
  function addStudent(id: string, name: string) { setStudents([...students, { id, name, active: true }]) }
  function renameStudent(id: string, name: string) {
    setStudents(students.map((s) => (s.id === id ? { ...s, name } : s)))
  }
  function setStudentActive(id: string, active: boolean) {
    setStudents(students.map((s) => (s.id === id ? { ...s, active } : s)))
  }

  return (
    <LabContext.Provider value={{
      classes, students, enrollments, selectedClass, selectClass, createClass, renameClass,
      enrollStudent, removeEnrollment, addStudent, renameStudent, setStudentActive,
    }}>
      {children}
    </LabContext.Provider>
  )
}
```

### `main.tsx` nesting
```tsx
<StrictMode>
  <BrowserRouter>
    <LabProvider>
      <SessionProvider>
        <App />
      </SessionProvider>
    </LabProvider>
  </BrowserRouter>
</StrictMode>
```
`LabProvider` must be outside `SessionProvider` (session provider calls `useLab`).

### `ConfirmDialog` (props: `title`, `message`, `confirmLabel`, `icon?`, `onConfirm`, `onCancel`)
Renders `.dialog-backdrop` (fixed, dark overlay, click closes) with `.dialog` (`role="dialog"`, `aria-modal`, click inside does `stopPropagation`), a heading with optional icon, message, and Cancel / confirm buttons. Usage:
```tsx
<ConfirmDialog icon={<Lock size={20} />} title="Start Laboratory Examination?"
  message="Freeze mode ... Rules cannot be changed after the start."
  confirmLabel="Start examination" onConfirm={() => type && begin(type)}
  onCancel={() => setConfirmOpen(false)} />
```

### `InstructorLayout` structure
```tsx
<div className="layout">
  <header className="mobile-bar"> hamburger button + "CBIT Lab Monitor" </header>
  <div className={menuOpen ? 'layout-sidebar open' : 'layout-sidebar'} onClick={() => setMenuOpen(false)}>
    <Sidebar />
  </div>
  {menuOpen && <div className="layout-overlay" onClick={() => setMenuOpen(false)} />}
  <main className="layout-main"><TopBar /><Outlet /></main>
</div>
```
CSS essentials: desktop `.layout-sidebar { flex-shrink:0; position:sticky; top:0; height:100vh; align-self:flex-start }`; `.layout-main { flex:1; min-width:0; padding:24px }`; `.mobile-bar`/`.layout-overlay` hidden on desktop. Under 800px: `.layout` column, `.mobile-bar` sticky 56px navy bar, `.layout-sidebar` fixed + `transform: translateX(-100%)` (`.open` → 0) + `height:auto`, `.layout-sidebar .sidebar { height:100% }`, overlay `rgba(0,0,0,.45)`.

### Behaviors of the built pages (read the repo for exact code)
- **Login:** validation errors "Missing information" and "Sign in failed"; red alert box; link to register.
- **Register:** required fields, password ≥ 8 chars, confirm match, duplicate username "Username already taken" (case-insensitive), then `addInstructor`, navigate to login.
- **Class Selection:** lists the signed-in instructor's classes with `countFor(classId)` from enrollments; Open → `selectClass(id)` + go to Dashboard; empty state "No classes yet" with Create class → `/instructor/classes`. Standing brand panel left (440px), card right.
- **Dashboard:** reads `session` (empty-state card with "Go to Sessions" when null); counts computed from `workstations` and `notifications`; workstation grid by row with `WorkstationCard`; right column "Needs attention (n)" and "Recent activity"; layout `.dash-body` grid `1fr 300px` (stacks under 1100px).
- **TopBar:** shows session name, type chip, "Class X. Running. Started by Y", "Monitoring active" chip and bell (badge = pending notifications, hidden when no session); when no session shows "No active session" + selected class name.
- **Sessions:** if a session runs → details card (Class, Started by, Type, Rules, Freeze mode) + End session. Otherwise Start form: name (required), two radio cards (Activity / Examination), info bar text by type, Start disabled until a type is chosen; Examination opens `ConfirmDialog`. Only one session can run at a time (the form is hidden while one runs).
- **Classes:** table (Class, Enrolled, Status "Selected" chip, Actions Select/Rename). Select disabled while a session runs or when already selected. Rename is inline with validation (non-empty, unique per instructor). Students table for the selected class (Active chip / dashed Deactivated chip, Remove enrollment). Create class (validated, auto-selects when none selected). Enroll existing active student not yet enrolled.
- **Student Accounts:** all students sorted by id; Edit name inline; Deactivate (confirm dialog) / Reactivate; Create account form (ID required, `[A-Za-z0-9-]+`, unique; name required) with success note; Cancel clears form.

---

## 7. Open issues and next steps (priority order)

1. **Make the repo state safe and capture rubric evidence.** Run `npm run build`. Confirm the branch is renamed/pushed, open a PR to `main`, capture screenshots of the green `build-and-test` check and the Vercel preview comment, merge, confirm the production deploy updates. Confirm every member can push, and decide who owns the Vercel project.
2. **Verify the [UNVERIFIED] screens** (Register route, Sessions, Classes after the CSS changes, Student Accounts, compact sidebar) with the Check lists in section 4 and fix any typos.
3. **Small known fixes:** sidebar label "Student Accounts", lowercase classes path, `clearSession` import path, footer shows the real instructor name, real seal in `public/`, sidebar and login/register/class selection use it. Add the missing `/instructor/register` route if absent.
4. **Remaining instructor screens, in this order** (each: read the Figma frame, data file(s), page + CSS, route, phone layout, empty/error states):
   - **Activity Distribution** — Figma `20:1444` (FR-labeled; distribute files/materials to students).
   - **Application Rules** — Figma `21:1099` (activity: allowlist or blocklist + website rules, editable during the session) and `21:1314` (examination: allowlist + website rules, locked once the session starts). The Sessions screen already shows summary counts ("Blocklist: 2 applications, 1 website", "Allowlist: 3 applications, 1 website") that should derive from this data.
   - **Notifications** — Figma `21:1501`, `21:1667`, `21:1817`, `21:1907` (pending violation, closure requested, empty, examination variant). Actions per the Sessions copy: dismiss, warn, or request closure; nothing is closed automatically in an activity; in an examination the student gets a warning and no computer is shut down. Reuse `notification.ts`; the Dashboard bell/badge and "Needs attention" panel read it.
   - **Submissions** — Figma `21:1999`.
   - **Event Records** — Figma `21:2224` (session events) and `21:2457` (workstation history). Keep `rule_id (FK)` in the event record.
5. **Dashboard extra states:** connection lost `21:2605`, enlarged workstation preview `65:5944` (click a PC card), session expired `65:6064`, login after inactivity `65:6169`.
6. **Student screens (11)** — Figma frame groups `24:*`, `53:*`, `72:*`, `77:8167` (about 25 frames; inspect each): no active session, sign-in with errors, materials, warnings, blocked application, freeze mode, submit output, auto-save states, website blocked, server unavailable and reconnected, sign-out. Build under `/student/...` as a simulated Student Client window in the same app; share mock state with the instructor side where it makes sense (session, rules, student accounts).
7. **Polish and responsiveness pass:** test every screen at phone, tablet and desktop (Chrome DevTools device mode); fix table overflow, long labels, tap targets; ensure no dead links (all sidebar routes lead to real pages), no console errors, no 404 on refresh of any inner route (production).
8. **Docker verification:** run `docker compose up --build -d`, open `http://localhost:8080`, confirm an inner route survives a refresh; make sure Docker Desktop is running on defense day; README "Run with Docker" and "Deployment" (with the real live link) are up to date.
9. **Bug-fix practice for the defense** (5-minute round): break something on purpose (route typo, wrong state update, bad validation, broken import, CSS layout, failing build) and have each member find and fix it using the console, terminal, Docker Desktop, GitHub Actions and Vercel dashboard while explaining out loud. Also rehearse: what happens after `git push`; how to roll back a bad Vercel deployment; what `-p 8080:80` does; why `package.json` is copied before the source in the Dockerfile; CI vs CD; why Vercel does not run the Dockerfile; why `vercel.json` rewrites to `index.html`.
10. **Questions to confirm with the adviser/classmates** (the user will decide later): which SRS requirements the demo must include (FR-10 examination controls is Must Have but FR-06 only Should Have), whether the student screens belong in the web app (current assumption: yes), whether a real running server is expected (current assumption: no, mock data is allowed by the course guide), and who owns Vercel.
11. **Optional improvements:** per-instructor running session, startedBy from the signed-in instructor, move shared table/form CSS to a common file, extract a `BrandPanel` component shared by login/register/class selection, mobile-friendly card layout for wide tables.

### Out of scope / do not do
- No Spring Boot, MySQL, Java client, or remote workstation control in this repo.
- Do not change the SRS.
- Do not push the old `class-monitoring-system` folder, any `.env`, or credentials.
- Do not replace plain CSS with Tailwind or add a large UI kit.
