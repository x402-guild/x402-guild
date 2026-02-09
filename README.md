<p align="center">
  <a href="https://x402guild.vercel.app">
    <img src="https://x402guild.vercel.app/logo.svg" height="48" alt="x402 Guild" />
  </a>
</p>

<h1 align="center">x402 Guild Directory</h1>

<p align="center">The open catalog of projects, tools, and services building on the <a href="https://www.x402.org/">x402 payment protocol</a>.<br/>Browse the live directory at <strong><a href="https://x402guild.vercel.app">x402guild.vercel.app</a></strong>.</p>

## Developer Activity

![Activity](https://x402guild.vercel.app/api/charts/activity)

![Commits](https://x402guild.vercel.app/api/charts/commits)

See the full interactive report at **[x402guild.vercel.app/developer-report](https://x402guild.vercel.app/developer-report)**.

## What's Inside

The directory tracks **98 projects** across the x402 ecosystem, each cataloged with network support, readiness status, integration complexity, and developer tooling details. The site includes:

- **Ecosystem directory** -- searchable, filterable catalog of every known x402 project
- **Developer report** -- GitHub activity metrics, language breakdowns, and contributor trends
- **Stack overview** -- technical documentation of the x402 protocol architecture
- **Methodology** -- how the data was collected and verified

## Submit a Project

Know a project that should be listed? **Open a [GitHub Issue](https://github.com/x402-guild/x402-guild/issues/new)** with:

- Project name and URL
- One-sentence description (what it does)
- Category: `client-integration`, `service-endpoint`, `infrastructure-tooling`, `facilitator`, or `learning-community`
- Networks supported (Base, Ethereum, Polygon, Solana, etc.)
- Readiness: `production`, `testnet`, `experimental`, `deprecated`, or `stalled`

See [`data/catalog.json`](data/catalog.json) for the full schema and existing entries.

## Development

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)

### Setup

```bash
git clone https://github.com/x402-guild/x402-guild.git
cd x402-guild
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Fetch favicons and build for production |
| `pnpm lint` | Lint and auto-fix with Biome |
| `pnpm format` | Format with Biome |
| `pnpm typecheck` | Run TypeScript type checking |

### Adding a Project via Code

Add an entry to `data/catalog.json` following the existing schema. The catalog uses schema version 1.1.0 -- see [`types/project.ts`](types/project.ts) for the full type definition.

Run `pnpm build` after adding entries to regenerate favicons.

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 16, React 19 |
| Language | TypeScript 5.7 |
| Styling | Tailwind CSS 4, Radix UI |
| Charts | Recharts |
| Linting | Biome |
| Deployment | Vercel |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b my-feature`)
3. Commit your changes
4. Open a pull request

For data contributions (adding/updating projects), you can also open a GitHub Issue instead of a PR.

## License

MIT
