import { RefreshBrief } from "@/components/refresh-brief";
import { getBrief } from "@/lib/brief";

export const dynamic = "force-dynamic";

const workflows = [
  "AI news from high-signal community sources",
  "GitHub projects with recent momentum",
  "Manual watchlist slots for papers, products, and companies",
  "OAuth-ready user preferences in Supabase",
];

export default async function Home() {
  const brief = await getBrief();

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#fde68a_0,transparent_28rem),linear-gradient(135deg,#f8f4ec,#efe7d8_45%,#f8f4ec)] px-5 py-6 text-stone-950 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <nav className="flex items-center justify-between rounded-full border border-white/70 bg-white/50 px-5 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-full bg-stone-950 text-sm font-bold text-white">AI</div>
            <span className="font-semibold">Morning Brief</span>
          </div>
          <a href="/login" className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium transition hover:border-stone-900">Sign in</a>
        </nav>

        <section className="grid gap-8 py-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Wake up informed</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">Your AI signal before the first coffee.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
              A crisp morning dashboard that pulls developer momentum, AI news, and research watch items into one ranked brief.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#brief" className="rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800">Read today&apos;s brief</a>
              <a href="/api/brief" className="rounded-full border border-stone-300 bg-white/70 px-6 py-3 text-sm font-semibold hover:border-amber-500">JSON endpoint</a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-stone-200 bg-stone-950 p-6 text-white shadow-2xl shadow-stone-900/20">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-200">MVP includes</p>
            <div className="mt-5 grid gap-3">
              {workflows.map((workflow) => (
                <div key={workflow} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-stone-100">{workflow}</div>
              ))}
            </div>
          </div>
        </section>

        <div id="brief">
          <RefreshBrief initial={brief} />
        </div>
      </div>
    </main>
  );
}
