# Obsidian CLI API

A local HTTP API server that wraps the Obsidian CLI, giving you REST access to your vault.

## What is this?

Turns Obsidian CLI commands into HTTP endpoints. Instead of running `obsidian search query=test`, you can call `GET /api/search?query=test`.

## Requirements

- Node.js >= 18
- Obsidian CLI installed and in PATH
- Obsidian app running (for CLI to work)

## Quick Start

```bash
# Clone the repo
git clone https://github.com/MYSELF-SAYAN/obsidian_cli_api
cd obsidian_cli_api

# Install dependencies
npm install

# Start development server
npm run dev

# Server runs at http://localhost:3000
```

## First API Call

```bash
# Get vault info (replace 'youtube' with your vault name)
curl "http://localhost:3000/api/vault?vault=youtube"

# List all files
curl "http://localhost:3000/api/files?vault=youtube"

# Search notes
curl "http://localhost:3000/api/search?query=test&vault=youtube"
```

## Vault Parameter

Most endpoints accept `?vault=<name>` to target a specific vault. If omitted, CLI uses the last active vault.

## Full Documentation

Detailed documentation for all endpoints is available in the [docs](./docs/) folder:

- [Getting Started](./docs/getting-started.md) - Installation and first API call
- [Prerequisites](./docs/prerequisites.md) - System requirements
- [Service Documentation](./docs/services/) - Detailed endpoint docs for each service

## API Endpoints (100+ routes)

| Category | Endpoints |
|----------|-----------|
| **Core** | `/api/help`, `/api/commands`, `/api/version` |
| **Vault** | `/api/vault`, `/api/vault/info`, `/api/vault/list` |
| **Files** | `/api/file`, `/api/files`, `/api/file/read`, `/api/file/create`, `/api/file/append`, `/api/file/prepend`, `/api/file/move`, `/api/file/rename`, `/api/file/delete` |
| **Search** | `/api/search`, `/api/search/context`, `/api/search/open` |
| **Daily** | `/api/daily`, `/api/daily/path`, `/api/daily/read`, `/api/daily/append`, `/api/daily/prepend` |
| **Random** | `/api/random`, `/api/random/read` |
| **Tags** | `/api/tags`, `/api/tag` |
| **Tasks** | `/api/tasks`, `/api/task`, `/api/task/toggle`, `/api/task/set` |
| **Links** | `/api/backlinks`, `/api/links`, `/api/unresolved`, `/api/orphans`, `/api/deadends` |
| **Outline** | `/api/outline` |
| **Properties** | `/api/properties`, `/api/property/:name`, `/api/property/:name` (POST), `/api/property/:name` (DELETE), `/api/aliases` |
| **Templates** | `/api/templates`, `/api/template/:name`, `/api/template/:name/insert` |
| **Plugins** | `/api/plugins`, `/api/plugins/enabled`, `/api/plugin/:id`, `/api/plugin/:id/enable`, `/api/plugin/:id/disable`, `/api/plugin/:id/install`, `/api/plugin/:id/uninstall`, `/api/plugin/:id/reload` |
| **Themes** | `/api/themes`, `/api/theme/current`, `/api/theme/set`, `/api/theme/install`, `/api/theme/:id` (DELETE) |
| **Snippets** | `/api/snippets`, `/api/snippets/enabled`, `/api/snippets/:name/enable`, `/api/snippets/:name/disable` |
| **Publish** | `/api/publish/site`, `/api/publish/files`, `/api/publish/status`, `/api/publish/add`, `/api/publish/remove`, `/api/publish/open` |
| **Sync** | `/api/sync`, `/api/sync/status`, `/api/sync/history`, `/api/sync/read`, `/api/sync/restore`, `/api/sync/open`, `/api/sync/deleted` |
| **History** | `/api/history`, `/api/history/file/:name`, `/api/history/read`, `/api/history/restore`, `/api/history/open` |
| **Diff** | `/api/diff`, `/api/diff/compare` |
| **Workspace** | `/api/workspace`, `/api/workspace/save`, `/api/workspace/load`, `/api/workspace/:name` (DELETE), `/api/tabs`, `/api/tabs/open`, `/api/recents` |
| **Dev** | `/api/devtools`, `/api/dev/debug`, `/api/dev/cdp`, `/api/dev/errors`, `/api/dev/errors/clear`, `/api/dev/screenshot`, `/api/dev/console`, `/api/dev/console/clear`, `/api/dev/css`, `/api/dev/dom`, `/api/dev/mobile`, `/api/eval` |
| **Utils** | `/api/reload`, `/api/restart`, `/api/wordcount`, `/api/web` |

## Response Format

All responses return:
```json
{
  "success": true,
  "data": { ... }
}
```

The `data` field contains parsed CLI output with a `type`:
- `kv` - Key-value pairs
- `list` - Array of items
- `message` - Plain text
- `command-list` - Command IDs

## Example Responses

### GET /api/vault?vault=youtube
```json
{"success":true,"data":{"type":"kv","data":{"name":"youtube","path":"C:\\Users\\sayan\\Documents\\youtube","files":"23","folders":"4","size":"2760"}}}
```

### GET /api/plugins?vault=youtube
```json
{"success":true,"data":{"type":"list","data":["audio-recorder","backlink","bases","bookmarks","canvas",...]}}
```

### GET /api/search?query=test&vault=youtube
```json
{"success":true,"data":{"type":"list","data":["Projects/TestNote.md","Projects/Notes.md"]}}
```

## Project Structure

```
src/
├── app.ts           # Express setup
├── server.ts       # Entry point (port 3000)
├── runner.ts       # Spawns obsidian CLI
├── routes.ts       # Route mounting
├── utils/
│   ├── cli.ts      # Builds CLI args
│   └── parse.ts    # Parses CLI output
└── services/        # One file per route group
    ├── vault.ts
    ├── file.ts
    ├── daily.ts
    ├── search.ts
    └── ... (18 services total)
```

## Development

```bash
npm run dev     # Watch mode with nodemon
npm run build   # Compile TypeScript
npm start       # Run production
```

## Contributing

Contributions welcome! Please read our [CONTRIBUTING.md](./CONTRIBUTING.md) guide before submitting PRs or issues.

## License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) for details.