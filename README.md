# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
pnpm install --frozen-lockfile
```

Use Node.js 24 and pnpm 10 to match the deployment workflow.

## Local Development

```bash
pnpm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
pnpm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Create a public repository named **ai-slops-wiki.github.io** owned by the
**ai-slops-wiki** organization. Push this entire project to
`ai-slops-wiki/ai-slops-wiki.github.io`.

For this checkout, which currently uses `master`:

```bash
git remote add origin git@github.com:ai-slops-wiki/ai-slops-wiki.github.io.git
git add .
git commit -m "Set up GitHub Pages deployment"
git push -u origin master
```

In the repository's **Settings → Pages → Build and deployment**, set **Source**
to **GitHub Actions**. If the first workflow ran before Pages was enabled, rerun
it from the **Actions** tab.

The workflow in `.github/workflows/deploy.yml` installs dependencies from
`pnpm-lock.yaml`, builds Docusaurus, and publishes `build/` on every push to
`main` or `master`. You can also run it manually from the **Actions** tab.

The published site is **https://ai-slops-wiki.github.io/**. The Docusaurus
configuration uses that URL with `baseUrl: '/'`, so the site is served at the
organization's root URL.
