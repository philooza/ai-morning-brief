export type BriefSource = "AI News" | "GitHub" | "Hacker News" | "Research" | "Product";

export type BriefItem = {
  id: string;
  title: string;
  source: BriefSource;
  url: string;
  summary: string;
  signal: "High" | "Medium" | "Watch";
  publishedAt: string;
  score?: number;
};

export type BriefResponse = {
  generatedAt: string;
  items: BriefItem[];
  stats: {
    sources: number;
    highSignal: number;
    total: number;
  };
};

const fallbackItems: BriefItem[] = [
  {
    id: "fallback-1",
    title: "Open model releases continue to compress the AI app stack",
    source: "AI News",
    url: "https://news.ycombinator.com/",
    summary: "Track whether new small-model releases are shifting inference costs, latency budgets, and product architecture choices.",
    signal: "High",
    publishedAt: new Date().toISOString(),
    score: 87,
  },
  {
    id: "fallback-2",
    title: "Agent UX is moving from chat boxes to durable workflows",
    source: "Product",
    url: "https://github.com/trending?since=daily&spoken_language_code=en",
    summary: "The useful pattern is less 'ask a bot' and more saved runs, approvals, inboxes, scheduled digests, and verifiable outputs.",
    signal: "High",
    publishedAt: new Date().toISOString(),
    score: 81,
  },
  {
    id: "fallback-3",
    title: "Research to watch: evaluation, tool use, and memory systems",
    source: "Research",
    url: "https://arxiv.org/list/cs.AI/recent",
    summary: "Papers with executable evals and reproducible harnesses are the most likely to turn into builder leverage this week.",
    signal: "Watch",
    publishedAt: new Date().toISOString(),
    score: 64,
  },
];

type HnHit = {
  objectID: string;
  title?: string;
  story_title?: string;
  url?: string;
  story_url?: string;
  points?: number;
  created_at?: string;
};

type GithubRepo = {
  id: number;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  updated_at: string;
  language: string | null;
};

function summarize(text: string, max = 168) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

function dedupe(items: BriefItem[]) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.url || item.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function fromHackerNews(): Promise<BriefItem[]> {
  const since = Math.floor(Date.now() / 1000) - 60 * 60 * 36;
  const url = `https://hn.algolia.com/api/v1/search_by_date?query=AI%20OR%20LLM%20OR%20OpenAI%20OR%20Anthropic&tags=story&numericFilters=created_at_i>${since},points>20`;
  const res = await fetch(url, { next: { revalidate: 900 } });
  if (!res.ok) return [];
  const data = (await res.json()) as { hits?: HnHit[] };
  return (data.hits ?? []).slice(0, 5).map((hit) => {
    const title = hit.title || hit.story_title || "Untitled Hacker News story";
    const score = hit.points ?? 0;
    return {
      id: `hn-${hit.objectID}`,
      title,
      source: "Hacker News",
      url: hit.url || hit.story_url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
      summary: `HN discussion with ${score} points. Useful if the comments surface founder, infra, or developer adoption signals.`,
      signal: score > 150 ? "High" : score > 60 ? "Medium" : "Watch",
      publishedAt: hit.created_at || new Date().toISOString(),
      score,
    } satisfies BriefItem;
  });
}

async function fromGithub(): Promise<BriefItem[]> {
  const res = await fetch(
    "https://api.github.com/search/repositories?q=topic:artificial-intelligence+stars:>1000&sort=updated&order=desc&per_page=5",
    { next: { revalidate: 1800 }, headers: { Accept: "application/vnd.github+json" } },
  );
  if (!res.ok) return [];
  const data = (await res.json()) as { items?: GithubRepo[] };
  return (data.items ?? []).slice(0, 5).map((repo) => ({
    id: `gh-${repo.id}`,
    title: repo.full_name,
    source: "GitHub",
    url: repo.html_url,
    summary: summarize(`${repo.description ?? "Recently active AI repository."}${repo.language ? ` Primary language: ${repo.language}.` : ""}`),
    signal: repo.stargazers_count > 20000 ? "High" : repo.stargazers_count > 5000 ? "Medium" : "Watch",
    publishedAt: repo.updated_at,
    score: repo.stargazers_count,
  }));
}

export async function getBrief(): Promise<BriefResponse> {
  let liveItems: BriefItem[] = [];
  try {
    const results = await Promise.allSettled([fromHackerNews(), fromGithub()]);
    liveItems = results.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
  } catch {
    liveItems = [];
  }

  const items = dedupe([...liveItems, ...fallbackItems])
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .slice(0, 10);

  return {
    generatedAt: new Date().toISOString(),
    items,
    stats: {
      sources: new Set(items.map((item) => item.source)).size,
      highSignal: items.filter((item) => item.signal === "High").length,
      total: items.length,
    },
  };
}
