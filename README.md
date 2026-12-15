# Creative Universe Frontend

Frontend application for Creative Universe, an internal platform that connects creative operations, services, and workflows at PT Doran Sukses Indonesia.

This repository contains the application interface, reusable components, and design system implementation. The current development stage focuses on functional prototyping and interface validation.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Application | Next.js, React, TypeScript |
| Design system | Adobe Spectrum 2, Spectrum AI |
| Accessibility | React Aria |
| Styling | Spectrum Style Macros, Tailwind CSS, CSS Modules |
| Build tooling | Webpack, Parcel Macros |
| Preview | Vercel |

## Development

Open a shell in the Git root on Windows (PowerShell) or Linux. Use Node.js
**24.16.0** and npm **12.2.3** for reproducible validation. npm reports a
[`devEngines`](package.json) warning when either version differs. Check
`node --version` and `npm --version` before installing. Use the same operating
system and architecture for install and execution so npm selects the correct
native binaries from `package-lock.json`.

| Command | Description |
| --- | --- |
| `npm ci --no-audit --no-fund` | Install from the committed lockfile |
| `npm run dev -- --hostname 127.0.0.1 --port 3000` | Start the development server at `http://127.0.0.1:3000` |
| `npm run lint` | Run ESLint |
| `npm exec --no -- tsc --noEmit` | Check types after `npm run dev` or `npm run build` has generated Next.js types |
| `npm run build` | Run `prebuild` to prepare Spectrum macros and build with Webpack |
| `npm run start -- --hostname 127.0.0.1 --port 3000` | Serve the build locally after stopping the dev server |

The prototype runs without a backend or required environment variables.
`CLOUD_PREVIEW_HOSTNAME` is optional and scoped to the dev server. See
[Cloud Preview](CLOUD_PREVIEW.md) for the hostname and port supplied by the task.

**Recovery.** Stop the server for this checkout. Check the runtime versions and
rerun `npm ci --no-audit --no-fund` after a lockfile change or a move between
platforms. `npm ci` replaces `node_modules`. If dev output is stale, delete the
ignored `.next/dev` directory in this checkout before restarting. `npm run build`
already clears old build output and preserves `.next/dev`. For a build that
fails in the Spectrum macro preparation step, reinstall from the lockfile and
use the error to check the installed plugin version before changing the workaround.

[npm clean install](https://docs.npmjs.com/cli/v12/commands/npm-ci) ·
[Next.js installation](https://nextjs.org/docs/app/getting-started/installation)

## Repository Structure

```text
frontend/
├── docs/           # Project, system, and feature documentation
├── public/         # Static assets
├── scripts/        # Build utilities
├── src/
│   ├── app/        # Routes, layouts, and application entry points
│   ├── components/ # Reusable interface components
│   └── providers/  # Shared application providers
├── AGENTS.md       # AI agent instructions
└── README.md
```

## Documentation

| Document | Description |
| --- | --- |
| [Project Context](docs/PROJECT_CONTEXT.md) | Scope, architecture, and repository ecosystem |
| [System Documentation](docs/PROJECT_CONTEXT.md#system-documentation) | Design and engineering standards |
| [Component Registry](docs/system/COMPONENT_REGISTRY.md) | Component ownership, public API, and reference implementations |
| [Adobe AI Tooling](docs/system/DESIGN_SYSTEM.md#9-adobe-ai-tooling) | Setup and usage for Spectrum agent skills and MCP servers |
| [Feature Documentation](docs/features/README.md) | Feature specifications and implementation context |
| [Decision Records](docs/decisions/README.md) | Approved design decisions and their history |
| [Component Notes](component-notes/README.md) | Working notes for individual components |
| [Agent Instructions](AGENTS.md) | Guidelines for AI-assisted development |
| [Frontend DevTools](.agents/skills/frontend-devtools/SKILL.md) | Browser inspection, debugging, runtime validation, and [temporary component guides](.agents/skills/frontend-devtools/references/component-guide.md) using Chrome DevTools MCP |
| [Cloud Preview](CLOUD_PREVIEW.md) | Repository-local preview procedure |
| [Knowledge Base](https://github.com/Creative-Universe-App/docs) | Product requirements, open decisions, integration evidence, and release gates |

Start with [Agent Instructions](AGENTS.md) and open the references for the scope of the change. For UI/API changes, link the matching backend contract and tests. Record validation and documentation impact in the PR or handoff. [Shared workflow](https://github.com/Creative-Universe-App/docs/blob/main/GOVERNANCE.md)

## Deployment

Preview deployments use Vercel. The unified release and static export gates are tracked in the [Architecture Baseline](https://github.com/Creative-Universe-App/docs/blob/main/ARCHITECTURE_BASELINE.md#5-blocker-development-integrasi-dan-produksi).
