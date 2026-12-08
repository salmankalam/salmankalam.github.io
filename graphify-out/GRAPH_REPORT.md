# Graph Report - salmankalam.github.io  (2026-12-08)

## Corpus Check
- 52 files · ~3,911,042 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 441 nodes · 580 edges · 25 communities (21 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e60ccc53`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sync_repos.py
- Certificates.tsx
- sections/index.ts
- compilerOptions
- Projects.tsx
- dependencies
- capture-screenshots.js
- command
- devDependencies
- graphify.js
- Running Custom Playwright Code
- Cookies
- Browser Automation with playwright-cli
- 3. Heal
- Browser Session Management
- Agent Skill: Principal UI/UX Architect & Motion Choreographer (Awwwards-Tier)
- Tracing
- Salman Kalam — Portfolio
- AGENTS.md
- RESUME.md
- Video Recording
- screenshot-sections.mjs

## God Nodes (most connected - your core abstractions)
1. `main()` - 22 edges
2. `compilerOptions` - 19 edges
3. `get_headers()` - 16 edges
4. `Browser Automation with playwright-cli` - 15 edges
5. `cn()` - 13 edges
6. `Running Custom Playwright Code` - 13 edges
7. `command` - 10 edges
8. `Commands` - 10 edges
9. `Browser Session Management` - 10 edges
10. `captureRepo()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `ProjectCard()` --calls--> `getScreenshots()`  [EXTRACTED]
  src/components/sections/Projects.tsx → src/data/repos.ts
- `ProjectPreviewProps` --references--> `Repo`  [EXTRACTED]
  src/components/ui/project-preview.tsx → src/data/repos.ts
- `AnimatedTextCycle()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/animated-text-cycle.tsx → src/lib/utils.ts
- `DiaTextReveal()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dia-text.tsx → src/lib/utils.ts
- `GlowingEffect()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/glowing-effect.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (25 total, 4 thin omitted)

### Community 0 - "sync_repos.py"
Cohesion: 0.13
Nodes (34): check_pages(), create_deploy_workflow(), create_or_update_file(), detect_pages_source(), disable_pages(), enable_pages(), enable_pages_workflow(), enforce_external_hosting() (+26 more)

### Community 1 - "Certificates.tsx"
Cohesion: 0.11
Nodes (22): Contact(), Status, Hero(), roles, AnimatedTextCycle(), AnimatedTextCycleProps, DiaTextProps, DiaTextReveal() (+14 more)

### Community 2 - "sections/index.ts"
Cohesion: 0.10
Nodes (16): App(), About(), languages, Certificates(), Education(), Footer(), links, Nav() (+8 more)

### Community 3 - "compilerOptions"
Cohesion: 0.08
Nodes (25): DOM, DOM.Iterable, ES2023, src, vite/client, compilerOptions, allowImportingTsExtensions, allowSyntheticDefaultImports (+17 more)

### Community 4 - "Projects.tsx"
Cohesion: 0.13
Nodes (17): blogRepos, Blogs(), categories, categorize(), Category, others, pinned, ProjectCard() (+9 more)

### Community 5 - "dependencies"
Cohesion: 0.08
Nodes (25): class-variance-authority, clsx, @emailjs/browser, motion, dependencies, class-variance-authority, clsx, @emailjs/browser (+17 more)

### Community 6 - "capture-screenshots.js"
Cohesion: 0.16
Nodes (21): applyPlaceholder(), captureRepo(), __dirname, discoverRoutes(), discoverSections(), FOUR04_TITLES, IMAGE_EXTS, isBlankBuffer() (+13 more)

### Community 7 - "command"
Cohesion: 0.11
Nodes (18): GITHUB_PERSONAL_ACCESS_TOKEN, command, environment, type, mcp, github, plugin, $schema (+10 more)

### Community 8 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, playwright, pngjs, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom, typescript (+11 more)

### Community 13 - "Running Custom Playwright Code"
Cohesion: 0.07
Nodes (25): Examples, Inspecting Element Attributes, Debugging Playwright Tests, Running Playwright Tests, Advanced Mocking with run-code, CLI Route Commands, Conditional Response Based on Request, Delayed Response (+17 more)

### Community 14 - "Cookies"
Cohesion: 0.06
Nodes (35): Advanced: Multiple Cookies or Custom Options, Advanced: Multiple Operations, Authentication State Reuse, Clear All Cookies, Clear All localStorage, Clear sessionStorage, Common Patterns, Cookies (+27 more)

### Community 15 - "Browser Automation with playwright-cli"
Cohesion: 0.08
Nodes (24): Browser Automation with playwright-cli, Browser Sessions, Commands, Core, DevTools, Example: Debugging with DevTools, Example: Form submission, Example: Interactive session (+16 more)

### Community 16 - "3. Heal"
Cohesion: 0.09
Nodes (23): 0. How generation works, 1.1 Prerequisite: workspace, 1.2 Prerequisite: seed test, 1.3 Explore the app, 1.4 Write the spec file, 1. Planning, 2.1 Inputs, 2.2 Generate one scenario (+15 more)

### Community 17 - "Browser Session Management"
Cohesion: 0.10
Nodes (20): 1. Name Browser Sessions Semantically, 2. Always Clean Up, 3. Delete Stale Browser Data, A/B Testing Sessions, Attach by channel name, Attach via browser extension, Attach via CDP endpoint, Attaching to a Running Browser (+12 more)

### Community 18 - "Agent Skill: Principal UI/UX Architect & Motion Choreographer (Awwwards-Tier)"
Cohesion: 0.11
Nodes (17): 1. Meta Information & Core Directive, 2. THE "ABSOLUTE ZERO" DIRECTIVE (STRICT ANTI-PATTERNS), 3. THE CREATIVE VARIANCE ENGINE, 4. HAPTIC MICRO-AESTHETICS (COMPONENT MASTERY), 5. MOTION CHOREOGRAPHY (FLUID DYNAMICS), 6. PERFORMANCE GUARDRAILS, 7. EXECUTION PROTOCOL, 8. PRE-OUTPUT CHECKLIST (+9 more)

### Community 19 - "Tracing"
Cohesion: 0.12
Nodes (16): 1. Start Tracing Before the Problem, 2. Clean Up Old Traces, Analyzing Performance, Basic Usage, Best Practices, Capturing Evidence, Debugging Failed Actions, Limitations (+8 more)

### Community 20 - "Salman Kalam — Portfolio"
Cohesion: 0.22
Nodes (8): How to Run It, Salman Kalam — Portfolio, The Execution, The Impact, The Output, The Problem, The Solution, The Technology

### Community 23 - "Video Recording"
Cohesion: 0.22
Nodes (8): 1. Use Descriptive Filenames, 2. Record entire hero scripts., Basic Recording, Best Practices, Limitations, Overlay API Summary, Tracing vs Video, Video Recording

## Knowledge Gaps
- **235 isolated node(s):** `$schema`, `.opencode/plugins/graphify.js`, `type`, `docker`, `run` (+230 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Browser Automation with playwright-cli` connect `Browser Automation with playwright-cli` to `Running Custom Playwright Code`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Why does `Test generation (plan → generate → heal)` connect `3. Heal` to `Running Custom Playwright Code`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **What connects `$schema`, `.opencode/plugins/graphify.js`, `type` to the rest of the system?**
  _235 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sync_repos.py` be split into smaller, more focused modules?**
  _Cohesion score 0.12941176470588237 - nodes in this community are weakly interconnected._
- **Should `Certificates.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `sections/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1010752688172043 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._