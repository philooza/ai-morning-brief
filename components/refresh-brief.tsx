"use client";

import { useState } from "react";
import type { BriefResponse } from "@/lib/brief";

export function RefreshBrief({ initial }: { initial: BriefResponse }) {
  const [brief, setBrief] = useState(initial);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/brief", { cache: "no-store" });
      if (res.ok) setBrief(await res.json());
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-[2rem] border border-stone-200/80 bg-white/80 p-5 shadow-sm shadow-stone-300/20 backdrop-blur md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">Today&apos;s Brief</p>
          <h2 className="mt-1 text-2xl font-semibold text-stone-950">{brief.stats.total} signals from {brief.stats.sources} sources</h2>
          <p className="mt-1 text-sm text-stone-500">Generated {new Date(brief.generatedAt).toLocaleString()}</p>
        </div>
        <button
          onClick={refresh}
          disabled={loading}
          className="rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Refreshing…" : "Refresh live feed"}
        </button>
      </div>

      <div className="grid gap-3">
        {brief.items.map((item, index) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group rounded-[1.5rem] border border-stone-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-900/5"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
              <span className="rounded-full bg-stone-100 px-2.5 py-1 text-stone-700">#{index + 1}</span>
              <span>{item.source}</span>
              <span>•</span>
              <span>{item.signal} signal</span>
              {typeof item.score === "number" ? <span className="normal-case tracking-normal">score {item.score.toLocaleString()}</span> : null}
            </div>
            <h3 className="mt-3 text-xl font-semibold leading-tight text-stone-950 group-hover:text-amber-800">{item.title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">{item.summary}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
