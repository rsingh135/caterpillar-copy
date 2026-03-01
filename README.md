# Caterpillar Machine Mode

A React + TypeScript + Vite project that recreates Caterpillar-style information architecture with a futuristic machine-first interface, optimized for both humans and AI agents.

## Product Scope

- `Machine` mode with command-oriented UX and deterministic task flows
- `Human` mode with narrative browsing and resource discovery
- `AI Index` mode exposing operation contracts and machine artifacts
- Voice input, theme switching, command palette, and structured feedback capture

## Project Structure

- `src/App.tsx`: app shell, global navigation, keyboard shortcuts, route orchestration
- `src/pages/MachinePage.tsx`: machine-first workflow and operations hub
- `src/pages/HumanPage.tsx`: human browsing presentation
- `src/pages/AiPage.tsx`: operation index and artifact export controls
- `src/components/*`: reusable UI modules (`AgentConsole`, `CommandPalette`, `CatHeader`, etc.)
- `src/data/siteContent.ts`: typed source of truth for content and operation metadata
- `src/api/agentApi.ts`: API abstraction layer for command execution (mocked runtime)
- `src/utils/machineExports.ts`: machine artifact builders/download helpers
- `src/utils/telemetry.ts`: typed telemetry event tracking
- `public/ai-index.json`: canonical machine manifest
- `public/llms.txt`: LLM-readable site summary
- `public/api/agent.json`: agent capability map endpoint
- `public/openapi.json`: OpenAPI contract with request/response schemas
- `public/.well-known/ai-plugin.json`: plugin-style machine manifest
- `public/robots.txt`, `public/sitemap.xml`: discoverability assets

## Agent Contracts

### `ai-index.json`

Contains:
- site metadata (`name`, `version`, `routes`, `inspiration`)
- interface map (`chat`, `voice`, `theme`, `feedback`, `commandPalette`)
- typed operation definitions (`operation`, `description`, `output`)
- content domains for machine discovery
- agent endpoint map (`capabilityMap`, `openApi`, `pluginManifest`)

### `llms.txt`

Contains:
- primary routes
- supported interfaces
- intended operations
- notes about frontend-only mock execution and artifact locations

### Operation Execution Path

1. UI triggers a command (`MachinePage`, `OperationsHub`, `CommandPalette`, `AgentConsole`)
2. Command is routed through `src/api/agentApi.ts`
3. Response is returned to `AgentConsole` and rendered in conversation log

## Telemetry Model

Local telemetry events are stored in browser localStorage under `cat.telemetry.events`.

Current event names:
- `command.run`
- `command.palette.open`
- `metadata.export.ai_index`
- `metadata.copy.llms`
- `feedback.submit`
- `feedback.export`
- `feedback.clear`
- `voice.start`
- `voice.error`

## Setup

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run build
npm run lint
```

## Requirements-Based Validation Checklist

Use this checklist to validate AI-agent-friendly readiness after changes.

### 1) Semantic HTML + Accessibility

- [ ] Landmarks are present (`header`, `nav`, `main`, `section`, `footer` where applicable)
- [ ] Heading hierarchy is logical (single `h1` per page-level view)
- [ ] Skip link works and lands on `#app-main`
- [ ] Command palette is keyboard operable (open, tab cycle, escape close)
- [ ] Interactive controls have clear accessible names

### 2) Structured Data

- [ ] JSON-LD scripts render on app shell and core pages
- [ ] `Organization` and `WebSite` schema validate
- [ ] Machine page schema includes `CollectionPage`, `Product`, and `Offer` entities aligned to visible content
- [ ] AI index page schema describes operation list

### 3) Discoverability

- [ ] `public/robots.txt` exists and allows crawling
- [ ] `public/sitemap.xml` includes core routes and machine artifacts
- [ ] `index.html` includes canonical + social metadata
- [ ] Important content remains visible without requiring multi-step interactions

### 4) Contract Consistency

- [ ] `public/ai-index.json` matches typed source shape in `siteContent.ts`
- [ ] `public/llms.txt` reflects current routes/interfaces/operations
- [ ] Exported artifacts from UI match canonical artifacts semantically

### 5) API Abstraction + Telemetry

- [ ] Command execution flows through `src/api/agentApi.ts` (not in-component heuristics)
- [ ] `/api/agent.json`, `/openapi.json`, and `/.well-known/ai-plugin.json` are available
- [ ] Telemetry events are recorded for command, palette, export, feedback, and voice actions
- [ ] Telemetry payloads are typed and parseable

### 6) Build Hygiene

- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] `ReadLints` reports no new diagnostics

## Deployment Notes

- Replace `https://example.com` values in:
  - `index.html` canonical/OG metadata
  - `public/sitemap.xml`
  - `public/robots.txt` sitemap URL
- Keep `public/ai-index.json` and `public/llms.txt` in sync with `src/data/siteContent.ts` changes.
