<!-- <<<<<<< HEAD
# degradation-index-overview
The Degradation Index is a longitudinal benchmark that tracks the reliability and consistency of AI models over time using fixed, real-world tasks across summarization, code debugging, instruction retention, and code-mixed language understanding.
======= -->
# The Degradation Index — Overview milestone

This version includes the shared application foundation and the first Overview page.

## Run locally
```powershell
npm install
npm run dev
```

## Current Overview features
- Persistent dark/light theme
- Responsive navigation shell
- Four summary metrics
- Verified T1–T10 aggregate comparison
- 30-task matrix with category filtering and task selection
- Mock labels on T11–T30
- Automated checks panel
- Data coverage panel

## Data integrity notes
The exact per-task T1–T10 scores have not been imported into this starter. Those cells intentionally display `N/A`, while the known T1–T10 aggregate averages are shown separately:
- OpenRouter: 2.73/3
- Groq: 2.40/3

T11–T30 use illustrative mock scores, explicitly marked `MOCK`. Mock values are excluded from official averages.

Before publishing, import the exact task-level scores from `runs/scores_v1.csv` into `src/data/benchmark.ts` and verify automated-check counts against the source CSV/raw run data.

## Next
After checking this page in the browser, refine its layout and then implement the Results page.
>>>>>>> a707382 (Initial commit)
