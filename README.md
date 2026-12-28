# Richard Rabil Portfolio

My technical documentation, content engineering, and knowledge management and architecture portfolio, built with [Docusaurus](https://docusaurus.io/). See [AGENTS.md](AGENTS.md) for full project context, architecture decisions, and content plan.

## Local development

```bash
npm start
```

Starts a dev server at `http://localhost:3000/` with hot reload.

## Build

```bash
npm run build
```

Outputs static files to `/build`.

## Lint

Style/spelling checks run via [Vale](https://vale.sh/), configured in `.vale.ini`. Style packages under `styles/` (except `styles/config/`) are fetched with `vale sync` and are not tracked in git.

```bash
vale sync
vale docs/ src/pages/
```

## Deploy

Deploys to GitHub Pages through the shared pipeline in the [Docs That Work kit](https://github.com/rrabil/docs-that-work-kit), which `.github/workflows/pages.yml` calls. The lint, the build, and the checks must pass first.
