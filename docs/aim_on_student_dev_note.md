# Aim ON Student Web Dev Note

## Project Direction

- Build a student-facing companion app that matches the teacher dashboard brand.
- Keep the experience warm, calm, and mobile-first.
- Use white and soft backgrounds with rose-red accents and clean card layouts.

## MVP Rules

- Use mock data first.
- Keep each route page-based and easy to expand.
- Prefer readable names over abstract naming.
- Move stable shared patterns into `components/layout` or `components/ui`.

## Early Decisions

- Root route redirects to `/home`.
- Shared shell wraps all student pages.
- Desktop uses a left sidebar.
- Mobile uses a bottom navigation bar.
- Initial pages are placeholders with consistent content modules.

## Next Recommended Steps

- Add page-specific card modules for each route.
- Introduce actual shadcn/ui generated components as the component set grows.
- Replace mock data with typed API adapters one page at a time.
