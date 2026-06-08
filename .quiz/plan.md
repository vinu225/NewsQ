# NoteQ: AI Adaptive Quiz Engine — Frontend Prototype Plan

A UI-only build (no backend) with mock data driving every interaction. Editorial design: Instrument Serif headings, Work Sans body, Cloud White palette with `#3b82f6` as the action accent.

## Design system (src/styles.css)
- Load Instrument Serif + Work Sans via `<link>` in `__root.tsx`; register `--font-display` and `--font-sans` in `@theme`.
- Update OKLCH tokens to Cloud White: background `#fafbfc`, surface `#ffffff`, muted `#e8ecf1`, muted-foreground `#94a3b8`, primary `#3b82f6`, foreground near-black. Tune dark mode for parity.
- Add semantic tokens: `--success`, `--warning`, `--destructive` (already), plus `--streak-0…4` for the contribution grid.

## Folder structure (feature-based)
```text
src/
  components/
    layout/        AppSidebar, AppShell, TopProgress
    ui/            (existing shadcn)
  features/
    dashboard/     SpacedRepetitionCard, StreakCalendar, RecentQuizzesList
    uploads/       DocumentDropzone, YouTubeInput, ProcessingWizard
    quiz/          QuestionRenderer, MCQQuestion, ScenarioQuestion,
                   FillBlankQuestion, TrueFalseQuestion, DifficultyToggle,
                   QuizProgressBar, AnswerFeedback
    review/        ReviewList, SourceViewerModal, PdfSourceView, VideoSourceView
  context/         QuizSessionContext (current session, answers, progress)
  hooks/           useMockUploadProcessing, useQuizSession, useStreakData
  services/        mockData.ts (quizzes, questions, streak, sources),
                   mockYoutubeMeta.ts, mockRagPipeline.ts
  routes/
    __root.tsx     (updated: fonts, shell)
    index.tsx      (redirect → /dashboard, simple hero fallback)
    dashboard.tsx
    uploads.tsx
    quiz.tsx
    review.tsx
```

## Routes
1. **`/` (index.tsx)** — Replace placeholder with a minimal landing that links into `/dashboard` (keeps SSR happy; not the focus).
2. **`/dashboard`** — Three cards in a responsive grid:
   - `SpacedRepetitionCard`: "15 Questions Due Today", CTA → `/quiz?mode=review`.
   - `StreakCalendar`: 53-week × 7-day grid built from mock activity, 5 intensity buckets, hover tooltip with date/count.
   - `RecentQuizzesList`: card grid (source icon PDF/Video/Text, # questions, difficulty pill, score, timestamp).
3. **`/uploads`** —
   - `DocumentDropzone`: react-dropzone-style div using native HTML5 drag events (no extra dep), accepts pdf/doc/txt, animated dashed border on dragover, file chip list.
   - `YouTubeInput`: debounced input; on valid URL, fetch via mock service returning thumbnail + title (uses `img.youtube.com/vi/<id>/hqdefault.jpg`, no API key).
   - `ProcessingWizard`: stepped indicator ("Extracting text" → "Analyzing concepts" → "Generating summary" → "Building quiz"), driven by `setTimeout` mock, ends with CTA to `/quiz`.
4. **`/quiz`** —
   - Pre-quiz: `DifficultyToggle` (Easy/Medium/Hard segmented control) + "Start" button.
   - In-quiz: fixed top `QuizProgressBar`, central `QuestionRenderer` switching on `question.type`:
     - `mcq` → selectable cards w/ radio semantics.
     - `scenario` → markdown scenario block (use simple renderer, no extra dep) + follow-up question.
     - `fill_blank` → inline input inside sentence (split on `___`).
     - `true_false` → two large buttons + "AI Justification" panel revealed after answer.
   - Instant feedback: green/red flash + explanation, then "Next".
   - State held in `QuizSessionContext`; on finish redirect to `/review` with session id.
5. **`/review`** —
   - List of answered questions (correct/incorrect badges).
   - "View Source" opens `SourceViewerModal` (shadcn Dialog, split-screen on desktop):
     - PDF source: embed `<iframe src="<mock pdf url>#page=N">` plus a highlighted excerpt panel beside it (mock chunk text, since real PDF highlight requires PDF.js — note this limitation as mock excerpt panel).
     - Video source: `<iframe src="https://www.youtube.com/embed/<id>?start=<sec>&autoplay=1">` plus transcript snippet around the timestamp.

## Layout shell (components/layout)
- `SidebarProvider` in `__root.tsx` wrapping `<Outlet />`; `AppSidebar` (collapsible="icon") with items: Dashboard, Uploads, Quiz, Review. Active state via `useRouterState`.
- Header bar with `SidebarTrigger` + breadcrumb/title.

## Mock data (services/mockData.ts)
- 8 recent quizzes across PDF/Video/Text sources.
- 365 days of streak counts (weighted random).
- 6 sample questions across all 4 archetypes with sources (one PDF, one YouTube) for the review flow.
- One sample YouTube video (e.g., a known educational video id) for the video source modal.

## Out of scope (explicitly mocked)
- No real file parsing, no RAG, no AI generation, no auth, no persistence — refresh resets state.
- PDF highlighting uses an excerpt panel beside the iframe rather than rendering highlight layers (would require PDF.js integration).

## Tech notes
- No new npm deps beyond what shadcn already provides. Markdown is rendered with a tiny inline helper (paragraph + bold/italic) sufficient for scenario text.
- All colors via semantic tokens; no hardcoded hex in components.
- Each route defines its own `head()` with unique title/description.
