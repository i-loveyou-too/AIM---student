import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { StudentPageContent } from "@/types/student";

export function StudentPageTemplate({ content }: { content: StudentPageContent }) {
  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-border/80 bg-white/80 p-6 shadow-card">
        <p className="text-sm font-semibold text-primary">{content.eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-text">{content.title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{content.description}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {content.stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">{stat.helper}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Focus list</CardTitle>
            <CardDescription>Starter module for mock-data based MVP flows.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {content.focusItems.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-border bg-soft/60 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-text">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">{item.meta}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Developer note</CardTitle>
            <CardDescription>Shared shell first, page modules second, API integration later.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-muted">
            <p>This page is wired to mock data so layout and navigation can stabilize before backend work.</p>
            <p>Keep page-specific UI inside its own feature folder and promote only proven patterns into shared UI.</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
