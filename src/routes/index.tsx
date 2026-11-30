import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Self Marketer Ai" },
      { name: "description", content: "Self Marketer Ai — marketing that runs itself." },
      { property: "og:title", content: "Self Marketer Ai" },
      { property: "og:description", content: "Self Marketer Ai — marketing that runs itself." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
      <div className="relative text-center">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-primary">Marketing on autopilot</p>
        <h1 className="text-6xl font-black tracking-tight text-foreground sm:text-8xl">
          Self Marketer <span className="text-primary">Ai</span>
        </h1>
      </div>
    </main>
  );
}
