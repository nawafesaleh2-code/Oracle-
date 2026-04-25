# Prisma

SQLite datasource (switchable later to PostgreSQL/MySQL).

## Setup

```bash
cp .env.example .env
npm install           # runs `prisma generate` via postinstall
npm run db:push       # creates dev.db from schema.prisma
npm run db:seed       # inserts 5 sample articles + subscribers + draft
```

Other helpers:

| Command               | Description                                      |
| --------------------- | ------------------------------------------------ |
| `npm run db:migrate`  | Create and apply a migration in development      |
| `npm run db:studio`   | Open Prisma Studio at http://localhost:5555      |
| `npm run db:reset`    | Drop and recreate the dev database               |

## Models

- **Article** — slug (unique), title, subtitle, content, author, coverImage,
  tags (JSON string), isPublished, timestamps
- **Subscriber** — email (unique), preferences (JSON string), subscribedAt, isActive
- **NewsletterDraft** — subject, HTML content, sentAt, createdByAI, articlesIds (JSON string)
- **UserInteraction** — subscriberId (FK), articleSlug, readAt, timeSpent

## JSON fields on SQLite

Prisma's `Json` scalar is not supported on SQLite. `tags`, `preferences`, and
`articlesIds` are stored as `String` containing JSON. Use `parseJson` and
`stringifyJson` from `lib/db.ts` when reading and writing these fields.
