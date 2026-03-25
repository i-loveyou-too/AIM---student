# Mock Data Plan

## Purpose

Mock data lets the student MVP stabilize layout, flow, and copy before backend integration.

## Current Approach

- Store starter page content in `src/lib/mock-data/student-app.ts`.
- Keep shared profile and summary objects in the same file until the dataset grows.
- Use typed content objects so API replacement is mostly a data-source swap.

## Expansion Direction

- Split by page when data becomes larger:
  - `home.ts`
  - `planner.ts`
  - `assignments.ts`
  - `exams.ts`
  - `reports.ts`
  - `profile.ts`
  - `settings.ts`

## Rules

- Mock data should describe realistic student tasks and timelines.
- Avoid UI-only string duplication where a reusable type can help.
- Keep labels warm and student-friendly, not admin-heavy.
