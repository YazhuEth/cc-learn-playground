# CC Onboarding Playground

A small TypeScript project used as a practice sandbox for the Claude Code onboarding skill.

## What's inside

- `src/utils.ts` - Utility functions (some have intentional bugs for practice)
- `src/api.ts` - Simulated API layer with user CRUD
- `src/config.ts` - App configuration (with TODOs)
- `src/index.ts` - Entry point
- `tests/utils.test.ts` - Tests (some will fail due to the bugs)

## Setup

```bash
npm install
npm test      # Run tests (some will fail on purpose)
npm run build # Compile TypeScript
```

## Intentional issues to practice with

- **Bugs in utils.ts**: `slugify`, `capitalize`, and `truncate` have known bugs
- **Failing tests**: Some tests expose the bugs above
- **TODOs**: Several TODO comments throughout the code to practice finding and implementing
- **Missing features**: Search, validation, and error handling can be added
