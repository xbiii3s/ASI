# Project: AI 无界学院 (AI Boundless Academy)

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui components
- Prisma ORM + PostgreSQL (Supabase)
- NextAuth.js (Auth.js) for authentication
- Zustand for state management
- TanStack Query for server state
- Zod for validation
- Upstash Redis for caching
- Cloudflare R2 for file storage

## Code Standards
- Use "use server" for Server Actions
- All API routes use Route Handlers (app/api/)
- Use Zod for all input validation
- Chinese UI text, English code comments
- Component files: PascalCase (e.g., ArticleCard.tsx)
- Utility files: kebab-case (e.g., use-current-user.ts)
- Always add loading.tsx and error.tsx for route segments
- Always add proper TypeScript types, no `any`
- Use cn() from lib/utils for conditional classNames

## Database
- Always use Prisma for DB operations
- Use cursor-based pagination (not offset)
- Soft delete with deletedAt field where applicable
- Include proper indexes for query performance
- Use transactions for multi-table operations

## API Routes Pattern
- GET: Server Components with direct Prisma queries
- Mutations: Server Actions or API Route Handlers
- Always validate input with Zod
- Always check authentication/authorization
- Return consistent response format: { success, data, error }

## Component Pattern
- Server Components by default
- Client Components only when needed (interactivity, hooks)
- "use client" directive at top of client components
- Shared components in /components/shared/
- Module components in /components/{module}/
- Use shadcn/ui components as building blocks

## Styling
- Tailwind utility classes only, no custom CSS files
- Use shadcn/ui components first before building custom
- Dark mode support via next-themes + Tailwind dark:
- Mobile-first responsive: sm: md: lg: xl:
- Use CSS variables from globals.css for theme colors

## Error Handling
- Try-catch all async operations
- Use error.tsx boundaries for route errors
- Display user-friendly error messages in Chinese
- Log errors to console in development

## AI Features
- Use Anthropic Claude API via official SDK
- Stream responses for long-running AI operations
- Cache AI results in Upstash Redis (TTL: 1 hour)
- Rate limit AI endpoints (10 req/min per user)
