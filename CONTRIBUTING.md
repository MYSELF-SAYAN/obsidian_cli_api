# Contributing to Obsidian CLI API

Thank you for your interest in contributing to Obsidian CLI API! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Submitting Changes](#submitting-changes)
- [Reporting Issues](#reporting-issues)
- [Feature Requests](#feature-requests)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

---

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone. We do not tolerate harassment in any form.

## Getting Started

### Fork the Repository

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/obsidian_cli_api
   cd obsidian_cli_api
   ```

### Add Upstream Remote

```bash
git remote add upstream https://github.com/MYSELF-SAYAN/obsidian_cli_api
```

### Sync with Upstream

```bash
git fetch upstream
git checkout main
git merge upstream/main
```

---

## Development Setup

### Prerequisites

- Node.js >= 18
- npm >= 8
- Obsidian CLI
- Obsidian app

### Installation

```bash
# Clone and install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run production server |
| `npm test` | Run tests |
| `npm run lint` | Lint code |
| `npm run format` | Format code |

---

## Making Changes

### Branch Strategy

```
main                    # Stable release
├── develop             # Integration branch
│   ├── feature/xyz     # Feature branches
│   ├── fix/xyz         # Bug fix branches
│   └── docs/xyz        # Documentation branches
```

### Creating a Branch

```bash
# For features
git checkout -b feature/your-feature-name

# For bug fixes
git checkout -b fix/your-bug-fix

# For documentation
git checkout -b docs/your-doc-update
```

### Naming Conventions

- Feature branches: `feature/description`
- Bug fixes: `fix/description`
- Hot fixes: `hotfix/description`
- Documentation: `docs/description`

---

## Submitting Changes

### Commit Guidelines

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting
- `refactor` - Code restructuring
- `test` - Adding tests
- `chore` - Maintenance

**Examples:**
```bash
git commit -m "feat(file): add batch delete endpoint"
git commit -m "fix(search): correct query encoding"
git commit -m "docs(readme): update API examples"
```

### Push and Create PR

```bash
# Push your branch
git push origin feature/your-feature-name

# Create Pull Request on GitHub
```

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Checklist
- [ ] Code follows project style
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console errors/warnings
```

---

## Reporting Issues

### Before Creating an Issue

1. Search existing issues
2. Check if it's already reported
3. Verify with latest version

### Creating a Bug Report

Include:
- Obsidian API version
- Node.js version
- Operating system
- Steps to reproduce
- Expected vs actual behavior
- Error messages/logs

**Bug Report Template:**
```markdown
**Version:** x.x.x
**Node:** v18.x
**OS:** Windows/macOS/Linux

**Steps:**
1. Go to '...'
2. Click on '...'
3. See error

**Expected:** What should happen

**Actual:** What actually happens

**Logs:**
```
[paste relevant logs]
```
```

### Creating a Performance Issue

```markdown
**Endpoint:** /api/example

**Vault Size:** ~X files

**Response Time:** Xms

**Expected:** < 100ms

**Actual:** XXXXms
```

---

## Feature Requests

### Submitting Features

1. Check existing issues/roadmap
2. Describe the use case clearly
3. Explain expected behavior
4. Provide code examples if applicable

**Feature Request Template:**
```markdown
## Feature Description
Brief description of the feature

## Use Case
Why is this needed?

## Proposed Solution
How should it work?

## Alternatives Considered
Other approaches evaluated?

## Additional Context
Screenshots, examples, references
```

---

## Coding Standards

### TypeScript Guidelines

- Use strict TypeScript
- Define interfaces for all data structures
- Avoid `any` type
- Use meaningful variable names

### Good Example
```typescript
interface VaultInfo {
  name: string;
  path: string;
  files: number;
  folders: number;
}

async function getVaultInfo(vaultName: string): Promise<VaultInfo> {
  const result = await runCommand(['--vault', vaultName, '--info']);
  return parseVaultOutput(result);
}
```

### Bad Example
```typescript
async function getVault(vault: any): Promise<any> {
  const r = await runCommand(['--vault', vault, '--info']);
  return JSON.parse(r);
}
```

### File Organization

```
src/
├── app.ts           # Express setup
├── server.ts       # Entry point
├── runner.ts       # CLI executor
├── routes.ts       # Route mounting
├── utils/
│   ├── cli.ts
│   └── parse.ts
└── services/
    ├── vault.ts
    ├── file.ts
    └── ...
```

### Service Structure

Each service file should:
- Be named after the service (e.g., `vault.ts`)
- Export an Express Router
- Include JSDoc comments for endpoints
- Handle errors gracefully

---

## Testing

### Writing Tests

```typescript
describe('Vault Service', () => {
  it('should return vault info', async () => {
    const response = await request(app)
      .get('/api/vault?vault=test')
      .expect(200);
    
    expect(response.body.success).toBe(true);
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test file
npm test -- vault.test.ts
```

### Test Coverage

- Unit tests for utilities
- Integration tests for services
- API endpoint tests

---

## Documentation

### Updating Docs

When adding features, update:
- [docs/services/*.md](docs/services/) - Service documentation
- [docs/getting-started.md](docs/getting-started.md) - Getting started
- [docs/prerequisites.md](docs/prerequisites.md) - Prerequisites
- `README.md` - Overview

### Documentation Style

- Use clear headings
- Include code examples
- Add error handling examples
- Mark required vs optional parameters
- Provide use cases

### Example Format

```markdown
### POST /api/file/create

Create a new file.

**Parameters:**
| Name | Type | Required | Description |
|------|------|----------|-------------|
| vault | string | No | Target vault |

**Example:**
\`\`\`bash
curl -X POST "http://localhost:3000/api/file/create"
\`\`\`
```

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

## Questions?

- Open an issue for bugs
- Start a discussion for questions
- Check [docs/](docs/) for documentation

---

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- GitHub profile links

Thank you for making Obsidian CLI API better!