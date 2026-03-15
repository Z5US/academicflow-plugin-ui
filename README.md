# AcademicFlow Plugin UI

Click-through prototype of the AcademicFlow Word add-in taskpane. Shows the complete UI/UX with mock data — no ML model, no Office API dependencies.

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. The UI will simulate model loading and display demo classification results.

## What this is

This repo contains **only the UI layer** of the Citation Detector plugin. All ML inference and Office/Word API calls are replaced with mock implementations that return static demo data.

Use this to:
- Understand the plugin's look & feel
- Click through all UI states (loading, ready, results, error)
- See the exact TypeScript interfaces your feature code will consume

## Architecture

```
src/
├── app.tsx                    # Main app component
├── main.tsx                   # Entry point
├── components/
│   ├── results-list.tsx       # Sentence cards with citation/OK badges
│   └── status-bar.tsx         # Model status indicator
└── lib/
    ├── classifier.ts          # ClassificationResult type + mock classify()
    ├── model-loader.ts        # ModelState type + mock loadModel()
    └── sentence-splitter.ts   # Real sentence splitter (German-aware)
```

## Key interfaces

```typescript
interface ClassificationResult {
  sentence: string;
  label: "citation_needed" | "no_citation";
  score: number;
  reason?: string;
  reasonLabel?: string;
}

type ModelState =
  | { status: "idle"; progress: number }
  | { status: "loading"; progress: number }
  | { status: "ready"; progress: number }
  | { status: "error"; progress: number; error: string };
```

## Stack

- Preact + TypeScript (strict)
- Vite
- Fluent UI design language (inline styles matching Office add-in conventions)
