# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers and technical recruiters evaluating Harinder Singh for senior full-stack roles. They arrive from LinkedIn, a résumé link or a referral, skim in under a minute, and need to know: what he does, at what level, on what kind of systems, with what stack, and how to reach him.

## Product Purpose

A personal portfolio at harinder.dev. Success is a qualified visitor understanding his seniority and scope in the first screen, finding concrete evidence of shipped work, and booking a call or reaching out on LinkedIn.

## Positioning

8+ years in fintech (Scotiabank, Manulife) building customer-facing banking platforms used by millions: micro-frontends, Node.js backend-for-frontend services, search, secure auth, plus GenAI features. Usually the lead developer, from architecture decision through production. Also ships his own products (MIDI Road).

## Operating Context

- Single page: hero, experience, education, book-a-call (Cal.com embed), footer with LinkedIn and GitHub.
- "Ask AI" sheet answers questions about him from `src/data/portfolio.ts` and `src/data/ai-context.md`.
- Content lives in `src/data/portfolio.ts`; deployed on Vercel.

## Capabilities and Constraints

- React 19, TypeScript, Vite, Tailwind v4, shadcn/ui; UI primitives only via the shadcn CLI.
- No metrics, testimonials or client claims beyond what `portfolio.ts` and `ai-context.md` state.
- Approved for on-page display: Scotiabank projects, independent work (MIDI Road), and a skills/stack summary, all sourced from `ai-context.md`.

## Brand Commitments

- Name: Harinder Singh; domain wordmark `harinder.dev`.
- Incumbent editorial identity is kept (refinement, not redesign): square, flat, black on light gray, red accent, Radio Canada.

## Evidence on Hand

- Employment history and highlights: `src/data/portfolio.ts`.
- Projects, skills, side ventures: `src/data/ai-context.md`.
- No headshot, no screenshots of work, no testimonials, no public metrics beyond "millions of customers" and "99.9%+ uptime". Do not fabricate.

## Product Principles

1. Seniority readable in five seconds: role, domain, scale, location.
2. Evidence over adjectives: name real systems and stacks instead of generic claims.
3. One clear next step: book a call.
4. Restraint is the brand; precision signals professionalism.
