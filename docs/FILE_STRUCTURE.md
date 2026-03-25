# Aim ON Student Web File Structure

This document explains the starter file layout for the student-facing web app.

## Principles

- Keep this project fully separate from the teacher dashboard.
- Organize code by page and feature area.
- Split shared layout pieces from page-specific components.
- Start with mock data and keep API replacement simple later.

## Structure

```text
project/
  docs/
    FILE_STRUCTURE.md
    aim_on_student_dev_note.md
    MOCK_DATA.md
    SCREEN_FLOW.md
  scripts/
    dev-safe.sh
    dev-safe.mjs
    build-safe.sh
  public/
    aim-on-logo.png
  src/
    app/
      layout.tsx
      globals.css
      page.tsx
      home/page.tsx
      planner/page.tsx
      assignments/page.tsx
      exams/page.tsx
      reports/page.tsx
      profile/page.tsx
      settings/page.tsx
    components/
      layout/
      home/
      planner/
      assignments/
      exams/
      reports/
      profile/
      ui/
    lib/
      mock-data/
      constants/
      utils/
    types/
```

## Notes

- `components/layout` owns the shared student shell, sidebar, header, and mobile nav.
- Each page folder under `components/` should contain only page-specific modules.
- `components/ui` is reserved for reusable shadcn/ui-style primitives.
- `lib/mock-data` should remain the single mock-data entry area during the MVP phase.
