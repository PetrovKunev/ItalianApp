# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Italian language learning app for Bulgarian speakers (A1-B2 levels). Static Next.js app with no backend — all state is persisted in localStorage.

## Commands

- `npm run dev` — start dev server (Turbopack) on localhost:3000
- `npm run build` — static export build (output: `out/`)
- `npm run lint` — ESLint

No test framework is configured.

## Architecture

**Stack:** Next.js 16 (App Router, static export), React 19, Tailwind CSS 4, TypeScript

**Key design decisions:**
- `output: "export"` in next.config.ts — fully static site, no server-side features
- All pages are client components (`'use client'`) since progress state comes from localStorage
- UI language is Bulgarian; learning content is Italian with Bulgarian translations and phonetic transcriptions
- Dark mode via `useDarkMode` hook toggling a `dark` class on `<html>`

**Data layer (`src/lib/data/`):**
- Content is hardcoded in TypeScript files, split by level prefix (`a1-`, `a2-`)
- Each content type (vocabulary, grammar, scenarios, conversations) has its own data file with typed arrays
- `verbs.ts` and `reference.ts` are shared across levels

**Progress system (`src/lib/progress.ts`):**
- localStorage key: `italian-app-progress`
- `useProgress` hook provides `{ progress, updateProgress }` — all pages use this for state
- Spaced Repetition (SRS) with 6 intervals: [0, 1, 3, 7, 14, 30] days
- Mastery levels 0-5 per vocabulary word; level-up requires 80% vocab mastery + all grammar completed
- Streak tracking with daily goal system

**Routing — each page is a standalone learning module:**
- `/` — dashboard with progress overview
- `/vocabulary` — flashcard-based word learning by theme
- `/grammar` — lessons with exercises (fill-blank, choose-correct, reorder, conjugation)
- `/scenarios` — scripted dialogues with quiz
- `/practice` — interactive branching conversations with quality scoring
- `/verbs` — conjugation drills
- `/reference` — quick reference (false friends, useful phrases)

**Custom theme colors** defined in `globals.css` via `@theme`: terracotta (primary/accent), olive (success), navy (text), cream (background), sage (secondary success), with full dark mode palette.
