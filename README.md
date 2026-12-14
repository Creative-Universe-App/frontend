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

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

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
| [Cloud Preview](CLOUD_PREVIEW.md) | Repository-local preview procedure |
| [Knowledge Base](https://github.com/Creative-Universe-App/docs) | Product requirements, open decisions, integration evidence, and release gates |

Start with [Agent Instructions](AGENTS.md) and open the references for the scope of the change. For UI/API changes, link the matching backend contract and tests. Record validation and documentation impact in the PR or handoff. [Shared workflow](https://github.com/Creative-Universe-App/docs/blob/main/GOVERNANCE.md)

## Deployment

Preview deployments use Vercel. The unified release and static export gates are tracked in the [Architecture Baseline](https://github.com/Creative-Universe-App/docs/blob/main/ARCHITECTURE_BASELINE.md#5-blocker-development-integrasi-dan-produksi).
