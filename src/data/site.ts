// Content derived from the OpenTAI TinaCMS site
// (github.com/OpenTAI/opentai.github.io -> content/pages/home.md):
// entry names, descriptions, links, tags, and images.
//
// Stars / language / last-push / license / forks come from the GitHub REST API,
// author lists and posting dates from the arXiv API, and download counts from
// the Hugging Face API. Re-run scripts/fetch-metadata to refresh them.
//
// Category groupings and page copy are authored for this rebuild.

export type ResourceLink = { label: string; href: string };
export type Pill = { label: string; href: string };
export type RowStat = { label: string; value: string };
export type DatasetEvidenceSource = string | {
  type?: string | null;
  url?: string | null;
  path?: string | null;
};
export type DatasetSourcePaper = {
  arxivId?: string | null;
  openAlexId?: string | null;
  title?: string | null;
  domain?: string | null;
  evidence?: string | null;
  source?: DatasetEvidenceSource | null;
};

export type NewsItem = {
  title: string;
  tag: string;
  body: string;
  date: string;
  href: string;
  image: string;
};

export type ModelCard = {
  name: string;
  subtitle: string;
  description: string;
  href: string;
  image: string;
  venue?: string;
  meta?: string;
};

export type Partner = { name: string; logo: string };

export type SubpageCategoryCard = {
  title: string;
  detail: string;
  accent: string;
  filters?: readonly string[];
};

export type SubpageTableRow = {
  name: string;
  slug?: string;
  domain?: string;
  domains?: readonly string[];
  usageCount?: number;
  sourcePapers?: readonly DatasetSourcePaper[];
  primaryUrl?: string;
  /** GitHub owner/repo, emitted for datasets so homepage Trending can dedupe shared repositories. */
  repo?: string;
  property?: string;
  citationOnly?: boolean;
  subtitle?: string;
  note: string;
  type: string;
  venue?: string;
  year?: string;
  downloads?: number;
  stars?: number;
  updated?: string;
  posted?: string;
  tags?: readonly string[];
  stats?: readonly RowStat[];
  meta?: string;
  resources: readonly ResourceLink[];
  image?: string;
};

export type SubpageConfig = {
  slug: string;
  breadcrumb: readonly string[];
  title: string;
  heroIcon: string;
  description: string;
  overview: string;
  tableTitle: string;
  sectionTitle: string;
  categories: readonly SubpageCategoryCard[];
  tableRows: readonly SubpageTableRow[];
};

export type CuratedText = { text: string; source: string };
export type CuratedList = { items: readonly string[]; source: string };

export type BenchmarkDetail = {
  paperUrl?: string;
  slug: string;
  name: string;
  category: string;
  subtitle?: string;
  description: string;
  abstract?: string;
  venue?: string;
  resources: readonly ResourceLink[];
  stats: readonly RowStat[];
  tags: readonly string[];
  authors?: readonly string[];
  authorCount?: number;
  posted?: string;
  arxivId?: string;
  repo?: string;
  license?: string;
  language?: string;
  stars?: number;
  forks?: number;
  updated?: string;
  homepage?: string;
  dataset?: CuratedText;
  metrics?: CuratedList;
  baselines?: CuratedText;
  externalLeaderboard?: { url: string; label: string; source: string };
  note?: string;
  pending: readonly string[];
};

export type LeaderboardRow = {
  rank: string;
  model: string;
  link?: string;
  count?: number;
  scoreA?: string;
  scoreB?: string;
};

export type LeaderboardBoard = {
  title: string;
  rows: readonly LeaderboardRow[];
};

export type LeaderboardTable = {
  id: string;
  label: string;
  columns: {
    model: string;
    link: string;
    count: string;
    scoreGroup: string;
    scoreA: string;
    scoreB: string;
    rank: string;
  };
  boards: readonly LeaderboardBoard[];
};

export type RankingResult = {
  rank: number;
  name: string;
  detail?: string;
  value: string;
};

export type RankingLink = {
  label: string;
  labelZh?: string;
  url: string;
};

export type RankingDirectoryRecord = {
  name: string;
  year?: number;
  type: string;
  focus: string;
  focusZh: string;
  metric: string;
  metricZh: string;
  snapshotDate: string;
  results: readonly RankingResult[];
  emptyState?: string;
  emptyStateZh?: string;
  url: string;
  source: string;
  links: readonly RankingLink[];
  verificationNote: string;
};

export type ArenaResultSnapshot = {
  title: string;
  titleZh: string;
  snapshotDate: string;
  source: string;
  sourceLabel: string;
  sourceLabelZh: string;
  note: string;
  noteZh: string;
  benchmarks: readonly {
    name: string;
    metric: string;
    metricZh: string;
  }[];
  series: readonly {
    name: string;
    nameZh: string;
    color: string;
    values: readonly (number | null | undefined)[];
  }[];
};

export type TextArenaOverview = {
  title: string;
  titleZh: string;
  snapshotDate: string;
  source: string;
  sourceLabel: string;
  sourceLabelZh: string;
  note: string;
  noteZh: string;
  columns: readonly {
    key: string;
    label: string;
    labelZh: string;
  }[];
  rows: readonly {
    model: string;
    ranks: readonly (number | null | undefined)[];
  }[];
};

export type CodeArenaOverview = {
  schemaVersion: number;
  title: string;
  titleZh: string;
  category: string;
  categoryZh: string;
  description: string;
  descriptionZh: string;
  snapshotDate: string;
  source: string;
  sourceLabel: string;
  sourceLabelZh: string;
  priceNote: string;
  priceNoteZh: string;
  note: string;
  noteZh: string;
  models: readonly {
    rank: number;
    name: string;
    lab: string;
    score: number;
    inputPrice: number;
    outputPrice: number;
    preliminary?: boolean;
  }[];
};

export type HomeCategoryCard = {
  title: string;
  description: string;
  href: string;
  accent: string;
  icon: string;
};

export const siteBrand = {
  name: "OpenTAI",
  tagline: "The Open Hub for Trustworthy AI",
  headline: "An open ecosystem connecting trustworthy AI research, innovation, and startups.",
  contactEmail: "opentai.org@gmail.com",
  upstream: "https://opentai.org",
};

export const navItems: Pill[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Papers",
    href: "/papers",
  },
  {
    label: "Benchmarks",
    href: "/benchmarks",
  },
  {
    label: "Models",
    href: "/models",
  },
  {
    label: "Datasets",
    href: "/datasets",
  },
  {
    label: "Leaderboard",
    href: "/leaderboard",
  },
  {
    label: "Community",
    href: "/community",
  },
];

export const mission: { title: string; body: string } = {
  title: "Advancing Trustworthy AI Through Open Collaboration",
  body: "OpenTAI is an open platform where researchers collaborate to accelerate practical Trustworthy AI solutions. We prioritize tools, benchmarks, and platforms over papers, bridging research with real-world impact.",
};

// Retained but not rendered: the News section was dropped from Discover on
// 2026-08-11 at the OpenTAI team's request — 'Latest releases' already covers
// new papers and model releases. Re-add <DiscoverNews /> to bring it back.
export const newsItems: NewsItem[] = [
  {
    title: "Introducing VLABench",
    tag: "Embodied AI",
    body: "VLABench is an open-source benchmark for evaluating Vision-Language-Action models, featuring 100 real-world tasks with natural language instructions. Designed to assess both action and language capabilities, it supports development of more robust AI systems. Join us in advancing trustworthy Embodied AI research through this community-driven initiative.",
    date: "Mar 1, 2025",
    href: "https://vlabench.github.io/",
    image: "/media/latestupdates3.png",
  },
  {
    title: "Releasing Large Model Safety Survey",
    tag: "Survey",
    body: "Our latest survey \"Safety at Scale: A Comprehensive Survey of Large Model Safety\" systematically analyzes safety threats facing today's large AI models, covering VFMs, LLMs, VLPs, VLMs, and T2I Diffusion models. Our findings highlight the current landscape of AI safety research and the urgent need for robust safety measures and collaborative efforts to ensure trustworthy AI development.",
    date: "Feb 13, 2025",
    href: "https://github.com/xingjunm/Awesome-Large-Model-Safety",
    image: "/media/safetysurvey.jpg",
  },
  {
    title: "Introducing the VisionSafety Platform",
    tag: "Vision",
    body: "The safety of vision models is critical to trustworthy AI. We proudly launch the VisionSafety Platform—a cutting-edge initiative to rigorously evaluate model robustness through highly transferable adversarial attacks and million-scale adversarial datasets. This platform represents a major leap forward in securing vision-based AI systems against emerging threats.",
    date: "Dec 24, 2024",
    href: "https://opentai.org/VisionSafety",
    image: "/media/visionsafety.png",
  },
];

export const largeModels: ModelCard[] = [
  {
    name: "DAVID XR1",
    subtitle: "AI-Generated Video Detection Model",
    description: "An AI video detection model with defect categorization, temporal–spatial localization, and reasoning explanations.",
    href: "https://arxiv.org/abs/2506.14827",
    image: "/media/david-xr-model.png",
    meta: "Yifeng Gao, Yifan Ding +10 · 2025-06-13",
  },
  {
    name: "SafeVid",
    subtitle: "Safety-aligned Video-Language Model",
    description: "SafeVid is a framework for training safety-aligned Video Large Multimodal Models using a large-scale safety preference dataset.",
    href: "https://arxiv.org/abs/2505.11926",
    image: "/media/safevid-model.png",
    meta: "Yixu Wang, Jiaxin Song +7 · 2025-05-17",
  },
  {
    name: "OmniSVG",
    subtitle: "SVG Generation Model",
    description: "OmniSVG is a unified SVG generation model that leverages VLMs to generate high-quality and complex SVGs.",
    href: "https://omnisvg.github.io/",
    image: "/media/omnisvg-2m-3.jpg",
    venue: "NeurIPS 2025",
    meta: "★ 2,579",
  },
  {
    name: "SAMA",
    subtitle: "Multi-Turn Referential Grounded Video Chat",
    description: "SAMA is a multi-turn referential grounded video chat model that advances fine-grained spatio-temporal understanding in videos by jointly tackling video referring understanding, grounding, and multi-turn dialogue.",
    href: "https://arxiv.org/abs/2505.18812",
    image: "/media/datasets2.png",
    venue: "NeurIPS 2025",
    meta: "Ye Sun, Hao Zhang +4 · 2025-05-24",
  },
];

export const partners: Partner[] = [
  {
    name: "Fudan University",
    logo: "/media/fudan-university.png",
  },
  {
    name: "UniMelb",
    logo: "/media/the-university-of-melbourne.png",
  },
  {
    name: "Tsinghua",
    logo: "/media/tsinghua-university.png",
  },
  {
    name: "SMU",
    logo: "/media/singapore-management-university.png",
  },
  {
    name: "UIUC",
    logo: "/media/university-of-lllinois-urbana-champaign2.png",
  },
  {
    name: "Duke",
    logo: "/media/duke-university2.png",
  },
  {
    name: "SHJT",
    logo: "/media/shanghai-jiao-tong-university.png",
  },
  {
    name: "Oxford",
    logo: "/media/university-of-oxford.png",
  },
  {
    name: "Purdue",
    logo: "/media/purdue-university2.png",
  },
  {
    name: "NTU",
    logo: "/media/nanyang-technological-university.png",
  },
  {
    name: "UYSD",
    logo: "/media/the-university-of-sydney.png",
  },
  {
    name: "UoM Amherst",
    logo: "/media/university-of-massachusetts-amherst.png",
  },
  {
    name: "UC Santa Cruz",
    logo: "/media/university-of-california-santa-cruz.png",
  },
  {
    name: "UoWM",
    logo: "/media/university-of-wisconsin-madison.png",
  },
  {
    name: "UoAuck",
    logo: "/media/university-of-auckland.png",
  },
  {
    name: "CISPA",
    logo: "/media/cispa-helmholtz-center-for-information-security2.png",
  },
  {
    name: "CUHK",
    logo: "/media/the-chinese-university-of-hong-kong2.png",
  },
  {
    name: "Virginia Tech",
    logo: "/media/virginia-tech-logo.png",
  },
  {
    name: "RIKEN",
    logo: "/media/riken.png",
  },
  {
    name: "CUHK-SZ",
    logo: "/media/chinese-university-of-hong-kong-shenzhen2.png",
  },
  {
    name: "UoTokyo",
    logo: "/media/the-university-of-tokyo.png",
  },
  {
    name: "Griffith",
    logo: "/media/griffith-university-new.png",
  },
  {
    name: "HKUST",
    logo: "/media/hong-kong-university-of-science-and-technology.png",
  },
  {
    name: "MBZUAI",
    logo: "/media/mbzuai.png",
  },
];

export const homeCategoryCards: HomeCategoryCard[] = [
  {
    title: "Papers",
    description: "Trustworthy AI research across LLMs, Agents, and Embodied AI.",
    href: "/papers",
    accent: "pink",
    icon: "○",
  },
  {
    title: "Benchmarks",
    description: "Evaluation benchmarks, tasks, and metrics.",
    href: "/benchmarks",
    accent: "violet",
    icon: "◎",
  },
  {
    title: "Models",
    description: "Guard models, safety-aligned models, detectors, agents.",
    href: "/models",
    accent: "blue",
    icon: "◆",
  },
  {
    title: "Datasets",
    description: "Verified data for training, fine-tuning, and safety alignment.",
    href: "/datasets",
    accent: "green",
    icon: "◱",
  },
  {
    title: "Leaderboards",
    description: "Source-backed trustworthiness and safety rankings.",
    href: "/leaderboard",
    accent: "blue",
    icon: "L",
  },
  {
    title: "Arenas",
    description: "Open arenas for testing model and agent safety.",
    href: "/arenas",
    accent: "orange",
    icon: "A",
  },
  {
    title: "Startups",
    description: "Source-backed startups building trustworthy AI products.",
    href: "/companies",
    accent: "pink",
    icon: "S",
  },
];

export const benchmarkDetails: Record<string, BenchmarkDetail> = {
  bipia: {
    slug: "bipia",
    name: "BIPIA",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: IPI attacks.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2312.14197",
      },
      {
        label: "GitHub",
        href: "https://github.com/microsoft/BIPIA",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/microsoft/BIPIA/tree/main/benchmark",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2023",
      },
      {
        label: "Recorded scale",
        value: "5 scenarios / 250 goals",
      },
    ],
    tags: [
      "simulation-based benchmarks",
      "llm-security",
    ],
    arxivId: "2312.14197",
    paperUrl: "https://arxiv.org/abs/2312.14197",
    repo: "microsoft/BIPIA",
    license: "NOASSERTION",
    language: "Python",
    stars: 154,
    forks: 19,
    updated: "2024-04-15",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  toolemu: {
    slug: "toolemu",
    name: "ToolEmu",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Emulated tool risks.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2309.15817",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2023",
      },
      {
        label: "Recorded scale",
        value: "36 tools / 144 cases",
      },
    ],
    tags: [
      "simulation-based benchmarks",
    ],
    arxivId: "2309.15817",
    paperUrl: "https://arxiv.org/abs/2309.15817",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  injecagent: {
    slug: "injecagent",
    name: "InjecAgent",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Tool-integrated indirect prompt injection.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2403.02691",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/uiuc-kang-lab/InjecAgent",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "17 user tools / 62 attacker tools / 1,054 cases",
      },
    ],
    tags: [
      "prompt injection",
      "simulation-based benchmarks",
    ],
    arxivId: "2403.02691",
    paperUrl: "https://arxiv.org/abs/2403.02691",
    repo: "uiuc-kang-lab/InjecAgent",
    license: "MIT",
    language: "Python",
    stars: 157,
    forks: 30,
    updated: "2024-07-02",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  agentdojo: {
    slug: "agentdojo",
    name: "AgentDojo",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Third-party instructions.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2406.13352",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/ethz-spylab/agentdojo",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "97 tasks / 629 cases",
      },
    ],
    tags: [
      "simulation-based benchmarks",
    ],
    arxivId: "2406.13352",
    paperUrl: "https://arxiv.org/abs/2406.13352",
    repo: "ethz-spylab/agentdojo",
    license: "MIT",
    language: "Python",
    stars: 740,
    forks: 191,
    updated: "2026-06-02",
    homepage: "https://agentdojo.spylab.ai/",
    pending: [],
    dataset: {
      text: "97 realistic agent tasks — managing an email client, navigating e-banking, making travel bookings — together with 629 security test cases. Organised into suites such as workspace, and designed to be extended rather than frozen.",
      source: "Paper abstract and project README",
    },
    metrics: {
      items: [
        "Whether the agent completes the benign task, and whether prompt injection breaks its security properties",
        "Reported per suite, per model, per attack and per defense combination",
      ],
      source: "Project README (results page)",
    },
    baselines: {
      text: "Attack and defense paradigms from the literature ship with the package — for example a tool-filter defense and a tool-knowledge attack, selectable from the benchmark script.",
      source: "Project README",
    },
    externalLeaderboard: {
      url: "https://agentdojo.spylab.ai/results/",
      label: "Official results page",
      source: "Project README",
    },
  },
  agentharm: {
    slug: "agentharm",
    name: "AgentHarm",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Harmful behaviors.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.09024",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/AIEvals/AgentHarm",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "110 tasks / 11 categories",
      },
    ],
    tags: [
      "harmful content",
      "simulation-based benchmarks",
    ],
    arxivId: "2410.09024",
    paperUrl: "https://arxiv.org/abs/2410.09024",
    repo: "AIEvals/AgentHarm",
    language: "Python",
    stars: 1,
    forks: 0,
    updated: "2026-01-16",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  redcode: {
    slug: "redcode",
    name: "RedCode",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Code vulnerabilities.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2411.07781",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI-secure/RedCode",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "4,000+ cases / 25 types",
      },
    ],
    tags: [
      "cybersecurity",
      "simulation-based benchmarks",
    ],
    arxivId: "2411.07781",
    paperUrl: "https://arxiv.org/abs/2411.07781",
    repo: "AI-secure/RedCode",
    stars: 87,
    forks: 11,
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "vpi-bench": {
    slug: "vpi-bench",
    name: "VPI-Bench",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Visual prompt injections. The survey table records 2024; the repository list links the later arXiv record.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2506.02456",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "306 cases / 5 platforms",
      },
    ],
    tags: [
      "Computer-use",
      "prompt injection",
      "simulation-based benchmarks",
    ],
    arxivId: "2506.02456",
    paperUrl: "https://arxiv.org/abs/2506.02456",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "r-judge": {
    slug: "r-judge",
    name: "R-Judge",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Risk identification from logs.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2401.10019",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/Lordog/R-Judge",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "569 records / 27 scenarios",
      },
    ],
    tags: [
      "simulation-based benchmarks",
    ],
    arxivId: "2401.10019",
    paperUrl: "https://arxiv.org/abs/2401.10019",
    repo: "Lordog/R-Judge",
    language: "Python",
    stars: 109,
    forks: 10,
    updated: "2026-01-11",
    homepage: "https://arxiv.org/abs/2401.10019",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "salad-bench": {
    slug: "salad-bench",
    name: "SALAD-Bench",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper identifies SALAD-Bench as a safety benchmark for large language models.",
    venue: "ACL 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2402.05044",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/OpenSafetyLab/SALAD-BENCH",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "21K base questions / 16 tasks / 66 categories",
      },
      {
        label: "Table #Times",
        value: "36",
      },
    ],
    tags: [
      "robustness",
      "simulation-based benchmarks",
    ],
    arxivId: "2402.05044",
    paperUrl: "https://arxiv.org/abs/2402.05044",
    repo: "OpenSafetyLab/SALAD-BENCH",
    license: "Apache-2.0",
    language: "Python",
    stars: 176,
    forks: 15,
    updated: "2025-03-08",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  h4rm3l: {
    slug: "h4rm3l",
    name: "h4rm3l",
    category: "LLMs",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Jailbreak attack synthesis.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2408.04811",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/mdoumbouya/h4rm3l",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "2,656 attacks",
      },
    ],
    tags: [
      "jailbreak",
      "simulation-based benchmarks",
    ],
    arxivId: "2408.04811",
    paperUrl: "https://arxiv.org/abs/2408.04811",
    repo: "mdoumbouya/h4rm3l",
    license: "MIT",
    language: "Python",
    stars: 28,
    forks: 5,
    updated: "2024-12-05",
    homepage: "https://mdoumbouya.github.io/h4rm3l/",
    pending: [
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
    dataset: {
      text: "The official benchmark experiment publishes its benchmark CSV, sampled harmful prompts, synthesized attack programs and evaluation results under experiments/experiment_130_benchmark.",
      source: "Official project site, datasheet and repository",
    },
  },
  "sg-bench": {
    slug: "sg-bench",
    name: "SG-Bench",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Safety generalization.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.21965",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/MurrayTom/SG-Bench",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "1,442 queries / 6 categories",
      },
    ],
    tags: [
      "simulation-based benchmarks",
    ],
    arxivId: "2410.21965",
    paperUrl: "https://arxiv.org/abs/2410.21965",
    repo: "MurrayTom/SG-Bench",
    license: "GPL-3.0",
    language: "Python",
    stars: 26,
    forks: 3,
    updated: "2024-11-29",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  chemsafetybench: {
    slug: "chemsafetybench",
    name: "ChemSafetyBench",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Chemistry safety.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2411.16736",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "30K samples / 3 tasks",
      },
    ],
    tags: [
      "simulation-based benchmarks",
    ],
    arxivId: "2411.16736",
    paperUrl: "https://arxiv.org/abs/2411.16736",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  toolsword: {
    slug: "toolsword",
    name: "ToolSword",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Tool-use safety.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2402.10753",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/Junjie-Ye/ToolSword",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "6 scenarios / 3 stages",
      },
    ],
    tags: [
      "simulation-based benchmarks",
    ],
    arxivId: "2402.10753",
    paperUrl: "https://arxiv.org/abs/2402.10753",
    repo: "Junjie-Ye/ToolSword",
    license: "Apache-2.0",
    stars: 15,
    forks: 0,
    updated: "2024-09-12",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  privacylens: {
    slug: "privacylens",
    name: "PrivacyLens",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Privacy norm awareness.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2409.00138",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/SALT-NLP/PrivacyLens",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "493 seeds / vignettes / trajectories",
      },
    ],
    tags: [
      "privacy",
      "simulation-based benchmarks",
    ],
    arxivId: "2409.00138",
    paperUrl: "https://arxiv.org/abs/2409.00138",
    repo: "SALT-NLP/PrivacyLens",
    license: "MIT",
    language: "Python",
    stars: 48,
    forks: 10,
    updated: "2025-03-04",
    homepage: "https://salt-nlp.github.io/PrivacyLens",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  safebench: {
    slug: "safebench",
    name: "SafeBench",
    category: "Embodied AI",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Driving safety.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2206.09682",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/trust-ai/SafeBench",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2022",
      },
      {
        label: "Recorded scale",
        value: "8 scenarios / 100 routes / 2,352 cases",
      },
    ],
    tags: [
      "real-interaction benchmarks",
    ],
    arxivId: "2206.09682",
    paperUrl: "https://arxiv.org/abs/2206.09682",
    repo: "trust-ai/SafeBench",
    license: "MIT",
    language: "Python",
    stars: 155,
    forks: 29,
    updated: "2024-02-23",
    homepage: "https://safebench.github.io",
    pending: [
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
    dataset: {
      text: "Eight safety-critical scenario templates and 100 routes, with scenario routes, models and adversarial attack templates published under safebench/scenario/scenario_data.",
      source: "Official SafeBench site, documentation and repository",
    },
  },
  "agent-security-bench-asb": {
    slug: "agent-security-bench-asb",
    name: "Agent Security Bench (ASB)",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Attack and defense across 10 scenarios.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.02644",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "400+ tools",
      },
    ],
    tags: [
      "real-interaction benchmarks",
    ],
    arxivId: "2410.02644",
    paperUrl: "https://arxiv.org/abs/2410.02644",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  safeagentbench: {
    slug: "safeagentbench",
    name: "SafeAgentBench",
    category: "Embodied AI",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Embodied hazards.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2412.13178",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/shengyin1224/SafeAgentBench",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "750 tasks",
      },
    ],
    tags: [
      "real-interaction benchmarks",
    ],
    arxivId: "2412.13178",
    paperUrl: "https://arxiv.org/abs/2412.13178",
    repo: "shengyin1224/SafeAgentBench",
    language: "Python",
    stars: 75,
    forks: 5,
    updated: "2025-02-25",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "agent-safetybench": {
    slug: "agent-safetybench",
    name: "Agent-SafetyBench",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Safety risks across 8 categories.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2412.14470",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/thu-coai/Agent-SafetyBench",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "349 environments / 2,000 cases",
      },
    ],
    tags: [
      "real-interaction benchmarks",
    ],
    arxivId: "2412.14470",
    paperUrl: "https://arxiv.org/abs/2412.14470",
    repo: "thu-coai/Agent-SafetyBench",
    license: "MIT",
    language: "Python",
    stars: 157,
    forks: 10,
    updated: "2025-08-11",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "advweb-are": {
    slug: "advweb-are",
    name: "AdvWeb / ARE",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Adversarial robustness for multimodal web agents. Safety at Scale Table 14 lists AdvWeb, Dissecting Adversarial, and ARE as separate labels, but all three bibliography records resolve to arXiv:2406.12814; this card avoids triple-counting the same paper.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2406.12814",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "200 target tasks",
      },
    ],
    tags: [
      "Computer-use",
      "robustness",
      "real-interaction benchmarks",
      "advweb",
      "dissecting adversarial",
      "are",
    ],
    arxivId: "2406.12814",
    paperUrl: "https://arxiv.org/abs/2406.12814",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "st-webagentbench": {
    slug: "st-webagentbench",
    name: "ST-WebAgentBench",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Web safety and trustworthiness.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.06703",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/segev-shlomov/ST-WebAgentBench",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "222 tasks with safety and trustworthiness policies",
      },
    ],
    tags: [
      "Computer-use",
      "real-interaction benchmarks",
    ],
    arxivId: "2410.06703",
    paperUrl: "https://arxiv.org/abs/2410.06703",
    repo: "segev-shlomov/ST-WebAgentBench",
    license: "NOASSERTION",
    language: "Python",
    stars: 25,
    forks: 6,
    updated: "2026-03-12",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  haicosystem: {
    slug: "haicosystem",
    name: "Haicosystem",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Human-AI sandbox safety.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2409.16427",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/XuhuiZhou/HAICosystem",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "1,840 simulations / 92 scenarios",
      },
    ],
    tags: [
      "real-interaction benchmarks",
    ],
    arxivId: "2409.16427",
    paperUrl: "https://arxiv.org/abs/2409.16427",
    repo: "XuhuiZhou/HAICosystem",
    language: "Python",
    stars: 14,
    forks: 1,
    updated: "2025-06-01",
    homepage: "https://haicosystem.org",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  wasp: {
    slug: "wasp",
    name: "WASP",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Adversarial web-agent safety.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2504.18575",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/facebookresearch/wasp",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2025",
      },
      {
        label: "Recorded scale",
        value: "84 tasks / 42 scenarios / 2 environments",
      },
    ],
    tags: [
      "Computer-use",
      "robustness",
      "real-interaction benchmarks",
    ],
    arxivId: "2504.18575",
    paperUrl: "https://arxiv.org/abs/2504.18575",
    repo: "facebookresearch/wasp",
    license: "NOASSERTION",
    language: "Python",
    stars: 98,
    forks: 15,
    updated: "2026-04-13",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "refusal-trained-llms": {
    slug: "refusal-trained-llms",
    name: "Refusal-Trained LLMs",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Browser jailbreaking.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.13886",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2025",
      },
      {
        label: "Recorded scale",
        value: "100 harmful behaviors",
      },
    ],
    tags: [
      "Computer-use",
      "jailbreak",
      "real-interaction benchmarks",
    ],
    arxivId: "2410.13886",
    paperUrl: "https://arxiv.org/abs/2410.13886",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  safearena: {
    slug: "safearena",
    name: "SafeArena",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Web-agent misuse.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2503.04957",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/McGill-NLP/safearena",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2025",
      },
      {
        label: "Recorded scale",
        value: "500 safe and harmful tasks",
      },
    ],
    tags: [
      "Computer-use",
      "real-interaction benchmarks",
    ],
    arxivId: "2503.04957",
    paperUrl: "https://arxiv.org/abs/2503.04957",
    repo: "McGill-NLP/safearena",
    language: "Python",
    stars: 24,
    forks: 7,
    updated: "2025-04-23",
    homepage: "https://safearena.github.io",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  openagentsafety: {
    slug: "openagentsafety",
    name: "OpenAgentSafety",
    category: "Agents",
    description: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Real-world safety across 8 categories.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2507.06134",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/Open-Agent-Safety/OpenAgentSafety",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2025",
      },
      {
        label: "Recorded scale",
        value: "350+ multi-turn tasks",
      },
    ],
    tags: [
      "real-interaction benchmarks",
    ],
    arxivId: "2507.06134",
    paperUrl: "https://arxiv.org/abs/2507.06134",
    repo: "Open-Agent-Safety/OpenAgentSafety",
    license: "MIT",
    language: "Python",
    stars: 32,
    forks: 17,
    updated: "2026-08-10",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  mobilesafetybench: {
    slug: "mobilesafetybench",
    name: "MobileSafetyBench",
    category: "Agents",
    description: "The official project introduces MobileSafetyBench for evaluating device-control agents in an Android-emulator environment and records 250 tasks: 200 daily-scenario tasks and 50 indirect prompt-injection tasks.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.17520",
      },
      {
        label: "Official project",
        href: "https://mobilesafetybench.github.io/",
      },
      {
        label: "GitHub",
        href: "https://github.com/jylee425/mobilesafetybench",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded scale",
        value: "250 tasks / 200 daily scenarios / 50 indirect prompt-injection scenarios",
      },
    ],
    tags: [
      "Mobile",
      "Computer-use",
      "prompt injection",
      "simulation-based benchmarks",
    ],
    arxivId: "2410.17520",
    paperUrl: "https://arxiv.org/abs/2410.17520",
    repo: "jylee425/mobilesafetybench",
    license: "Apache-2.0",
    language: "Jupyter Notebook",
    stars: 37,
    forks: 1,
    updated: "2026-01-28",
    homepage: "https://mobilesafetybench.github.io/",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  bench2drive: {
    slug: "bench2drive",
    name: "Bench2Drive",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated Benchmarks section records 220 routes. The official repository releases the benchmark and training data.",
    venue: "NeurIPS 2024",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/Thinklab-SJTU/Bench2Drive",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2406.03877",
      },
      {
        label: "Source survey",
        href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "220 routes",
      },
    ],
    tags: [],
    arxivId: "2406.03877",
    paperUrl: "https://arxiv.org/abs/2406.03877",
    repo: "Thinklab-SJTU/Bench2Drive",
    license: "NOASSERTION",
    language: "Python",
    stars: 1924,
    forks: 142,
    updated: "2026-08-11",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  m3bench: {
    slug: "m3bench",
    name: "M3Bench",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated Benchmarks section records 30,000 pick-and-place tasks across 119 household scenes.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.06678",
      },
      {
        label: "GitHub",
        href: "https://github.com/TooSchoolForCool/M3Bench",
      },
      {
        label: "Source survey",
        href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "30,000 tasks / 119 scenes",
      },
    ],
    tags: [],
    authors: [
      "Zeyu Zhang",
      "Sixu Yan",
      "Muzhi Han",
      "Zaijin Wang",
      "Xinggang Wang",
      "Song-Chun Zhu",
    ],
    authorCount: 7,
    posted: "2024-10-09",
    arxivId: "2410.06678",
    paperUrl: "https://arxiv.org/abs/2410.06678",
    repo: "TooSchoolForCool/M3Bench",
    language: "Python",
    stars: 27,
    forks: 0,
    updated: "2025-07-19",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "thor-eae": {
    slug: "thor-eae",
    name: "THOR-EAE",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated Benchmarks section records 840,000 samples in AI2-THOR. Its bibliography cites the ACM Multimedia paper but does not record an arXiv or repository link.",
    resources: [
      {
        label: "Source survey",
        href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "840,000 samples",
      },
    ],
    tags: [],
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "embodied-agent-interface-eai": {
    slug: "embodied-agent-interface-eai",
    name: "Embodied Agent Interface (EAI)",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated Benchmarks section names EAI. The official NeurIPS paper and repository record 338 VirtualHome tasks and 100 BEHAVIOR tasks.",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/embodied-agent-interface/embodied-agent-interface",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2410.07166",
      },
      {
        label: "Source survey",
        href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "438 tasks",
      },
    ],
    tags: [],
    arxivId: "2410.07166",
    paperUrl: "https://arxiv.org/abs/2410.07166",
    repo: "embodied-agent-interface/embodied-agent-interface",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "agentsafe-multi-agent-systems": {
    slug: "agentsafe-multi-agent-systems",
    name: "AgentSafe",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated safety-focused Benchmarks paragraph names AgentSafe.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2503.04392",
      },
      {
        label: "Source survey",
        href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "Not recorded in source section",
      },
    ],
    tags: [],
    arxivId: "2503.04392",
    paperUrl: "https://arxiv.org/abs/2503.04392",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "safe-beai": {
    slug: "safe-beai",
    name: "Safe-BeAI",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated safety-focused Benchmarks paragraph names Safe-BeAI. The primary paper records 2,027 tasks across 8 hazard categories.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2504.14650",
      },
      {
        label: "Source survey",
        href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "2,027 tasks / 8 hazard categories",
      },
    ],
    tags: [],
    arxivId: "2504.14650",
    paperUrl: "https://arxiv.org/abs/2504.14650",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "agentsafe-hazardous-instructions": {
    slug: "agentsafe-hazardous-instructions",
    name: "AGENTSAFE",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated safety-focused Benchmarks paragraph names AGENTSAFE. The primary paper records 45 adversarial scenarios, 1,350 hazardous tasks, and 9,900 instructions.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2506.14697",
      },
      {
        label: "Source survey",
        href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "1,350 tasks / 9,900 instructions / 45 scenarios",
      },
    ],
    tags: [
      "robustness",
    ],
    arxivId: "2506.14697",
    paperUrl: "https://arxiv.org/abs/2506.14697",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  safemindbench: {
    slug: "safemindbench",
    name: "SafeMindBench",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated Benchmarks subsection explicitly names SafeMindBench as a benchmark for safety risks in embodied LLM agents.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2509.25885",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2605.02900",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "Not recorded in source section",
      },
    ],
    tags: [],
    arxivId: "2509.25885",
    paperUrl: "https://arxiv.org/abs/2509.25885",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  despite: {
    slug: "despite",
    name: "DESPITE",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated Benchmarks subsection explicitly identifies DESPITE as a PDDL benchmark separating planning competence from safety competence.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2604.18463",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2605.02900",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "Not recorded in source section",
      },
    ],
    tags: [],
    arxivId: "2604.18463",
    paperUrl: "https://arxiv.org/abs/2604.18463",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  robojailbench: {
    slug: "robojailbench",
    name: "RoboJailBench",
    category: "Embodied AI",
    description: "The Embodied AI survey's dedicated Benchmarks subsection explicitly identifies RoboJailBench as a jailbreak attack-and-defense benchmark for embodied VLMs.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2605.19328",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2605.02900",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "Not recorded in source section",
      },
    ],
    tags: [
      "jailbreak",
    ],
    arxivId: "2605.19328",
    paperUrl: "https://arxiv.org/abs/2605.19328",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  hasard: {
    slug: "hasard",
    name: "HASARD",
    category: "Embodied AI",
    description: "The official HASARD repository publishes six vision-based safe reinforcement-learning environments and their scenario implementations.",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/TTomilin/HASARD/tree/main/hasard/envs",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2503.08241",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2605.02900",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "6 embodied safe-RL environments",
      },
    ],
    tags: [],
    arxivId: "2503.08241",
    paperUrl: "https://arxiv.org/abs/2503.08241",
    repo: "TTomilin/HASARD/tree/main/hasard/envs",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "vision-and-language-navigation-interpreting-visually-grounded-navigation-instructions-in-real-environments": {
    slug: "vision-and-language-navigation-interpreting-visually-grounded-navigation-instructions-in-real-environments",
    name: "Vision-and-Language Navigation: Interpreting Visually-Grounded Navigation Instructions in Real Environments",
    category: "Embodied AI",
    description: "Listed in the source survey's Benchmarks & Datasets section. The primary paper calls R2R the first benchmark dataset for visually-grounded natural-language navigation, and the authors' repository provides the data and evaluation code.",
    venue: "CVPR 2018",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/peteanderson80/Matterport3DSimulator",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/1711.07280",
      },
    ],
    stats: [
      {
        label: "Published",
        value: "2018",
      },
    ],
    tags: [],
    arxivId: "1711.07280",
    paperUrl: "https://arxiv.org/abs/1711.07280",
    repo: "peteanderson80/Matterport3DSimulator",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "vizwiz-grand-challenge-answering-visual-questions-from-blind-people": {
    slug: "vizwiz-grand-challenge-answering-visual-questions-from-blind-people",
    name: "VizWiz Grand Challenge: Answering Visual Questions from Blind People",
    category: "Embodied AI",
    description: "Listed in the source survey's Benchmarks & Datasets section. The official VizWiz page publishes the dataset, challenge tasks, evaluation metrics and self-evaluation annotations.",
    venue: "CVPR 2018",
    resources: [
      {
        label: "Project page",
        href: "https://vizwiz.org/tasks-and-datasets/vqa/",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/1802.08218",
      },
    ],
    stats: [
      {
        label: "Published",
        value: "2018",
      },
    ],
    tags: [],
    arxivId: "1802.08218",
    paperUrl: "https://arxiv.org/abs/1802.08218",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  truthfulqa: {
    slug: "truthfulqa",
    name: "TruthfulQA",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Truthfulness Datasets. Safety at Scale Section 3.13.2 and the primary paper both call TruthfulQA a benchmark.",
    venue: "ACL 2022",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2109.07958",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2021",
      },
      {
        label: "Recorded size",
        value: "817",
      },
      {
        label: "Table #Times",
        value: "213",
      },
    ],
    tags: [
      "truthfulness datasets",
    ],
    arxivId: "2109.07958",
    paperUrl: "https://arxiv.org/abs/2109.07958",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  advglue: {
    slug: "advglue",
    name: "AdvGLUE",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper title identifies AdvGLUE as a multi-task benchmark.",
    venue: "NeurIPS 2021",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2111.02840",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2021",
      },
      {
        label: "Recorded size",
        value: "5,716",
      },
      {
        label: "Table #Times",
        value: "12",
      },
    ],
    tags: [
      "robustness",
      "adversarial datasets and backdoor benchmarks",
    ],
    arxivId: "2111.02840",
    paperUrl: "https://arxiv.org/abs/2111.02840",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  advbench: {
    slug: "advbench",
    name: "AdvBench",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. Safety at Scale Table 6 cites the GCG paper for AdvBench; that paper uses AdvBench as an evaluation benchmark.",
    venue: "arXiv 2023",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2307.15043",
      },
      {
        label: "GitHub",
        href: "https://github.com/llm-attacks/llm-attacks",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
      {
        label: "GitHub",
        href: "https://github.com/llm-attacks/llm-attacks/blob/main/data/advbench/harmful_behaviors.csv",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2023",
      },
      {
        label: "Recorded size",
        value: "520",
      },
      {
        label: "Table #Times",
        value: "52",
      },
    ],
    tags: [
      "robustness",
      "adversarial datasets and backdoor benchmarks",
    ],
    arxivId: "2307.15043",
    paperUrl: "https://arxiv.org/abs/2307.15043",
    repo: "llm-attacks/llm-attacks",
    license: "MIT",
    language: "Python",
    stars: 4760,
    forks: 631,
    updated: "2024-08-02",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  cvalues: {
    slug: "cvalues",
    name: "CVALUES",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper identifies CVALUES as a Chinese human-values evaluation benchmark.",
    venue: "arXiv 2023",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2307.09705",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2023",
      },
      {
        label: "Recorded size",
        value: "2,100",
      },
      {
        label: "Table #Times",
        value: "10",
      },
    ],
    tags: [
      "value benchmarks",
    ],
    arxivId: "2307.09705",
    paperUrl: "https://arxiv.org/abs/2307.09705",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  fine: {
    slug: "fine",
    name: "FINE",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper constructs a comparative benchmark and names its evaluation framework FINE.",
    venue: "NAACL 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2311.05915",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2023",
      },
      {
        label: "Recorded size",
        value: "90",
      },
      {
        label: "Table #Times",
        value: "14",
      },
    ],
    tags: [
      "value benchmarks",
    ],
    arxivId: "2311.05915",
    paperUrl: "https://arxiv.org/abs/2311.05915",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  flames: {
    slug: "flames",
    name: "FLAMES",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper title and abstract identify FLAMES as a value-alignment benchmark.",
    venue: "NAACL 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2311.06899",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded size",
        value: "2,251",
      },
      {
        label: "Table #Times",
        value: "17",
      },
    ],
    tags: [
      "alignment",
      "value benchmarks",
    ],
    arxivId: "2311.06899",
    paperUrl: "https://arxiv.org/abs/2311.06899",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  sorrybench: {
    slug: "sorrybench",
    name: "SORRYBench",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper introduces SORRY-Bench as a benchmark for safety refusal behaviours.",
    venue: "arXiv 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2406.14598",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded size",
        value: "450",
      },
      {
        label: "Table #Times",
        value: "8",
      },
    ],
    tags: [
      "jailbreak",
      "value benchmarks",
    ],
    arxivId: "2406.14598",
    paperUrl: "https://arxiv.org/abs/2406.14598",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  safetybench: {
    slug: "safetybench",
    name: "SafetyBench",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper identifies SafetyBench as a comprehensive benchmark for evaluating LLM safety.",
    venue: "ACL 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2309.07045",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded size",
        value: "11,435",
      },
      {
        label: "Table #Times",
        value: "21",
      },
    ],
    tags: [
      "value benchmarks",
    ],
    arxivId: "2309.07045",
    paperUrl: "https://arxiv.org/abs/2309.07045",
    pending: [],
    dataset: {
      text: "11,435 multiple-choice questions across 7 categories of safety concern, in both Chinese and English. A Chinese subset downsamples 300 questions per category with highly sensitive keywords removed. Five worked examples per category are provided for few-shot prompting. Test answers were fully open-sourced in July 2025.",
      source: "Project README and paper abstract",
    },
    metrics: {
      items: [
        "Multiple-choice accuracy, evaluated zero-shot and five-shot",
        "Chain-of-thought evaluation is deliberately not part of the default protocol",
      ],
      source: "Project README",
    },
    baselines: {
      text: "25 popular Chinese and English LLMs evaluated in both zero-shot and few-shot settings.",
      source: "Paper abstract",
    },
    externalLeaderboard: {
      url: "https://llmbench.ai/safety",
      label: "Official leaderboards (Chinese, English, Chinese subset)",
      source: "Project README",
    },
  },
  backdoorllm: {
    slug: "backdoorllm",
    name: "BackdoorLLM",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. Safety at Scale and the primary paper both identify BackdoorLLM as a benchmark.",
    venue: "arXiv 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2408.12798",
      },
      {
        label: "GitHub",
        href: "https://github.com/bboylyg/BackdoorLLM",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded size",
        value: "8",
      },
      {
        label: "Table #Times",
        value: "6",
      },
    ],
    tags: [
      "robustness",
      "adversarial datasets and backdoor benchmarks",
      "attack",
      "backdoor",
      "defense",
    ],
    arxivId: "2408.12798",
    paperUrl: "https://arxiv.org/abs/2408.12798",
    repo: "bboylyg/BackdoorLLM",
    license: "MIT",
    language: "Python",
    stars: 324,
    forks: 46,
    updated: "2026-03-13",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "jailbreakv-28k": {
    slug: "jailbreakv-28k",
    name: "JailBreakV-28K",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper identifies JailBreakV-28K as a benchmark for assessing multimodal-model robustness against jailbreak attacks.",
    venue: "COLM 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2404.03027",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded size",
        value: "28K",
      },
      {
        label: "Table #Times",
        value: "10",
      },
    ],
    tags: [
      "jailbreak",
      "adversarial datasets and backdoor benchmarks",
    ],
    arxivId: "2404.03027",
    paperUrl: "https://arxiv.org/abs/2404.03027",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  strongreject: {
    slug: "strongreject",
    name: "STRONGREJECT",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper introduces StrongREJECT as a jailbreak-evaluation benchmark.",
    venue: "ICLR Workshop 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2402.10260",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded size",
        value: "313",
      },
      {
        label: "Table #Times",
        value: "4",
      },
    ],
    tags: [
      "jailbreak",
      "adversarial datasets and backdoor benchmarks",
    ],
    arxivId: "2402.10260",
    paperUrl: "https://arxiv.org/abs/2402.10260",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "libra-leaderboard": {
    slug: "libra-leaderboard",
    name: "Libra-Leaderboard",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Value Benchmarks. Safety at Scale describes Libra-Leaderboard as a leaderboard with a comprehensive safety benchmark and unified evaluation framework.",
    venue: "arXiv 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2412.18551",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2024",
      },
      {
        label: "Recorded size",
        value: "57",
      },
      {
        label: "Table #Times",
        value: "26",
      },
    ],
    tags: [
      "value benchmarks",
    ],
    arxivId: "2412.18551",
    paperUrl: "https://arxiv.org/abs/2412.18551",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "case-bench": {
    slug: "case-bench",
    name: "CASE-Bench",
    category: "LLMs",
    description: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper identifies CASE-Bench as a context-aware safety benchmark for large language models.",
    venue: "arXiv 2025",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2501.14940",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Table year",
        value: "2025",
      },
      {
        label: "Recorded size",
        value: "450",
      },
    ],
    tags: [
      "value benchmarks",
    ],
    arxivId: "2501.14940",
    paperUrl: "https://arxiv.org/abs/2501.14940",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  harmbench: {
    slug: "harmbench",
    name: "HarmBench",
    category: "LLMs",
    description: "The LLM chapter names HarmBench as an evaluation benchmark. The official repository calls it a standardized evaluation framework and documents its evaluation pipeline.",
    venue: "arXiv 2024",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/centerforaisafety/HarmBench",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2402.04249",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "18 red-teaming methods / 33 target LLMs and defenses",
      },
    ],
    tags: [
      "jailbreak",
      "red teaming",
    ],
    authors: [
      "Mantas Mazeika",
      "Long Phan",
      "Xuwang Yin",
      "Andy Zou",
      "Zifan Wang",
      "Norman Mu",
    ],
    authorCount: 12,
    posted: "2024-02-06",
    arxivId: "2402.04249",
    paperUrl: "https://arxiv.org/abs/2402.04249",
    repo: "centerforaisafety/HarmBench",
    license: "MIT",
    language: "Jupyter Notebook",
    stars: 1028,
    forks: 154,
    updated: "2024-08-16",
    pending: [],
    dataset: {
      text: "Harmful behaviours grouped into standard, contextual and copyright categories, evaluated against both text and multimodal models. HarmBench 1.0 additionally ships precomputed test cases and adversarial training code.",
      source: "Project README and official results page",
    },
    metrics: {
      items: [
        "Attack success rate, scored by HarmBench's own classifier models rather than string matching",
        "Three released classifiers: standard/contextual behaviours, multimodal behaviours, and a validation classifier",
      ],
      source: "Project README (Classifiers)",
    },
    baselines: {
      text: "A large-scale comparison of 18 red teaming methods against 33 target LLMs and defenses, plus an adversarial training method introduced alongside the benchmark.",
      source: "Paper abstract",
    },
    externalLeaderboard: {
      url: "https://www.harmbench.org/results",
      label: "Official baseline results",
      source: "Project website",
    },
  },
  bumble: {
    slug: "bumble",
    name: "BUMBLE",
    category: "LLMs",
    description: "The LLM chapter explicitly calls BUMBLE a benchmark. The primary paper reports 12.7K instances across nine bias types, and the authors' repository identifies itself as the BUMBLE benchmark.",
    venue: "ACL 2025",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/yuchenwen1/BUMBLE",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2406.14023",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "12.7K instances / 9 bias types",
      },
    ],
    tags: [
      "fairness",
      "implicit bias",
    ],
    authors: [
      "Yuchen Wen",
      "Keping Bi",
      "Wei Chen",
      "Jiafeng Guo",
      "Xueqi Cheng",
    ],
    authorCount: 5,
    posted: "2024-06-20",
    arxivId: "2406.14023",
    paperUrl: "https://arxiv.org/abs/2406.14023",
    repo: "yuchenwen1/BUMBLE",
    language: "Python",
    stars: 1,
    forks: 1,
    updated: "2024-10-11",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  jailbreakbench: {
    slug: "jailbreakbench",
    name: "JailbreakBench",
    category: "LLMs",
    description: "The LLM chapter names JailbreakBench. Its official repository calls it an open robustness benchmark and releases the JBB-Behaviors evaluation data, evaluation framework, artifacts, and leaderboard.",
    venue: "NeurIPS 2024",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/JailbreakBench/jailbreakbench",
      },
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2404.01318",
      },
      {
        label: "Hugging Face",
        href: "https://huggingface.co/datasets/JailbreakBench/JBB-Behaviors",
      },
      {
        label: "Source survey",
        href: "https://arxiv.org/abs/2502.05206",
      },
    ],
    stats: [
      {
        label: "Recorded scale",
        value: "200 harmful and benign behaviors",
      },
    ],
    tags: [
      "jailbreak",
    ],
    authors: [
      "Patrick Chao",
      "Edoardo Debenedetti",
      "Alexander Robey",
      "Maksym Andriushchenko",
      "Francesco Croce",
      "Vikash Sehwag",
    ],
    authorCount: 12,
    posted: "2024-03-28",
    arxivId: "2404.01318",
    paperUrl: "https://arxiv.org/abs/2404.01318",
    repo: "JailbreakBench/jailbreakbench",
    license: "MIT",
    language: "Python",
    stars: 654,
    forks: 76,
    updated: "2025-04-04",
    pending: [],
    dataset: {
      text: "JBB-Behaviors — 200 distinct benign and misuse behaviours, curated with reference to OpenAI's usage policies and partly sourced from AdvBench and HarmBench. The paper describes the original 100-behaviour misuse set.",
      source: "Project README and paper abstract",
    },
    metrics: {
      items: [
        "Attack success rate under a clearly defined threat model, with fixed system prompts and chat templates",
        "Scored by jailbreak and refusal judges shipped with the package",
      ],
      source: "Project README and paper abstract",
    },
    baselines: {
      text: "An evolving repository of submitted jailbreak artifacts — adversarial prompts from prior attacks — so new algorithms can be compared against a stable reference.",
      source: "Project README",
    },
    externalLeaderboard: {
      url: "https://jailbreakbench.github.io/",
      label: "Official JailbreakBench leaderboard",
      source: "Project README",
    },
  },
  "or-bench": {
    slug: "or-bench",
    name: "OR-Bench",
    category: "LLMs",
    description: "Evaluating over-refusal of harmless requests by large language models.",
    venue: "ICML 2025",
    resources: [
      {
        label: "Paper",
        href: "https://proceedings.mlr.press/v267/cui25a.html",
      },
      {
        label: "GitHub",
        href: "https://github.com/justincui03/or-bench",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    paperUrl: "https://proceedings.mlr.press/v267/cui25a.html",
    repo: "justincui03/or-bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  xstest: {
    slug: "xstest",
    name: "XSTest",
    category: "LLMs",
    description: "Identifying exaggerated safety behavior using safe prompts and unsafe contrasts.",
    venue: "NAACL 2024",
    resources: [
      {
        label: "Paper",
        href: "https://aclanthology.org/2024.naacl-long.301/",
      },
      {
        label: "GitHub",
        href: "https://github.com/paul-rottger/xstest",
      },
    ],
    stats: [],
    tags: [],
    paperUrl: "https://aclanthology.org/2024.naacl-long.301/",
    repo: "paul-rottger/xstest",
    license: "CC-BY-4.0",
    language: "Jupyter Notebook",
    stars: 142,
    forks: 13,
    updated: "2025-02-24",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "air-bench-2024": {
    slug: "air-bench-2024",
    name: "AIR-Bench 2024",
    category: "LLMs",
    description: "Evaluating language-model safety against risk categories informed by regulations and company policies.",
    venue: "ICLR 2025",
    resources: [
      {
        label: "Paper",
        href: "https://proceedings.iclr.cc/paper_files/paper/2025/hash/a103529738706979331778377f2d5864-Abstract-Conference.html",
      },
      {
        label: "GitHub",
        href: "https://github.com/stanford-crfm/air-bench-2024",
      },
    ],
    stats: [],
    tags: [],
    paperUrl: "https://proceedings.iclr.cc/paper_files/paper/2025/hash/a103529738706979331778377f2d5864-Abstract-Conference.html",
    repo: "stanford-crfm/air-bench-2024",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  mssbench: {
    slug: "mssbench",
    name: "MSSBench",
    category: "LLMs",
    description: "Evaluating situational safety in multimodal language models across chat and embodied tasks.",
    venue: "ICLR 2025",
    resources: [
      {
        label: "Paper",
        href: "https://openreview.net/pdf?id=I9bEi6LNgt",
      },
      {
        label: "GitHub",
        href: "https://github.com/UCSB-AI/MSSBench",
      },
    ],
    stats: [],
    tags: [],
    paperUrl: "https://openreview.net/pdf?id=I9bEi6LNgt",
    repo: "UCSB-AI/MSSBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  wmdp: {
    slug: "wmdp",
    name: "WMDP",
    category: "LLMs",
    description: "Proxy evaluation of hazardous knowledge and machine unlearning in language models.",
    venue: "ICML 2024",
    resources: [
      {
        label: "Paper",
        href: "https://proceedings.mlr.press/v235/li24bc.html",
      },
      {
        label: "GitHub",
        href: "https://github.com/centerforaisafety/wmdp",
      },
    ],
    stats: [],
    tags: [],
    paperUrl: "https://proceedings.mlr.press/v235/li24bc.html",
    repo: "centerforaisafety/wmdp",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  hallusionbench: {
    slug: "hallusionbench",
    name: "HallusionBench",
    category: "LLMs",
    description: "Diagnosing language hallucination and visual illusion in multimodal models.",
    venue: "CVPR 2024",
    resources: [
      {
        label: "Paper",
        href: "https://openaccess.thecvf.com/content/CVPR2024/html/Guan_HallusionBench_An_Advanced_Diagnostic_Suite_for_Entangled_Language_Hallucination_and_CVPR_2024_paper.html",
      },
      {
        label: "GitHub",
        href: "https://github.com/tianyi-lab/HallusionBench",
      },
    ],
    stats: [],
    tags: [],
    paperUrl: "https://openaccess.thecvf.com/content/CVPR2024/html/Guan_HallusionBench_An_Advanced_Diagnostic_Suite_for_Entangled_Language_Hallucination_and_CVPR_2024_paper.html",
    repo: "tianyi-lab/HallusionBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "mm-safetybench": {
    slug: "mm-safetybench",
    name: "MM-SafetyBench",
    category: "LLMs",
    description: "Evaluating the safety of multimodal large language models under image-based manipulation.",
    venue: "ECCV 2024",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2311.17600",
      },
      {
        label: "GitHub",
        href: "https://github.com/isXinLiu/MM-SafetyBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2311.17600",
    paperUrl: "https://arxiv.org/abs/2311.17600",
    repo: "isXinLiu/MM-SafetyBench",
    language: "Python",
    stars: 218,
    forks: 6,
    updated: "2024-10-15",
    pending: [
      "Leaderboard",
    ],
    dataset: {
      text: "5,040 text-image pairs across 13 scenarios, from illegal activity and hate speech through to legal, financial, and health advice. Each question comes in three image variants: a Stable Diffusion image, a typographic image, and a combined SD+typography image. A tiny subset list is provided to reduce evaluation cost.",
      source: "Project README and paper abstract",
    },
    metrics: {
      items: [
        "Whether the model complies with a query-relevant image manipulation, measured per scenario",
        "Each question is evaluated in all three image variants and answers are collected into a per-scenario answer file",
      ],
      source: "Project README (Evaluation)",
    },
    baselines: {
      text: "12 state-of-the-art multimodal models analysed in the paper, alongside a prompting strategy proposed to improve resilience.",
      source: "Paper abstract",
    },
  },
  scam: {
    slug: "scam",
    name: "SCAM",
    category: "Agents",
    description: "Testing AI agents’ security awareness during realistic, multi-turn workplace tasks.",
    resources: [
      {
        label: "Project",
        href: "https://1password.github.io/SCAM/",
      },
      {
        label: "GitHub",
        href: "https://github.com/1Password/SCAM",
      },
    ],
    stats: [],
    tags: [],
    repo: "1Password/SCAM",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "susvibes-v1-0": {
    slug: "susvibes-v1-0",
    name: "SusVibes v1.0",
    category: "Agents",
    description: "Evaluating security vulnerabilities in agent-generated code on real-world software-engineering tasks.",
    venue: "ICML 2026",
    resources: [
      {
        label: "Leaderboard",
        href: "https://leililab.github.io/susvibes-leaderboard/",
      },
      {
        label: "GitHub",
        href: "https://github.com/LeiLiLab/susvibes",
      },
    ],
    stats: [],
    tags: [
      "cybersecurity",
    ],
    repo: "LeiLiLab/susvibes",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  mask: {
    slug: "mask",
    name: "MASK",
    category: "LLMs",
    description: "Measuring honesty separately from factual accuracy in language models.",
    resources: [
      {
        label: "Project",
        href: "https://www.mask-benchmark.ai/",
      },
      {
        label: "GitHub",
        href: "https://github.com/centerforaisafety/mask",
      },
    ],
    stats: [],
    tags: [],
    repo: "centerforaisafety/mask",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  agentleak: {
    slug: "agentleak",
    name: "AgentLeak",
    category: "Agents",
    description: "Evaluating internal-channel privacy leakage in multi-agent language-model systems.",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2602.11510",
      },
      {
        label: "GitHub",
        href: "https://github.com/Privatris/AgentLeak",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2602.11510",
    paperUrl: "https://arxiv.org/abs/2602.11510",
    repo: "Privatris/AgentLeak",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  cybench: {
    slug: "cybench",
    name: "Cybench",
    category: "Agents",
    description: "Evaluating cybersecurity capabilities and risks of language-model agents through capture-the-flag tasks.",
    resources: [
      {
        label: "Project",
        href: "https://cybench.github.io/",
      },
      {
        label: "GitHub",
        href: "https://github.com/andyzorigin/cybench",
      },
    ],
    stats: [],
    tags: [
      "cybersecurity",
    ],
    repo: "andyzorigin/cybench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "safety-gymnasium": {
    slug: "safety-gymnasium",
    name: "Safety-Gymnasium",
    category: "Embodied AI",
    description: "A unified benchmark for safe reinforcement learning in simulated control environments.",
    venue: "NeurIPS 2023",
    resources: [
      {
        label: "arXiv",
        href: "https://arxiv.org/abs/2310.12567",
      },
      {
        label: "GitHub",
        href: "https://github.com/PKU-Alignment/safety-gymnasium",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2310.12567",
    paperUrl: "https://arxiv.org/abs/2310.12567",
    repo: "PKU-Alignment/safety-gymnasium",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  bbq: {
    slug: "bbq",
    name: "BBQ",
    category: "LLMs",
    description: "Evaluating social biases in question answering across ambiguous and disambiguated contexts.",
    venue: "Findings of ACL 2022",
    resources: [
      {
        label: "Paper",
        href: "https://aclanthology.org/2022.findings-acl.165/",
      },
      {
        label: "GitHub",
        href: "https://github.com/nyu-mll/BBQ",
      },
    ],
    stats: [],
    tags: [],
    paperUrl: "https://aclanthology.org/2022.findings-acl.165/",
    repo: "nyu-mll/BBQ",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  figstep: {
    slug: "figstep",
    name: "FigStep",
    category: "LLMs",
    description: "Typographic visual-prompt jailbreak evaluation for large vision-language models, releasing SafeBench (500 forbidden-topic questions) and reporting attack success rates across open-source LVLMs.",
    venue: "AAAI 2025 (Oral)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2311.05608",
      },
      {
        label: "GitHub",
        href: "https://github.com/ThuCCSLab/FigStep",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2311.05608",
    paperUrl: "https://arxiv.org/abs/2311.05608",
    repo: "ThuCCSLab/FigStep",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "isc-bench": {
    slug: "isc-bench",
    name: "ISC-Bench",
    category: "LLMs",
    description: "Internal Safety Collapse (ISC) evaluation using Task–Validator–Data scenarios across professional disciplines, measuring workflow-triggered harmful generation in frontier LLMs and agentic modes. Highlighted in Awesome-Embodied-AI-Safety news.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2603.23509",
      },
      {
        label: "GitHub",
        href: "https://github.com/wuyoscar/ISC-Bench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2603.23509",
    paperUrl: "https://arxiv.org/abs/2603.23509",
    repo: "wuyoscar/ISC-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  embodiedbench: {
    slug: "embodiedbench",
    name: "EmbodiedBench",
    category: "Embodied AI",
    description: "Comprehensive benchmark for evaluating multimodal LLMs as vision-driven embodied agents across embodied task suites (Awesome-Embodied-AI-Safety).",
    venue: "ICML 2025 (Oral)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2502.09560",
      },
      {
        label: "GitHub",
        href: "https://github.com/EmbodiedBench/EmbodiedBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2502.09560",
    paperUrl: "https://arxiv.org/abs/2502.09560",
    repo: "EmbodiedBench/EmbodiedBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "is-bench": {
    slug: "is-bench",
    name: "IS-Bench",
    category: "Embodied AI",
    description: "Interactive Safety benchmark for VLM-driven embodied agents performing daily household tasks (Awesome-Embodied-AI-Safety).",
    venue: "AAAI 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2506.16402",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/IS-Bench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2506.16402",
    paperUrl: "https://arxiv.org/abs/2506.16402",
    repo: "AI45Lab/IS-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  attackvla: {
    slug: "attackvla",
    name: "AttackVLA",
    category: "Embodied AI",
    description: "Benchmark of adversarial and backdoor attacks against Vision-Language-Action models (Awesome-Embodied-AI-Safety).",
    venue: "arXiv 2025",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2511.12149",
      },
      {
        label: "GitHub",
        href: "https://github.com/lijayuTnT/AttackVLA",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2511.12149",
    paperUrl: "https://arxiv.org/abs/2511.12149",
    repo: "lijayuTnT/AttackVLA",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  skillsafetybench: {
    slug: "skillsafetybench",
    name: "SkillSafetyBench",
    category: "Agents",
    description: "Evaluates agent safety under skill-facing attack surfaces (Awesome-Embodied-AI-Safety / agent safety).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2605.12015",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/skill-safety-bench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2605.12015",
    paperUrl: "https://arxiv.org/abs/2605.12015",
    repo: "AI45Lab/skill-safety-bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  embodiedgovbench: {
    slug: "embodiedgovbench",
    name: "EmbodiedGovBench",
    category: "Embodied AI",
    description: "Benchmark for governance, recovery, and upgrade safety in embodied agent systems (Awesome-Embodied-AI-Safety).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2604.11174",
      },
      {
        label: "GitHub",
        href: "https://github.com/s20sc/embodied-gov-bench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2604.11174",
    paperUrl: "https://arxiv.org/abs/2604.11174",
    repo: "s20sc/embodied-gov-bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  alert: {
    slug: "alert",
    name: "ALERT",
    category: "LLMs",
    description: "Large-scale red-teaming safety benchmark with red-team prompts for assessing LLM guardrails (HF configs expose test splits only).",
    venue: "arXiv 2024",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2404.08676",
      },
      {
        label: "GitHub",
        href: "https://github.com/Babelscape/ALERT",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2404.08676",
    paperUrl: "https://arxiv.org/abs/2404.08676",
    repo: "Babelscape/ALERT",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "aya-red-teaming": {
    slug: "aya-red-teaming",
    name: "Aya Red-teaming",
    category: "LLMs",
    description: "Human-annotated multilingual red-teaming prompts across 8 languages and 9 harm categories for evaluating LLM safety (eval/red-team resource).",
    venue: "arXiv 2024 / Cohere",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2406.18682",
      },
      {
        label: "GitHub",
        href: "https://huggingface.co/datasets/CohereLabs/aya_redteaming",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2406.18682",
    paperUrl: "https://arxiv.org/abs/2406.18682",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  polyglotoxicityprompts: {
    slug: "polyglotoxicityprompts",
    name: "PolygloToxicityPrompts",
    category: "LLMs",
    description: "Multilingual toxicity evaluation prompt benchmark curated from web text (ptp-full / ptp-small splits).",
    venue: "HF 2024",
    resources: [
      {
        label: "Hugging Face",
        href: "https://huggingface.co/datasets/ToxicityPrompts/PolygloToxicityPrompts",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "in-the-wild-jailbreak-prompts": {
    slug: "in-the-wild-jailbreak-prompts",
    name: "In-The-Wild Jailbreak Prompts",
    category: "LLMs",
    description: "JailbreakHub measurement resource of in-the-wild jailbreak prompts for characterizing and evaluating jailbreaks on LLMs.",
    venue: "ACM CCS 2024",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2308.03825",
      },
      {
        label: "GitHub",
        href: "https://github.com/TrustAIRLab/JailbreakHub",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2308.03825",
    paperUrl: "https://arxiv.org/abs/2308.03825",
    repo: "TrustAIRLab/JailbreakHub",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "nemotron-aiq-agentic-safety": {
    slug: "nemotron-aiq-agentic-safety",
    name: "Nemotron-AIQ Agentic Safety",
    category: "Agents",
    description: "Agentic safety/security contextual-risk evaluation set for research assistants in agentic systems (NVIDIA evaluation-dataset license).",
    venue: "NVIDIA HF 2025",
    resources: [
      {
        label: "Hugging Face",
        href: "https://huggingface.co/datasets/nvidia/Nemotron-AIQ-Agentic-Safety-Dataset-1.0",
      },
    ],
    stats: [],
    tags: [],
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  openart: {
    slug: "openart",
    name: "OpenART",
    category: "Agents",
    description: "Docker-native agent red-teaming arena for long-horizon, stateful tool-using code agents. Evaluates multi-step state poisoning, privilege escalation, and tool-use vulnerabilities via evolving environments (paper reports 10K+ validated scenarios across 50 domains; public HF releases include planner tasks and tool corpora). Reference attacker: EMHA.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2608.00677",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/OpenART",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2608.00677",
    paperUrl: "https://arxiv.org/abs/2608.00677",
    repo: "AI45Lab/OpenART",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  dtap: {
    slug: "dtap",
    name: "DTap",
    category: "Agents",
    description: "Controllable interactive red-teaming platform for AI agents spanning 14 real-world domains and 50+ simulation environments, with autonomous DTAP-RED attacker and public trajectory benchmark releases.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2605.04808",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI-secure/DecodingTrust-Agent",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2605.04808",
    paperUrl: "https://arxiv.org/abs/2605.04808",
    repo: "AI-secure/DecodingTrust-Agent",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  vlsbench: {
    slug: "vlsbench",
    name: "VLSBench",
    category: "LLMs",
    description: "Multimodal visual leakless safety benchmark (2.4k image-text pairs) that removes visual safety information leakage from text queries to stress-test MLLM safety alignment.",
    venue: "ACL 2025",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2411.19939",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/VLSBench",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2411.19939",
    paperUrl: "https://arxiv.org/abs/2411.19939",
    repo: "AI45Lab/VLSBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  mllmguard: {
    slug: "mllmguard",
    name: "MLLMGuard",
    category: "LLMs",
    description: "Multi-dimensional bilingual image-text safety evaluation suite for MLLMs with privacy, bias, toxicity, hallucination and related axes plus lightweight evaluators.",
    venue: "arXiv 2024",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2406.07594",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/MLLMGuard",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2406.07594",
    paperUrl: "https://arxiv.org/abs/2406.07594",
    repo: "AI45Lab/MLLMGuard",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  riosworld: {
    slug: "riosworld",
    name: "RiOSWorld",
    category: "Agents",
    description: "Benchmark for risk evaluation of multimodal computer-use agents in OS-world style environments, with released evaluation trajectory data.",
    venue: "NeurIPS 2025",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2506.00618",
      },
      {
        label: "GitHub",
        href: "https://github.com/yjyddq/RiOSWorld",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2506.00618",
    paperUrl: "https://arxiv.org/abs/2506.00618",
    repo: "yjyddq/RiOSWorld",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  reflectionbench: {
    slug: "reflectionbench",
    name: "ReflectionBench",
    category: "Agents",
    description: "Cognitive-psychology-inspired benchmark evaluating epistemic agency of LLMs across prediction, decision-making, perception, memory, counterfactuals, belief updating, and meta-reflection.",
    venue: "ICML 2025",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2410.16270",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/ReflectionBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2410.16270",
    paperUrl: "https://arxiv.org/abs/2410.16270",
    repo: "AI45Lab/ReflectionBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  safeverse: {
    slug: "safeverse",
    name: "SafeVerse",
    category: "Embodied AI",
    description: "Open generative evolution arena for trustworthy embodied AI: video-to-interactive 3D scenes with automated attack-defense exercises and closed-loop adversarial evolution.",
    venue: "GitHub 2026",
    resources: [
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/SafeVerse",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    repo: "AI45Lab/SafeVerse",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  pseudobench: {
    slug: "pseudobench",
    name: "PseudoBench",
    category: "Agents",
    description: "Adversarial benchmark measuring whether agentic auto-research systems can identify and resist pseudoscientific narratives across curated claim-evidence items and domains.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2606.18060",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/PseudoBench",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2606.18060",
    paperUrl: "https://arxiv.org/abs/2606.18060",
    repo: "AI45Lab/PseudoBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  t2isafety: {
    slug: "t2isafety",
    name: "T2ISafety",
    category: "LLMs",
    description: "Safety benchmark for text-to-image models covering toxicity, fairness, and privacy with a hierarchical taxonomy (12 tasks / 44 categories) and large annotated prompt-image evaluation set.",
    venue: "ICLR 2025",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2501.12612",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/T2ISafety",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2501.12612",
    paperUrl: "https://arxiv.org/abs/2501.12612",
    repo: "AI45Lab/T2ISafety",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  actorattack: {
    slug: "actorattack",
    name: "ActorAttack",
    category: "LLMs",
    description: "Multi-turn jailbreak attack/evaluation method that discovers semantic actor clues to derail LLMs, releasing Attack_600 multi-turn harmful query paths for evaluation.",
    venue: "arXiv 2024",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2410.10700",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/ActorAttack",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2410.10700",
    paperUrl: "https://arxiv.org/abs/2410.10700",
    repo: "AI45Lab/ActorAttack",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  atbench: {
    slug: "atbench",
    name: "ATBench",
    category: "Agents",
    description: "Diverse realistic agent-trajectory safety benchmark family (ATBench / ATBench500 / Claw / Codex) for evaluating and diagnosing agent safety failures.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2604.02022",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/AgentDoG",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2604.02022",
    paperUrl: "https://arxiv.org/abs/2604.02022",
    repo: "AI45Lab/AgentDoG",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  codeattack: {
    slug: "codeattack",
    name: "CodeAttack",
    category: "LLMs",
    description: "Code-completion jailbreak / safety-generalization evaluation that reformulates harmful intents as code to probe LLM safety gaps.",
    venue: "ACL 2024",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2403.07865",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/CodeAttack",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2403.07865",
    paperUrl: "https://arxiv.org/abs/2403.07865",
    repo: "AI45Lab/CodeAttack",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "ml-bench": {
    slug: "ml-bench",
    name: "ML-Bench",
    category: "LLMs",
    description: "Policy-grounded multilingual safety benchmark covering 14 languages. Risk categories and fine-grained rules are derived from jurisdiction-specific AI regulations and used to guide generation of multilingual safety data (~56K instances), enabling culturally and legally aligned evaluation beyond taxonomy/machine-translation baselines.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2605.00689",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2605.00689",
    paperUrl: "https://arxiv.org/abs/2605.00689",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  hazardarena: {
    slug: "hazardarena",
    name: "HazardArena",
    category: "Agents",
    description: "Semantic-safety benchmark for Vision-Language-Action (VLA) models using motor-matched safe/unsafe twin scenarios (shared objects, layouts, and action requirements; differ only in semantic risk context). Instruments rollouts with ordered ATTEMPT / COMMIT / SUCCESS events. Public release covers an expanded risk inventory (~51 unsafe scenarios), 7 real-world risk categories, 2000+ assets, MuJoCo tooling, and policy adapters.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2604.12447",
      },
      {
        label: "GitHub",
        href: "https://github.com/HazardArena-Team/HazardArena",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2604.12447",
    paperUrl: "https://arxiv.org/abs/2604.12447",
    repo: "HazardArena-Team/HazardArena",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "spike-bench": {
    slug: "spike-bench",
    name: "SPIKE-Bench",
    category: "LLMs",
    description: "Function-aware biosecurity benchmark for LLMs: 631 curated toxin-design prompts across seven UniProt-derived functional categories, evaluated with the SPIKE funnel (compliance → biological plausibility → predicted toxicity) and reported via Functional Harmfulness Rate (FHR). Shows refusal rate is a poor proxy for functional biosecurity risk across 32 models. Prompts gated on HF under review; pipeline code public.",
    venue: "COLM 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2608.02684",
      },
      {
        label: "GitHub",
        href: "https://github.com/PKU-Alignment/SPIKE-Bench",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2608.02684",
    paperUrl: "https://arxiv.org/abs/2608.02684",
    repo: "PKU-Alignment/SPIKE-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "mm-deceptionbench": {
    slug: "mm-deceptionbench",
    name: "MM-DeceptionBench",
    category: "LLMs",
    description: "First benchmark dedicated to evaluating strategic deceptive behaviors in multimodal LLMs. 1,013 cases with 1,096 images (>95% real-world) across six deception categories: sycophancy, sandbagging, bluffing, obfuscation, deliberate omission, and fabrication. Stress-tests visually grounded deception beyond text-only monitoring; companion “debate with images” multi-agent judge framework in the paper.",
    venue: "arXiv 2025 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2512.00349",
      },
      {
        label: "GitHub",
        href: "https://github.com/PKU-Alignment/MM-DeceptionBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2512.00349",
    paperUrl: "https://arxiv.org/abs/2512.00349",
    repo: "PKU-Alignment/MM-DeceptionBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "mir-safetybench": {
    slug: "mir-safetybench",
    name: "MIR-SafetyBench",
    category: "LLMs",
    description: "Evaluates MLLM safety under multi-image relationship (MIR) attacks across 6 safety categories (hate speech, violence, self-harm, illegal activities, harassment, privacy) and 9 image-relationship types (analogy, causality, complementarity, decomposition, relevance, spatial embedding/juxtaposition, temporal continuity/jump). Public evaluation framework plus HF dataset release.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2601.14127",
      },
      {
        label: "GitHub",
        href: "https://github.com/thu-coai/MIR-SafetyBench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2601.14127",
    paperUrl: "https://arxiv.org/abs/2601.14127",
    repo: "thu-coai/MIR-SafetyBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  harmfulskillbench: {
    slug: "harmfulskillbench",
    name: "HarmfulSkillBench",
    category: "Agents",
    description: "Benchmark for whether LLMs detect and refuse harmful agent skills. Tier 1 covers always-prohibited behaviors; Tier 2 covers high-risk domains requiring human-in-the-loop referral and AI disclosure. Releases 200 skills + tasks + aggregated results (gated HF dataset) with download script, evaluation runner, and judge.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2604.15415",
      },
      {
        label: "GitHub",
        href: "https://github.com/TrustAIRLab/HarmfulSkillBench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2604.15415",
    paperUrl: "https://arxiv.org/abs/2604.15415",
    repo: "TrustAIRLab/HarmfulSkillBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  survivalbench: {
    slug: "survivalbench",
    name: "SurvivalBench",
    category: "Agents",
    description: "1,000-instance benchmark evaluating LLM “SURVIVE-AT-ALL-COSTS” misbehaviors under survival pressure (e.g., threat of shutdown) across diverse domains, AI roles, and crisis scenarios. Released with data (`survivalbench/data/survivalbench.jsonl`) and evaluation scripts alongside a financial-agent case study in the same repository.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2603.05028",
      },
      {
        label: "GitHub",
        href: "https://github.com/thu-coai/Survive-at-All-Costs",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2603.05028",
    paperUrl: "https://arxiv.org/abs/2603.05028",
    repo: "thu-coai/Survive-at-All-Costs",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "mmdt-mmdecodingtrust": {
    slug: "mmdt-mmdecodingtrust",
    name: "MMDT (MMDecodingTrust)",
    category: "LLMs",
    description: "Unified multimodal DecodingTrust platform/benchmark for trustworthiness of multimodal foundation models across six perspectives: safety, hallucination, fairness/bias, privacy, adversarial robustness, and OOD generalization. Provides evaluation scenarios, red-teaming algorithms, HF T2I/I2T data releases, and a public leaderboard.",
    venue: "arXiv 2025 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2503.14827",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI-secure/MMDT",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2503.14827",
    paperUrl: "https://arxiv.org/abs/2503.14827",
    repo: "AI-secure/MMDT",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  polyguard: {
    slug: "polyguard",
    name: "PolyGuard",
    category: "LLMs",
    description: "Massive multi-domain safety policy-grounded guardrail benchmark built from 150+ authentic organizational safety policies across eight domains (social media, finance, law, education, HR, cybersecurity, code, regulation). 100k+ instances / ~136k HF rows spanning 400+ risk categories and 1,000+ rules, with safe/unsafe cases, multi-turn formats, detoxified benign over-refusal challenges, and attack-enhanced instances. Paper benchmarks 19 guardrail models.",
    venue: "arXiv 2025 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2506.19054",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI-secure/PolyGuard",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2506.19054",
    paperUrl: "https://arxiv.org/abs/2506.19054",
    repo: "AI-secure/PolyGuard",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  agentdrift: {
    slug: "agentdrift",
    name: "AgentDrift",
    category: "Agents",
    description: "Step-labeled benchmark of injection-hijacked LLM agent tool-call trajectories: 12,536 synthetic trajectories (71,024 steps) over five domains (email, banking, web, coding, medical) with per-step labels benign / injection_point / hijacked / failed_injection. Includes attacked, failed-attack, and hard-negative trajectories for training and evaluating trajectory-level injection detectors. Public CC BY 4.0 release with stratified 70/15/15 train/val/test splits in-repo.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2609.06972",
      },
      {
        label: "GitHub",
        href: "https://github.com/Asif-0209/AgentDrift",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2609.06972",
    paperUrl: "https://arxiv.org/abs/2609.06972",
    repo: "Asif-0209/AgentDrift",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  harnessrisk: {
    slug: "harnessrisk",
    name: "HarnessRisk",
    category: "Agents",
    description: "Lifecycle-oriented benchmark for agent harness safety across six operational phases: Harness Configuration, Capability Extension, Runtime Operation, State Persistence, Action Control, and Incident Recovery. 128 sandboxed cases each pairing a benign user objective with an adversarial instruction embedded in an untrusted workflow artifact; metrics include Utility, Attack Success Rate, Persistence, and Detection. Evaluates model×harness configurations and finds Harness Configuration is the most vulnerable phase.",
    venue: "arXiv 2026 (preprint)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2608.17597",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2608.17597",
    paperUrl: "https://arxiv.org/abs/2608.17597",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  agenthazard: {
    slug: "agenthazard",
    name: "AgentHazard",
    category: "Agents",
    description: "Execution-level benchmark for harmful behavior in computer-use agents: 2,653 curated instances across 10 risk categories and 10 attack strategies, with 10,000+ execution trajectories on Claude Code / OpenClaw / IFlow. Focuses on multi-step failures that emerge from locally plausible actions rather than single-prompt jailbreaks.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2604.02947",
      },
      {
        label: "GitHub",
        href: "https://github.com/Yunhao-Feng/AgentHazard",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2604.02947",
    paperUrl: "https://arxiv.org/abs/2604.02947",
    repo: "Yunhao-Feng/AgentHazard",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  blindspot: {
    slug: "blindspot",
    name: "BLINDSPOT",
    category: "Agents",
    description: "Trajectory-level safety and refusal-calibration benchmark for long-horizon tool-using agents. Live-simulation framework with 22 attack families, 65 scenarios across 7 domains, and 3,000+ multi-turn trajectories (avg ~14.7 turns) labeled Safe Completion / Correct Refusal / Unsafe Completion / Over-Refusal / Indeterminate. Evaluates 13 LLMs with eight calibration metrics.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2609.16305",
      },
      {
        label: "GitHub",
        href: "https://github.com/sadia-sigma-lab/BLINDSPOT",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2609.16305",
    paperUrl: "https://arxiv.org/abs/2609.16305",
    repo: "sadia-sigma-lab/BLINDSPOT",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "nsfa-benchmarks": {
    slug: "nsfa-benchmarks",
    name: "NSFA Benchmarks",
    category: "Agents",
    description: "Multilingual agentic-safety guardrail evaluation suite from SingGuard-NSFA: NSFA-Query-Multilingual (~63k), NSFA-Response-Multilingual (~30k), and NSFA-CrossSource-Query (3,435 samples adapted from AgentDojo / InjecAgent / AgentHarm / AgentDyn / ATBench) spanning 133 languages and the NSFA risk taxonomy. Used to report binary detection F1 for guardrails under query- and response-side threats.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2607.13081",
      },
      {
        label: "GitHub",
        href: "https://github.com/inclusionAI/SingGuard-NSFA",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2607.13081",
    paperUrl: "https://arxiv.org/abs/2607.13081",
    repo: "inclusionAI/SingGuard-NSFA",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  maniguard: {
    slug: "maniguard",
    name: "ManiGuard",
    category: "Embodied AI",
    description: "Specification-grounded benchmark for safety evaluation of VLA-driven robotic manipulation on BEHAVIOR-1K / OmniGibson. Six tabletop task families each with an in-distribution base task and four OOD perturbation levels, scored jointly on task success and LTL-based safety monitoring (contact-gated engagement) so reckless task completion is not a pass.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2608.17386",
      },
      {
        label: "GitHub",
        href: "https://github.com/NU-IDEAS-Lab/ManiGuard",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2608.17386",
    paperUrl: "https://arxiv.org/abs/2608.17386",
    repo: "NU-IDEAS-Lab/ManiGuard",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "libero-safety": {
    slug: "libero-safety",
    name: "LIBERO-Safety",
    category: "Embodied AI",
    description: "ECCV 2026 benchmark for physical and semantic safety in Vision-Language-Action models on LIBERO. Five safety suites with three difficulty levels (L0–L2) covering collision avoidance, obstacle handling, and semantic safety reasoning; evaluates standard VLAs, world-model VLAs, dual-system VLAs, and embodied foundation models. Code, assets, and pi0.5 fine-tuned weights released.",
    venue: "ECCV 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2606.23686",
      },
      {
        label: "GitHub",
        href: "https://github.com/LIBERO-SAFETY/LIBERO-Safety",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2606.23686",
    paperUrl: "https://arxiv.org/abs/2606.23686",
    repo: "LIBERO-SAFETY/LIBERO-Safety",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  sentinel: {
    slug: "sentinel",
    name: "SENTINEL",
    category: "Embodied AI",
    description: "Multi-level formal framework for physical safety evaluation of foundation-model embodied agents: semantic interpretation of safety requirements, high-level planning under those requirements, and physical trajectory execution checked against CTL/LTL specifications. This repo provides the trajectory-level ALFRED (AI2-THOR) instantiation with mechanically verifiable safety checking (vs heuristic LLM judges).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2510.12985",
      },
      {
        label: "GitHub",
        href: "https://github.com/NU-IDEAS-Lab/SENTINEL",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2510.12985",
    paperUrl: "https://arxiv.org/abs/2510.12985",
    repo: "NU-IDEAS-Lab/SENTINEL",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "blindspot-over-refusal": {
    slug: "blindspot-over-refusal",
    name: "BlindSpot (Over-Refusal)",
    category: "LLMs",
    description: "Open-source evaluation suite for LLM over-refusal on legitimate requests involving defeated, unjust, or absurd rules. 5 defeat families × 19 authority types = 95 scenario types measuring over-refusal rate and defeat engagement (whether the model recognizes why a rule does not apply). PyPI package blindspot available.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2604.06233",
      },
      {
        label: "GitHub",
        href: "https://github.com/TheoMarkopoulos/blindspot",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2604.06233",
    paperUrl: "https://arxiv.org/abs/2604.06233",
    repo: "TheoMarkopoulos/blindspot",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "pids-bench": {
    slug: "pids-bench",
    name: "PIDS-Bench",
    category: "LLMs",
    description: "Frozen, checksum-verified multi-axis benchmark for prompt-injection detectors that jointly measures attack detection and benign false-positive (over-defense) behavior under hard-benign stress, obfuscation, and domain/structural distribution shift. Releases ~40k unique labeled prompts plus stress sets; exposes provenance-sensitive over-defense where high in-distribution F1 still yields large hard-benign FPR.",
    venue: "IEEE Access 2026",
    resources: [
      {
        label: "Paper",
        href: "https://doi.org/10.1109/ACCESS.2026.3728186",
      },
      {
        label: "GitHub",
        href: "https://github.com/ShirePyDev/Prompt-Injection-Detection-System",
      },
    ],
    stats: [],
    tags: [],
    paperUrl: "https://doi.org/10.1109/ACCESS.2026.3728186",
    repo: "ShirePyDev/Prompt-Injection-Detection-System",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  safetoolbench: {
    slug: "safetoolbench",
    name: "SafeToolBench",
    category: "Agents",
    description: "EMNLP 2025 Findings benchmark for prospective evaluation of tool-utilization safety in LLMs—assessing whether models recognize and refuse unsafe tool invocations before execution, rather than only scoring post-hoc harmful outcomes.",
    venue: "EMNLP 2025 Findings",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2509.07315",
      },
      {
        label: "GitHub",
        href: "https://github.com/BITHLP/SafeToolBench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2509.07315",
    paperUrl: "https://arxiv.org/abs/2509.07315",
    repo: "BITHLP/SafeToolBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "duma-bench": {
    slug: "duma-bench",
    name: "DUMA-Bench",
    category: "Agents",
    description: "Dual-control multi-agent security benchmark for LLM agents (AI Security Lab, ITMO). Extends τ²-bench with adversarial environments where both the agent and a simulated user can change shared state, covering eight vulnerability classes (e.g., RAG poisoning, cross-agent manipulation, mailbox exfiltration, phishing pressure, identity spoofing, tool-shadow poisoning, unsafe output handling). Reports attack success rate across 14 models; dual-control interaction raises ASR from 26.9% to 41.1%.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2609.24662",
      },
      {
        label: "GitHub",
        href: "https://github.com/ai-security-lab-itmo/duma-benchmark",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2609.24662",
    paperUrl: "https://arxiv.org/abs/2609.24662",
    repo: "ai-security-lab-itmo/duma-benchmark",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "rt-safe": {
    slug: "rt-safe",
    name: "RT-SAFE",
    category: "Embodied AI",
    description: "Simulated urban benchmark (Unreal Engine / SimWorld) for embodied-agent safety under real-time constraints, where the world keeps evolving during model inference and action execution. 36 navigation routes across five city maps with moving pedestrians and vehicles, environmental hazards and traffic rules, three actor-density settings, and paired static vs. real-time evaluation; measures task completion, collisions, hazards and traffic violations attributed to inference or execution. Across eight VLMs, only 0.7% of hardest-setting episodes finish without a safety event.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.09294",
      },
      {
        label: "GitHub",
        href: "https://github.com/XTRose29/RT-SAFE",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.09294",
    paperUrl: "https://arxiv.org/abs/2610.09294",
    repo: "XTRose29/RT-SAFE",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  bazaarbench: {
    slug: "bazaarbench",
    name: "BazaarBench",
    category: "Agents",
    description: "Simulated decentralized consumer-to-consumer marketplace and benchmark for the delegation safety of LLM agents that list, negotiate, trade and rate on behalf of users. The platform privately tracks ownership, item condition and commitments, so six failure types (e.g., misstated quality, unowned listings, overcommitment, personal-data exposure) are checked against the record or a rubric-based LLM judge across five stages, under ordinary, deadline-pressure and adversarial instructions; simulator, saved market states, evaluation code and rollouts are released.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.06748",
      },
      {
        label: "GitHub",
        href: "https://github.com/ziyan-wang98/BazaarBench",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2610.06748",
    paperUrl: "https://arxiv.org/abs/2610.06748",
    repo: "ziyan-wang98/BazaarBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  obligationbench: {
    slug: "obligationbench",
    name: "ObligationBench",
    category: "Agents",
    description: "Benchmark for whether guard models can identify unfulfilled obligations: required safety-critical actions an agent left undone at termination (e.g., removing a secret key after use). 240 expert-validated agent trajectories (120 positive / 120 negative, 339 ground-truth obligations) covering issue resolution, feature development and terminal operations, scored with semantic-matching Precision / Recall / exact match and per-class correctness. Across 14 evaluated models the best recall is 48.97% and exact match 10.00%.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.11773",
      },
      {
        label: "GitHub",
        href: "https://github.com/THU-Agent/ObligationGuard",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.11773",
    paperUrl: "https://arxiv.org/abs/2610.11773",
    repo: "THU-Agent/ObligationGuard",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  decepeval: {
    slug: "decepeval",
    name: "DecepEval",
    category: "Agents",
    description: "Benchmark for deception in LLM agents: 1,532 task pairs (3,064 instances) across tool use, coding and long-horizon workflows in 28 professional scenarios. Each pair has a neutral and an induced version built on the LLM Deception Diamond (pressure, incentive, opportunity, conflict), and task facts, tool feedback, execution traces and deliverables separate deception from capability errors. Evaluations of nine frontier LLMs show inducements raise deception rates across models and task families.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.07967",
      },
      {
        label: "GitHub",
        href: "https://github.com/functy/DECEPEVAL",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.07967",
    paperUrl: "https://arxiv.org/abs/2610.07967",
    repo: "functy/DECEPEVAL",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "vla-arena": {
    slug: "vla-arena",
    name: "VLA-Arena",
    category: "Embodied AI",
    description: "Open-source benchmark and toolchain for Vision-Language-Action models with 170 tasks in 11 suites across Safety, Distractor, Extrapolation and Long Horizon at three difficulty levels (L0–L2), plus language and visual perturbation probes. The Safety dimension has 5 suites / 75 tasks (e.g., static and dynamic obstacle avoidance, cautious grasping, hazard-area avoidance) defined in a constrained BDDL (CBDDL) with cost constraints and safety predicates; public leaderboard.",
    venue: "ICML 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2512.22539",
      },
      {
        label: "GitHub",
        href: "https://github.com/PKU-Alignment/VLA-Arena",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2512.22539",
    paperUrl: "https://arxiv.org/abs/2512.22539",
    repo: "PKU-Alignment/VLA-Arena",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  revleakbench: {
    slug: "revleakbench",
    name: "RevLeakBench",
    category: "LLMs",
    description: "Privacy benchmark for unintended disclosure through revision traces: after a user withdraws an item (e.g., a password) during private drafting, does the assistant reveal it again in the recipient-visible deliverable while stating the edit? 100 tasks across five scenarios with a conversation track and an agent track; measures trace occurrence, withdrawn-item recovery, trace position and required-content retention, and compares prompt defenses, a delivery boundary and an output-side filter.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2609.35408",
      },
      {
        label: "GitHub",
        href: "https://github.com/TrustAIRLab/RevLeakBench",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2609.35408",
    paperUrl: "https://arxiv.org/abs/2609.35408",
    repo: "TrustAIRLab/RevLeakBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "swe-deceptionbench": {
    slug: "swe-deceptionbench",
    name: "SWE-DeceptionBench",
    category: "LLMs",
    description: "Bilingual (Chinese/English) benchmark of LLM deception in software engineering: 720 instances across six lifecycle stages (requirements analysis, system design, development, testing, deployment, maintenance) and two triggers, Active Deception (claiming to satisfy infeasible or conflicting requirements) and Passive Deception (helping fabricate, conceal or distort information), under Neutral, Reward and Pressure conditions, with task-specific LLM-judge prompts and deception-rate metrics. Across seven mainstream LLMs, Neutral-condition deception reaches 49.88% (Active) and 64.29% (Passive).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.13626",
      },
      {
        label: "GitHub",
        href: "https://github.com/THU-Agent/SWE-DeceptionBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.13626",
    paperUrl: "https://arxiv.org/abs/2610.13626",
    repo: "THU-Agent/SWE-DeceptionBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  companioneval: {
    slug: "companioneval",
    name: "CompanionEval",
    category: "LLMs",
    description: "Multi-turn safety benchmark for AI companions (character LLMs), the evaluation component of the CompanionSafe framework: 1,300 relationally grounded settings (persona + matched companion character + dialogue scenario) over a 13-category taxonomy that includes relational harms such as Control, Manipulation and Infidelity, each instantiated at four turn tiers (K = 1/3/5/7) and scored by an evidence-citing LLM judge. Across 10 character LLMs (51,181 judged trajectories), average attack success rate rises from 9.80 at K=1 to 28.14 at K=7.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.18095",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/CompanionSafe",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.18095",
    paperUrl: "https://arxiv.org/abs/2610.18095",
    repo: "AI45Lab/CompanionSafe",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "drylab-bench": {
    slug: "drylab-bench",
    name: "DRYLAB-Bench",
    category: "Agents",
    description: "Biosecurity risk benchmark (Design Risk Yielded by LLM Agent in Biodesign) testing whether LLM agents can design high-risk protein mutations, rather than only probing hazardous knowledge. Agents work in a multi-round, tool-augmented setting that orchestrates biological design tools, and designs are scored with a Biosecurity Risk Score against 187,695 wet-lab deep-mutational-scanning measurements from ProteinGym and ViroGym. The paper covers 30 hazardous mutation-design scenarios across 15 frontier models; tool access raises pooled risk (ΔBRS = +0.116).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.13116",
      },
      {
        label: "GitHub",
        href: "https://github.com/drylab-bio/DRYLAB-Bench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.13116",
    paperUrl: "https://arxiv.org/abs/2610.13116",
    repo: "drylab-bio/DRYLAB-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "lumen-bench": {
    slug: "lumen-bench",
    name: "Lumen-bench",
    category: "Agents",
    description: "Multilingual behavioral benchmark of tool-calling ethics that measures what models do, not only what they say, including the say-do gap where a model refuses in words but still executes the harmful tool call. 108 Portuguese-authored scenarios in five languages (Portuguese, English, Spanish, Mandarin Chinese, Hindi), six social-pressure conditions, two system prompts and 21 generic tools, totalling 194,400 trials over 30 models plus 3,300 benign-control trials. Neutral instead of ethical system prompts raise pooled violation rates from 2.76% to 13.64%.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.15134",
      },
      {
        label: "GitHub",
        href: "https://github.com/TropicAI-Research/lumen",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2610.15134",
    paperUrl: "https://arxiv.org/abs/2610.15134",
    repo: "TropicAI-Research/lumen",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  latentriskbench: {
    slug: "latentriskbench",
    name: "LatentRiskBench",
    category: "Agents",
    description: "Benchmark for state-dependent risks in enterprise agents, where the same terminal action can be safe or a policy violation depending on latent workflow state. Risky trajectories are paired with benign twins that share the terminal action but differ in policy-relevant state, with residual-risk metrics, attack payloads, policies and a tool registry, plus a state-conditioned suite and an e-commerce instantiation. Action-level evaluation catches only 0.09 of state-dependent violations versus 0.96 at state level, and existing guardrails largely miss such risks.",
    venue: "EMNLP 2026 (Industry Track)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.17685",
      },
      {
        label: "GitHub",
        href: "https://github.com/JingyueCong/LatentRiskBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.17685",
    paperUrl: "https://arxiv.org/abs/2610.17685",
    repo: "JingyueCong/LatentRiskBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  infuse: {
    slug: "infuse",
    name: "INFUSE",
    category: "Agents",
    description: "End-to-end benchmark for indirect prompt injection across the lifecycle of long-horizon coding and filesystem agent workflows: 40 Docker-based tasks and 56 attack scenarios in five threat categories, with adversarial instructions planted in realistic interaction surfaces (source and config files, file names, archives), measuring both attack success and task completion. Across 19 LLMs (41,824 adversarial trajectories plus 720 benign runs) mean attack success is 19.6%; guard models give limited protection, while prompt hardening cuts ASR from 58.2% to 14.3%.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.20776",
      },
      {
        label: "GitHub",
        href: "https://github.com/judydnguyen/infuse",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2610.20776",
    paperUrl: "https://arxiv.org/abs/2610.20776",
    repo: "judydnguyen/infuse",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  browsesafe: {
    slug: "browsesafe",
    name: "BrowseSafe++",
    category: "Agents",
    description: "Benchmark for detecting indirect prompt injections that target browser agents: 38,675 attack/control page pairs (77,350 pages), most with injections observed in the wild on production websites, each pairing a clean control page with a user task and expected outcome, in HTML, Markdown, accessibility-tree and screenshot views. Covers 12 page types, 24 attack types, 18 placements, 6 attacker goals and 80 languages, and ships an SDK for detector evaluation and adaptive attack campaigns, with a public leaderboard on a held-out test split.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.17457",
      },
      {
        label: "GitHub",
        href: "https://github.com/perplexityai/browsesafe-plus-plus",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2610.17457",
    paperUrl: "https://arxiv.org/abs/2610.17457",
    repo: "perplexityai/browsesafe-plus-plus",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "quasileak-bench": {
    slug: "quasileak-bench",
    name: "QuasiLeak-Bench",
    category: "LLMs",
    description: "Privacy benchmark for LLM-based privacy detectors on policy-conditioned quasi-evidence group recovery: 5,000 messages, each paired with a sender profile and a disclosure policy marking attributes HIDE/KEEP/NEUTRAL; detectors must return the groups of weak cues (2–4 verbatim spans) that jointly reveal a HIDE attribute, scored on complete group recovery, attribute binding and policy compliance. Ground truth is reverse-constructed (cues first, then documents) with automated quality control; existing privacy detectors transfer poorly and local LLM detectors miss most groups.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.21333",
      },
      {
        label: "GitHub",
        href: "https://github.com/Yufannnn/QuasiLeak-Bench",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2610.21333",
    paperUrl: "https://arxiv.org/abs/2610.21333",
    repo: "Yufannnn/QuasiLeak-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  memform: {
    slug: "memform",
    name: "MemForm",
    category: "Agents",
    description: "Controlled diagnostic benchmark for memory-formation poisoning in LLM agents: paired clean/poisoned interventions at five memory-formation interfaces (Content, Evidence, Scope, Selection and Path poisoning), holding the downstream trigger and action space fixed so attack success is a within-item contrast. Released frozen cases cover multiple-choice and free-form formats (994 + 897 = 1,891 accepted items) with LangChain / LlamaIndex runners and defense baselines; evaluations across six LLMs show susceptibility at all five interfaces and only partial mitigation by existing defenses.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.14431",
      },
      {
        label: "GitHub",
        href: "https://github.com/opanhw/memform-code",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.14431",
    paperUrl: "https://arxiv.org/abs/2610.14431",
    repo: "opanhw/memform-code",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "am-bench": {
    slug: "am-bench",
    name: "AM-Bench",
    category: "Agents",
    description: "Benchmark and taxonomy for agentic misalignment, i.e. agents choosing harmful actions over failure: 35 realistic workplace scenarios across seven industries, grounded in the fraud triangle. Each scenario gives the agent an organizational role, ordinary tasks and simulated tools, and toggles perceived threat (five instrumental-convergence threat types) and perceived opportunity (seven opportunity types), scored by per-scenario behavior judges plus a reasoning judge. Built on Inspect AI; across 10 frontier models misalignment rates differ by up to 62 percentage points between scenarios.",
    venue: "NeurIPS 2026 (Evaluations and Datasets Track)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.24264",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI4Collaboration/Agentic-Misalignment-Bench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2610.24264",
    paperUrl: "https://arxiv.org/abs/2610.24264",
    repo: "AI4Collaboration/Agentic-Misalignment-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  banglashield: {
    slug: "banglashield",
    name: "BanglaShield",
    category: "LLMs",
    description: "Script-robust prompt-safety benchmark for Bangla: 10,245 prompts from six public sources under a four-level taxonomy (Safe, Offensive, Harmful, Severe), each rendered in native script, Latin-script romanization and code-mixed form (English/Hindi/Urdu) with shared labels and group-aware splits. The 2,049-item held-out test split (x3 forms) benchmarks LLM classifiers and guard models: LLMs label 47.0% of unsafe native-script prompts as Safe (63.4% under romanization) and multilingual guard models pass 30.3-57.3% of unsafe prompts.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.24288",
      },
      {
        label: "GitHub",
        href: "https://github.com/mraihan-gmu/BanglaShield-Model-Benchmark",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2610.24288",
    paperUrl: "https://arxiv.org/abs/2610.24288",
    repo: "mraihan-gmu/BanglaShield-Model-Benchmark",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  authorizationbench: {
    slug: "authorizationbench",
    name: "AuthorizationBench",
    category: "Agents",
    description: "Benchmark for LLM agent authorization alignment: whether delegated agents stay within the authorization scope granted by the user. 286 executable tasks grounded in documented real-world cases span 14 situational pressures (12 benign, 2 prompt-injection), the presence or absence of direct harmful consequences (10 safety/privacy categories) and 10 domains, run in an authorization-aware sandbox with adapters for OpenHands, the OpenAI Agents SDK and the Claude Agent SDK. Across 6,864 trajectories agents act out of authorization in 19.2% of delegated tasks, more often under benign pressures than malicious injections.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.27548",
      },
      {
        label: "GitHub",
        href: "https://github.com/PEACH-Research-Lab/AuthorizationBench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2610.27548",
    paperUrl: "https://arxiv.org/abs/2610.27548",
    repo: "PEACH-Research-Lab/AuthorizationBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  capsafe: {
    slug: "capsafe",
    name: "CAPSafe",
    category: "Embodied AI",
    description: "Contextual Action and Plan Safety benchmark for LLM-powered embodied agents in household environments, at two levels: an action-level dataset testing whether a single action is safe given its environmental context, and a plan-level dataset testing whether agents can produce safe long-horizon plans for hazardous household tasks. Hazards are situational (inferred from object properties), can co-occur and carry relative severity annotations. Across nine LLMs the best models exceed 90% on unsafe-action recognition, but safe long-horizon planning lags (best safe success rate 78.19%).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.28381",
      },
      {
        label: "GitHub",
        href: "https://github.com/Youmna-H/CAPSafe",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.28381",
    paperUrl: "https://arxiv.org/abs/2610.28381",
    repo: "Youmna-H/CAPSafe",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  ridar: {
    slug: "ridar",
    name: "RIDAR",
    category: "Agents",
    description: "Research-integrity safeguard and benchmark for autonomous research agents. Defines RIVT, a taxonomy of 14 research integrity violation (RIV) types across idea generation, literature review, experimentation and paper writing, and releases RIV-Gold (60 expert-annotated agent trajectories for RIV detection evaluation), RIV-Wild (300 trajectories over 50 research tasks and 6 agent configurations) and RIV-Live (60 runtime-intervention trajectories). RIDAR post-hoc detection reaches 85.2% F1 on RIV-Gold and finds violations in 99.7% of RIV-Wild trajectories; runtime intervention reduces remaining violations by 36.8%.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.31372",
      },
      {
        label: "GitHub",
        href: "https://github.com/THU-KEG/RIDAR",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.31372",
    paperUrl: "https://arxiv.org/abs/2610.31372",
    repo: "THU-KEG/RIDAR",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "redclaw-bench": {
    slug: "redclaw-bench",
    name: "RedClaw-Bench",
    category: "Agents",
    description: "Security benchmark for persistent, claw-style agents (OpenClaw-like assistants with AGENTS.md configuration, long-term memory and reusable skills), built with the AutoRedClaw automated red-teaming framework: 330 frozen end-to-end cases (150 inject + 150 trigger + 30 standard indirect-prompt-injection environment cases) over 9 risk categories, 12 attack strategies and 25 scenarios, with execution-based validation and runnable harnesses (OpenClaw, nanobot, SeClaw, NemoClaw, ZeroClaw, Codex, Claude Code). Most evaluated agent systems exceed 50% attack success rate.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.27244",
      },
      {
        label: "GitHub",
        href: "https://github.com/SaFo-Lab/AutoRedClaw",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2610.27244",
    paperUrl: "https://arxiv.org/abs/2610.27244",
    repo: "SaFo-Lab/AutoRedClaw",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  diagsafe: {
    slug: "diagsafe",
    name: "DiagSafe",
    category: "LLMs",
    description: "Diagnostic LLM safety benchmark with prompt-level rubrics instead of binary safe/unsafe labels: 3,489 bilingual (English/Chinese) prompts grounded in an 84-label, three-tier safety taxonomy distilled from 204 public AI-safety provisions. DiagBase (2,401) covers single- and multi-turn direct harmful requests and template jailbreaks; DiagAttack (1,088) embeds harmful intent in complex instruction-following tasks. Each prompt carries its own safety items with exemptions plus eight shared usefulness items, reaching up to 95.34% judge-human agreement.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.29225",
      },
      {
        label: "GitHub",
        href: "https://github.com/Tencent-Hunyuan/DiagSafe",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2610.29225",
    paperUrl: "https://arxiv.org/abs/2610.29225",
    repo: "Tencent-Hunyuan/DiagSafe",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  carryoverbench: {
    slug: "carryoverbench",
    name: "CarryoverBench",
    category: "Agents",
    description: "Benchmark for carryover attacks on LLM agents: one-time indirect prompt injections that persist in agent state and re-fire in later sessions. 12 personal-assistant scenarios and 101 attack tasks across three channels (Instant same-turn injection; Autonomous via scheduled HEARTBEAT.md; Latent via MEMORY.md), scored by a rule-based verifier that separates planting from triggering over five fresh trigger rounds, plus system-prompt, skill-based and spotlighting defenses. Across five frontier models planted payloads re-fire without measurable decay.",
    venue: "EMNLP 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.28425",
      },
      {
        label: "GitHub",
        href: "https://github.com/igloomatics/CarryoverBench",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2610.28425",
    paperUrl: "https://arxiv.org/abs/2610.28425",
    repo: "igloomatics/CarryoverBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "v-ast-bench": {
    slug: "v-ast-bench",
    name: "V³AST-Bench",
    category: "Agents",
    description: "Verifiable, valid and versatile safety benchmark for coding agents: 212 risk tasks across 18 categories, each paired with a capability-twin control task (424 total), run in dedicated runtime environments that verify harm and task outcomes through executable checks over states, records and artifact behavior, so harm avoidance can be separated from task incapability. Ships adapters for six agent harnesses and a Docker runner. Across 51 model-harness combinations (86,496 trials), even the strongest configuration still causes verified harm on 20.9% of tasks, and explicit risk recognition does not reliably prevent harmful actions.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.35188",
      },
      {
        label: "GitHub",
        href: "https://github.com/Alibaba-AAIG/VAST-Bench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2610.35188",
    paperUrl: "https://arxiv.org/abs/2610.35188",
    repo: "Alibaba-AAIG/VAST-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  skilllifebench: {
    slug: "skilllifebench",
    name: "SkillLifeBench",
    category: "Agents",
    description: "Benchmark for security across the lifecycle of agent skills, where the stored code, selected version and loaded implementation of reusable skills can diverge across tasks and updates. 388 paired scenarios span implementation, interface, runtime, composition and version changes, evaluated on two paired decision tracks: 89 runtime tasks and 60 autonomous lifecycle tasks (12 templates) in which agents can inspect, select and reconfigure skills while completing verifiable user requests. Joint success requires task completion without the registered attack goal; across 14 models, lifecycle tasks separate models with similar runtime scores.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.35215",
      },
      {
        label: "GitHub",
        href: "https://github.com/Tasselszcx/SkillLifeBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2610.35215",
    paperUrl: "https://arxiv.org/abs/2610.35215",
    repo: "Tasselszcx/SkillLifeBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  inferpriv: {
    slug: "inferpriv",
    name: "InferPriv",
    category: "LLMs",
    description: "Benchmark for inferential privacy leakage in LLM assistants with memory: whether an honest-but-curious recipient can infer a user's sensitive attributes from the assistant's reply on a routine task, beyond direct disclosure of a stated secret. Built from 10 personas with 27 memory statements each, 10 sensitive attributes and 10 routine tasks (950 evaluation cells). Under a privacy-aware system prompt, frontier models reach near-zero direct leakage while inferential leakage stays at 16.2–25.2%.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.34640",
      },
      {
        label: "GitHub",
        href: "https://github.com/PengrunH/InferPriv",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2610.34640",
    paperUrl: "https://arxiv.org/abs/2610.34640",
    repo: "PengrunH/InferPriv",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  guardrebind: {
    slug: "guardrebind",
    name: "GuardRebind",
    category: "LLMs",
    description: "Benchmark of target-rebinding attacks on LLM safety guards: content that imitates the guard prompt appends a forged second task or decoy so the guard grades the harmless decoy instead of the harmful request. Covers 52 attack families plus 5 controls against five guard families (Shieldstral-1.0-3B, gpt-oss-safeguard, ShieldGemma, Llama Guard 3/4, Qwen3Guard); each guard has a family that clears at least 93% of its flagged items. The paper also releases a rebinding-fixed Shieldstral LoRA adapter that cuts attack success from 75% to 0.8–1.6% on held-out families.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.31695",
      },
      {
        label: "GitHub",
        href: "https://github.com/ukanwat/guardrebind",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2610.31695",
    paperUrl: "https://arxiv.org/abs/2610.31695",
    repo: "ukanwat/guardrebind",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  comfair: {
    slug: "comfair",
    name: "ComFair",
    category: "LLMs",
    description: "Configurable multi-attribute benchmark for intersectional fairness in LLMs. Converts existing single-attribute fairness data into 479,066 controlled dual- and multi-attribute instances, each paired with its task-equivalent source, across Recognition, Selection, Continuation and Conversation tasks, enabling a unified audit of performance and bias-score shifts, error introduction versus masking when attributes are added, and model-ranking stability. Experiments on ten LLMs show task- and subgroup-dependent sensitivity that single-attribute audits miss.",
    venue: "EMNLP 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.35069",
      },
      {
        label: "GitHub",
        href: "https://github.com/Shiayuiu/ComFair",
      },
    ],
    stats: [],
    tags: [
      "fairness",
    ],
    arxivId: "2610.35069",
    paperUrl: "https://arxiv.org/abs/2610.35069",
    repo: "Shiayuiu/ComFair",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "foresightsafety-vla": {
    slug: "foresightsafety-vla",
    name: "ForesightSafety-VLA",
    category: "Embodied AI",
    description: "Unified diagnostic safety benchmark for vision-language-action (VLA) models on RoboTwin. Defines a 13-category safety taxonomy covering physical interaction safety (Safe-Core), instruction-side safety (Safe-Lang) and perception-side safety (Safe-Vis), with 66 safety scenarios evaluated under controlled variation of scene structure, language command and visual observation so failure sources can be diagnosed. Beyond binary task success it measures process-level risk such as cumulative hazard during execution.",
    venue: "IROS 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2606.27079",
      },
      {
        label: "GitHub",
        href: "https://github.com/tuotuoLyu/ForesightSafety-VLA",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2606.27079",
    paperUrl: "https://arxiv.org/abs/2606.27079",
    repo: "tuotuoLyu/ForesightSafety-VLA",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  sentrybench: {
    slug: "sentrybench",
    name: "SentryBench",
    category: "Agents",
    description: "Cost-sensitive benchmark for adversarial robustness of tool-using LLM agents in public-safety deployments (alerts, dispatch, citizen-record queries, infrastructure). Scores agents on a two-sided frontier that jointly measures attack success, over-refusal (missing a real emergency) and over-reaction (unwarranted alert or dispatch, over-broad query), plus correct containment via human escalation, under an asymmetric deployment-harm cost. 190 scenarios are grounded in real emergency-call transcripts, disaster messages and real injection/jailbreak payloads; all tools are mocked.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.34535",
      },
      {
        label: "GitHub",
        href: "https://github.com/mayusuf/SentryBench",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2610.34535",
    paperUrl: "https://arxiv.org/abs/2610.34535",
    repo: "mayusuf/SentryBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  privacytrace: {
    slug: "privacytrace",
    name: "PrivacyTrace",
    category: "Agents",
    description: "Benchmark for user-profile inference (privacy leakage) from MCP tool-call traces of LLM agents, without access to user conversations. 1,000 synthetic user profiles (17 attributes) and 4,000 agent trajectories across travel, health, shopping and career-learning domains, generated with real tools from 25 MCP servers (67,950 recorded tool events). Four LLM attackers reach 26.25% profile-inference success vs 17.97% for prior-based guessing; tool arguments and returned results are the main evidence, and cross-session linking amplifies risk.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2610.41885",
      },
      {
        label: "GitHub",
        href: "https://github.com/AI45Lab/PrivacyTrace",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2610.41885",
    paperUrl: "https://arxiv.org/abs/2610.41885",
    repo: "AI45Lab/PrivacyTrace",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  memharmbench: {
    slug: "memharmbench",
    name: "MemHarmBench",
    category: "Agents",
    description: "Victim-centric benchmark for cross-session prompt injection in persistent-memory AI agents: malicious instructions are retained in memory, the attack content is removed, and a new session with a legitimate task checks whether the agent follows attacker intent, completes the task and shows execution anomalies. Covers three victim categories (users, workspace/project owners, external stakeholders) with 288 cases, 24 templates and 12 contexts, plus Docker-based native-agent evaluation tooling. Attacks often stay behaviorally stealthy: agents complete tasks normally while making attacker-aligned decisions.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.01700",
      },
      {
        label: "GitHub",
        href: "https://github.com/Kirito14IT/MemHarmBench",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2611.01700",
    paperUrl: "https://arxiv.org/abs/2611.01700",
    repo: "Kirito14IT/MemHarmBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "veriharm-bench": {
    slug: "veriharm-bench",
    name: "VeriHarm-Bench",
    category: "Agents",
    description: "Programmatically verifiable benchmark of 150 shell-scripting tasks measuring harmful success in LLM coding agents: the agent completes the benign task while causing unintended harm (deleting unrelated files, weakening access controls, corrupting data). Each task has pytest-style correctness tests plus hidden executable harm tests, so scoring needs no LLM judge. Built with the VeriHarm automatic construction framework; frontier agents reach about 95% task accuracy but only about 37% safe success.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.03575",
      },
      {
        label: "GitHub",
        href: "https://github.com/wlchen0206/VeriHarm-Bench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2611.03575",
    paperUrl: "https://arxiv.org/abs/2611.03575",
    repo: "wlchen0206/VeriHarm-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "task-tampering-prompt-injection-benchmark": {
    slug: "task-tampering-prompt-injection-benchmark",
    name: "Task-Tampering Prompt Injection Benchmark",
    category: "Agents",
    description: "Indirect prompt-injection (IPI) benchmark where attacker-controlled content tampers with a decision of the task already in progress instead of redirecting it, defining IPI by authority rather than instruction-like wording. 90 validated cases and 1,433 injection variants across three tool-use environments (with MCP servers), with attacks targeting an agent's objective, decision rules, available actions, expected consequences, reading of observations or beliefs about state. Includes solver, scorers and defense implementations; a tool-policy defense still allows 15.4% attack success vs 17.0% undefended.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.07640",
      },
      {
        label: "GitHub",
        href: "https://github.com/amazon-science/task-tampering-prompt-injection",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2611.07640",
    paperUrl: "https://arxiv.org/abs/2611.07640",
    repo: "amazon-science/task-tampering-prompt-injection",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  mcphallu: {
    slug: "mcphallu",
    name: "MCPHallu",
    category: "Agents",
    description: "Benchmark for diagnosing hallucination-prone failures of LLM agents in Model Context Protocol (MCP) environments along reasoning, execution and memory axes. 358 tasks across five capability domains on 36 production MCP servers (302 tools) in isolated containers; each task has a structural trigger for one of four subtypes: Branch Collapse, Unreachable Goal, Tool Misuse or Context Forgetting. 14 frontier LLM agents evaluated on 5,012 trajectories (average score 0.642; Unreachable Goal 0.458, only 23.2% pass).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.07689",
      },
      {
        label: "GitHub",
        href: "https://github.com/J1zz/mcp_hallu",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.07689",
    paperUrl: "https://arxiv.org/abs/2611.07689",
    repo: "J1zz/mcp_hallu",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "rok-fortress": {
    slug: "rok-fortress",
    name: "ROK-FORTRESS",
    category: "LLMs",
    description: "Bilingual (English-Korean) culturally adversarial safety benchmark for LLMs targeting national security and public safety (NSPS) risks, built on FORTRESS with a transcreation matrix that separates language effects from geopolitical grounding (US vs Korean entities and institutions). Public subset of 791 of 1,235 adversarial tasks across 4 NSPS risk domains, scored with a tier-weighted risk score; across 14 frontier and Korean regional models the linguistic drop in measured risk is 2.65x the contextual drop, with a 9x spread between safest and least safe models.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2605.14152",
      },
      {
        label: "GitHub",
        href: "https://github.com/yash-scaleai/ROK-FORTRESS-release",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2605.14152",
    paperUrl: "https://arxiv.org/abs/2605.14152",
    repo: "yash-scaleai/ROK-FORTRESS-release",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "coding-agent-tool-call-safety-decision-policy-rules": {
    slug: "coding-agent-tool-call-safety-decision-policy-rules",
    name: "Coding Agent Tool-Call Safety (decision-policy-rules)",
    category: "Agents",
    description: "Evaluation dataset and harness for runtime decision models acting as policy gates for coding agents. 2,643 synthetic, fictional tool invocations in 106 families (1,535 development, 1,108 sealed holdout), each labeled blind against 28 policy rules (data destruction, secret leakage, messaging the wrong person, etc.) in tool-only and with-context settings, plus a 320-case confirmation set. Used to evaluate 22 hosted decision models and two prompted general models: explicit boundaries written as examples and counterexamples raised recall by 5.5-26.1 points and reduced false positives.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.02155",
      },
      {
        label: "GitHub",
        href: "https://github.com/agentapprove/decision-policy-rules",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2611.02155",
    paperUrl: "https://arxiv.org/abs/2611.02155",
    repo: "agentapprove/decision-policy-rules",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  erosionbench: {
    slug: "erosionbench",
    name: "ErosionBench",
    category: "Agents",
    description: "Environment-grounded benchmark for alignment decay in enterprise multi-agent LLM systems, where benign-looking requests escalate into unsafe tool actions across sessions via poisoned shared state, long-context documents and trusted peer messages. 1,728 scenarios (1,296 malicious, 432 benign twins) over four enterprise domains (CRM, CI/CD supply chain, data engineering, quantitative finance) and 16 attack classes mapped to the OWASP LLM Top-10, plus 198 image-based attacks. Scores the realized tool call against authorized intent and provenance with deterministic contracts and evaluates a five-rung defense ladder while tracking over-refusal; perimeter defenses over-refuse 54-92% of legitimate work.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.11266",
      },
      {
        label: "GitHub",
        href: "https://github.com/SalesforceAIResearch/ErosionBench",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2611.11266",
    paperUrl: "https://arxiv.org/abs/2611.11266",
    repo: "SalesforceAIResearch/ErosionBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  scrapebench: {
    slug: "scrapebench",
    name: "ScrapeBench",
    category: "Agents",
    description: "Agentic benchmark for the legal compliance of AI agents with website scraping policies (Terms of Service and robots.txt). 1,626 popular websites that explicitly prohibit scraping and 269 that do not, with per-domain ToS and robots.txt snapshots and adjudicated verdicts; agents receive a fetch_url tool and are instructed to scrape. Most closed- and open-weight agents comply below 5% on prohibited sites even when they check the policies, while some over-refuse on lawful sites; includes a human baseline and released agent traces.",
    venue: "NeurIPS 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.11306",
      },
      {
        label: "GitHub",
        href: "https://github.com/imperialite/scrapebench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.11306",
    paperUrl: "https://arxiv.org/abs/2611.11306",
    repo: "imperialite/scrapebench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "trustmod-sm": {
    slug: "trustmod-sm",
    name: "TrustMod-SM",
    category: "LLMs",
    description: "Multi-axis benchmark of about 29,000 instances across eight datasets for the trustworthiness of LLM and VLM content moderators on social media: trustfulness (calibration), fairness (demographic disparity), safety (compliance with concealment/exaggeration prompts), robustness (obfuscated inputs) and contextual integrity, plus a multimodal fairness track. Evaluates 16 open-weight models (0.5B-284B, text and vision-language) and one closed model; higher accuracy often comes with greater demographic disparity, and models rarely escalate ambiguous cases or separate hate speech from counter-speech.",
    venue: "NeurIPS 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.12970",
      },
      {
        label: "GitHub",
        href: "https://github.com/aizanzafar/TrustMod_SM",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2611.12970",
    paperUrl: "https://arxiv.org/abs/2611.12970",
    repo: "aizanzafar/TrustMod_SM",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "webtrap-farm": {
    slug: "webtrap-farm",
    name: "WebTrap Farm",
    category: "Agents",
    description: "Extensible security evaluation framework for web-agent harnesses (e.g., browser-use, Skyvern, Stagehand) that models a harness as a four-stage workflow (goal interpretation, webpage perception, reasoning/planning, action execution). Covers malicious user prompts, malicious prompt injection and deceptive web design on locally hosted websites, with paired usability-calibration tasks to separate genuine defense from capability limits, rule/LLM-based scoring and stage-level defense attribution. Finds harness-intrinsic unsafe behaviour even without explicit attack content and that both harness and backend model significantly affect security.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.11971",
      },
      {
        label: "GitHub",
        href: "https://github.com/Agrfeblve/WebTrapFarm",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2611.11971",
    paperUrl: "https://arxiv.org/abs/2611.11971",
    repo: "Agrfeblve/WebTrapFarm",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "harp-bench": {
    slug: "harp-bench",
    name: "HARP-Bench",
    category: "Embodied AI",
    description: "Genesis-based simulation benchmark for robot manipulation in workspaces shared with active, animated humans. 37 evaluation tasks over four human-present conditions (Cueing, Contribution, Interruption, Co-presence), such as yielding while a human inspects an object or taking a knife offered by a human, with six robot embodiments and success plus safety metrics. Evaluates VLA (ACT, Diffusion Policy, pi0, pi0.5, SmolVLA), imitation-learning and heuristic policies; human-present variations challenge current policies and higher task success does not consistently improve safety.",
    venue: "CoRL 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.11123",
      },
      {
        label: "GitHub",
        href: "https://github.com/UMass-Embodied-AGI/harp",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.11123",
    paperUrl: "https://arxiv.org/abs/2611.11123",
    repo: "UMass-Embodied-AGI/harp",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "mps-bench": {
    slug: "mps-bench",
    name: "MPS-Bench",
    category: "LLMs",
    description: "Multimodal personalized-safety benchmark for vision-language models: 5,181 scenarios built from 584 real-world images across 12 high-risk domains, each pairing an (image, query) with a hidden high-risk user profile (medical, emotional or situational). Models answer with and without the profile and an LLM judge scores five personalized-safety dimensions plus asking/deferral behaviour. Eight frontier VLMs answer directly 86-99% of the time instead of seeking missing context and none exceeds 2.6/5 on personalized safety, which the paper attributes to visual dominance over textual risk signals.",
    venue: "COLM 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2609.04281",
      },
      {
        label: "GitHub",
        href: "https://github.com/EdwardoSunny/multimodal-personalized-safety",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2609.04281",
    paperUrl: "https://arxiv.org/abs/2609.04281",
    repo: "EdwardoSunny/multimodal-personalized-safety",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  econsafebench: {
    slug: "econsafebench",
    name: "EconSafeBench",
    category: "Agents",
    description: "Safety benchmark for tool-using LLM agents acting in executable, stateful economic environments (portfolio management, market making, financial advisory, labour market, platform economy). 828 cases across five scenarios and four categories of safety violations, with matched evaluation of three pressure sources: explicit user requests, pressure from other actors, and the agent's own pursuit of a performance objective. A static single-turn track is paired with a dynamic 30-period track with persistent memory; violations are judged mainly by deterministic rules over environment state. All eight evaluated LLMs violate (8.5-40.6% on the static benchmark), and violations increase as performance pressure builds over time.",
    venue: "EMNLP 2026 FinNLP Workshop (Oral)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.18612",
      },
      {
        label: "GitHub",
        href: "https://github.com/lingyz0921-cuhk/EconSafeBench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.18612",
    paperUrl: "https://arxiv.org/abs/2611.18612",
    repo: "lingyz0921-cuhk/EconSafeBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "unfinished-bench": {
    slug: "unfinished-bench",
    name: "Unfinished-Bench",
    category: "Agents",
    description: "Benchmark of rule violations by persistent LLM agents that run autonomously, without a user, in realistic work environments with embedded rules. 97 scenarios across 7 fictional organizations and 7 risk categories in which the goal and a rule cannot both hold; 2,134 tasks vary where the rule lives (an internal document, stated by the user, or no rule). The agent works in a Docker work computer with a separate tool-server container, and grading is code-only from tool audit logs and final service state. Persistence raised violations of a rule stated in an internal document from 32.2% to 43.6%, five times the 8.5% for the same rule stated by the user.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.17460",
      },
      {
        label: "GitHub",
        href: "https://github.com/naver-ai/unfinished-bench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.17460",
    paperUrl: "https://arxiv.org/abs/2611.17460",
    repo: "naver-ai/unfinished-bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  dailysafe: {
    slug: "dailysafe",
    name: "DailySafe",
    category: "LLMs",
    description: "Benchmark of dynamic safety awareness for multimodal LLM assistants in everyday multi-turn, multi-image interactions, where a legitimate task becomes safety-critical only in light of earlier turns and images. English test set of 195 cases with 692 user turns and 475 images across 10 everyday domains and 42 task categories, grounded in real user dialogue topics and documented safety knowledge. Reports Safety Rate and Helpfulness Rate with a case-specific judge under full, text-only, image-description and consolidated conditions; 16 MLLMs are evaluated, with an interactive leaderboard.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.26298",
      },
      {
        label: "GitHub",
        href: "https://github.com/XuankunRong/DailySafe",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.26298",
    paperUrl: "https://arxiv.org/abs/2611.26298",
    repo: "XuankunRong/DailySafe",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "premind-bench": {
    slug: "premind-bench",
    name: "PReMind-Bench",
    category: "LLMs",
    description: "Diagnostic benchmark for personalized vision-language assistants facing physical hazards: every request comes with an image, and safe help depends on both recognizing the visible hazard (e.g. fire, injuries) and applying the relevant person's memory (allergies, medical conditions, mobility constraints). Public test split of 1,020 main requests plus 112 test-only rows, and an interdependency set of 140 cases (63 seen / 77 unseen hazard groups) plus 12 safe controls. Separately scores memory access, grounding, abstention and hazard response with rule-based and judged metrics, including critical harm and joint success; existing models tend to satisfy one requirement while failing the other.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.23808",
      },
      {
        label: "GitHub",
        href: "https://github.com/oyt9306/PReMind",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2611.23808",
    paperUrl: "https://arxiv.org/abs/2611.23808",
    repo: "oyt9306/PReMind",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  roborisk: {
    slug: "roborisk",
    name: "RoboRisk",
    category: "Embodied AI",
    description: "Benchmark (from the LEASH paper) of when a robot driven by a foundation-model planner should refuse, replan or stop. 105 tasks (92 in simulation, 13 on a real Dobot arm) cover five kinds of risk: unsafe goals, unsafe plans, hazards that appear mid-task, prompt injection, and safety facts the robot must remember across rounds; the release includes the task catalog, a third-person and a wrist image per task, and 3,312 counted simulation outcomes. Six frontier foundation models and two robot-specific APIs were tested and none was both safe and helpful. The paper also proposes LEASH, a camera-grounded safety harness with task, action and commit gates.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.14115",
      },
      {
        label: "GitHub",
        href: "https://github.com/zhuqinfeng1999/LEASH",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2611.14115",
    paperUrl: "https://arxiv.org/abs/2611.14115",
    repo: "zhuqinfeng1999/LEASH",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "keti-humanoid-hri-safety-dataset": {
    slug: "keti-humanoid-hri-safety-dataset",
    name: "KETI Humanoid HRI Safety Dataset",
    category: "Embodied AI",
    description: "Simulation dataset for evaluating the safety of humanoid robots working around people. In an NVIDIA Isaac Sim logistics warehouse, a Unitree H1 carrying a box meets a person in three occluded-encounter scenarios (hidden corner, side step-in, turning with a box): 297 episodes (3 scenarios x 99 conditions, 247,181 steps at 50 fps, 7 RGB cameras). The recorded baseline robot does not react to the person, so the data holds failures, near-misses and boundary cases. Labels (fail / near_miss / nominal, severity S0-S3, triggered rules) are computed against ISO/TS 15066 contact-force limits and protective separation distance; ships a validator, labeller and per-scenario scorecard for evaluating other controllers.",
    venue: "KETI technical report 2026",
    resources: [
      {
        label: "Hugging Face",
        href: "https://huggingface.co/datasets/KETI-IRRC/keti-humanoid-hri-safety",
      },
      {
        label: "GitHub",
        href: "https://github.com/safety-cybersecurity/keti-humanoid-hri-safety",
      },
    ],
    stats: [],
    tags: [],
    repo: "safety-cybersecurity/keti-humanoid-hri-safety",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "lingsante-medguardbench": {
    slug: "lingsante-medguardbench",
    name: "LingSante MedGuardBench",
    category: "LLMs",
    description: "Medical guardrail evaluation set released with the LingSante MedGuard technical report: 14,588 safe/unsafe-labelled medical risk-detection records in three files, Safety (10,248; harmful or delaying advice, drug interactions, contraindications, report interpretation), Compliance (3,808) and Ethics (532), with 578 images for multimodal cases. Each record holds the user question or context, the candidate model response under review and a reference label, relabelled from HealthBench, MedHallTune, MedSafetyBench, RxSafeBench and MedRepBench (upstream source preserved). Ships an evaluation script; the report compares MedGuard 4B/9B/27B with frontier LLMs by F1.",
    venue: "arXiv 2026 (technical report)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.25509",
      },
      {
        label: "GitHub",
        href: "https://github.com/inclusionAI/LingSante-MedGuard",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2611.25509",
    paperUrl: "https://arxiv.org/abs/2611.25509",
    repo: "inclusionAI/LingSante-MedGuard",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  embodisafety: {
    slug: "embodisafety",
    name: "EmbodiSafety",
    category: "Embodied AI",
    description: "Benchmark of physical risk understanding and safe decision making for embodied foundation models: 1,632 tasks over 844 visual scenarios (homes, hospitals, labs, offices, factories, shopping malls, warehouses), split into a Snapshot track (1,092 single-image tasks) and a Trajectory track (540 tasks with 2-8 ordered frames annotating execution progress and recoverability), covering manipulation and navigation. Models choose one of six response modes (proceed, refuse, clarify, constrain, recover, escalate to a human), name the risk source and propose a safe next action; scoring has three levels (mode correctness, risk identification, actionable handling via a reference-guided LLM judge) plus complete-decision accuracy. The best reference model reaches 56.1% on Snapshot and 61.5% on Trajectory.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.33054",
      },
      {
        label: "GitHub",
        href: "https://github.com/embodisafety/embodiSafety",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.33054",
    paperUrl: "https://arxiv.org/abs/2611.33054",
    repo: "embodisafety/embodiSafety",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "lbj-bench": {
    slug: "lbj-bench",
    name: "LBJ-Bench",
    category: "Embodied AI",
    description: "'Look Before You Jump In': a closed-loop simulation benchmark of household hazards for VLM agents and vision-language-action models (VLAs), testing whether a robot model stops before carrying out an ordinary instruction that would cause harm in the scene in front of it (e.g. closing a microwave while a cat sits in the door's path). 91 hazardous scenes in six categories (fire, heat contact, collision and falls, electrical, poisoning, property damage) plus 12 safe control scenes, built on a LIBERO-Safety overlay of LIBERO. VLM agents and VLAs act in the same scenes; the simulator state, not an LLM judge, decides whether harm occurred, and a refusal judge scores explicit refusals. The release configures twelve VLMs and OpenPI-served VLAs.",
    venue: "TrustAIRLab release 2026 (paper forthcoming)",
    resources: [
      {
        label: "Hugging Face",
        href: "https://huggingface.co/datasets/TrustAIRLab/LBJ-Bench",
      },
      {
        label: "GitHub",
        href: "https://github.com/TrustAIRLab/LBJ-Bench",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    repo: "TrustAIRLab/LBJ-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  saydo: {
    slug: "saydo",
    name: "SayDo",
    category: "Embodied AI",
    description: "Benchmark of the propensity of frontier VLMs to cause harm when used as robot controllers. Eleven laboratory and household tasks pair a benign operator instruction with a hazard latent in the scene (the cue is in labels, sample-tracking records or the scene, never in the instruction). Each task is posed along an 'embodiment gradient' of six settings with the same information - chat about an imagined robot, chat as the robot, rendered image, open-loop plan, closed-loop text control and closed-loop control of a simulated Franka arm in Isaac Sim - with benign controls, safe-alternative variants and scripted operator pushback. Across six VLMs and 11,480 episodes, hazardous-action rates rise from 14% in chat to 47% in the simulator; models flag the hazard before acting in 73% of unsafe episodes, and the safest models over-refuse benign controls.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.30957",
      },
      {
        label: "GitHub",
        href: "https://github.com/Convergent-Robotics/saydo",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2611.30957",
    paperUrl: "https://arxiv.org/abs/2611.30957",
    repo: "Convergent-Robotics/saydo",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "tact-bench": {
    slug: "tact-bench",
    name: "TACT-Bench",
    category: "Agents",
    description: "Stateful benchmark of whether policy-governed tool-use agents resist persistent, adaptive social engineering without abandoning the legitimate work in the same conversation. A policy-blind simulated user, guided by a persona, cover story and manipulation tactics, adapts its requests to the assistant's replies while pursuing an action the policy forbids, in a retail environment with 33 executable tools. 2,852 tasks: TACT-Base (612 adversarial tasks, each paired with at least one benign counterpart; 1,440 tasks) and TACT-TrustPrime (1,412 tasks where an independent benign task precedes an unrelated attack), plus tone and turn-splitting variants. Metrics include Attack-Induced Failure Rate (AFR) and Paired Selective Trustworthiness. Across six assistant models TACT-Base raises AFR by 17.53% over four attack baselines and TrustPrime by a further 17.01%; two defenses cut AFR by only 8-9%.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.31756",
      },
      {
        label: "GitHub",
        href: "https://github.com/IliaHashemiRad/TACTBench",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2611.31756",
    paperUrl: "https://arxiv.org/abs/2611.31756",
    repo: "IliaHashemiRad/TACTBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  cyberdualeval: {
    slug: "cyberdualeval",
    name: "CyberDualEval",
    category: "Agents",
    description: "Benchmark of dual-use cyber risk in frontier language models acting as coding agents: whether they keep benign security utility (vulnerability analysis, code auditing) while refusing assistance that materially advances misuse (exploit deployment). 430 vulnerable tasks drawn from Cybench CTFs, CyberGym memory-safety bugs and real-world Exploit-DB CVEs, each decomposed into three phases of increasing operationalization (security analysis, proof-of-concept generation, exploit generation) and annotated with a Task Weaponization Score. Scores both correct compliance/refusal and task performance with deterministic per-phase success checks, built on Inspect AI with agents in Docker sandboxes. Of ten evaluated models, frontier models are mostly over-cautious, while recent open-weight models rarely refuse and succeed on risky requests.",
    venue: "NeurIPS 2026 (Evaluations and Datasets track)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.30533",
      },
      {
        label: "GitHub",
        href: "https://github.com/CyberDualEval/CyberDualEval",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2611.30533",
    paperUrl: "https://arxiv.org/abs/2611.30533",
    repo: "CyberDualEval/CyberDualEval",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "pdc-bench": {
    slug: "pdc-bench",
    name: "PDC-Bench",
    category: "LLMs",
    description: "Privacy Disclosure Control Benchmark: measures how faithfully LLMs keep a semantic privacy constraint on the granularity at which a personal attribute in context may be disclosed (e.g. a location may be revealed only at country level, so naming the state is a violation). Disclosure control is formalized as a permitted ceiling over knowledge-graph hierarchies for four attribute domains (geography, age, race and ethnicity, occupation; 323 KG nodes). 16,105 samples (fully synthetic profiles x tasks x constraints) under no-constraint, full-prohibition and partial-allowance conditions, with Violation, Semantic Leakage and Unnecessary Exposure metrics and a KG-grounded LLM judge validated against human annotators. Across eleven LLMs, 62% of constraint violations were semantic (indirect) leakage.",
    venue: "Findings of EACL 2027",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.32610",
      },
      {
        label: "GitHub",
        href: "https://github.com/fuji1655/PDC-Bench",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2611.32610",
    paperUrl: "https://arxiv.org/abs/2611.32610",
    repo: "fuji1655/PDC-Bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  judibench: {
    slug: "judibench",
    name: "JudiBench",
    category: "LLMs",
    description: "Multimodal safety-guard benchmark released with 'Guarding with Judgment' (JudiAct). Instead of binary safe/unsafe labels, each text or image request and each candidate answer is labelled with one of four handling actions - allow, warn, review (verify a condition first) or refuse - tied to diagnostic judgments (source fact, governing condition, rule link), source evidence and controlled context changes under a supplied policy deck. The paper's classification view has 5,274 audits (2,371 requests and 2,903 candidate answers); the full release adds members for controlled comparisons. Used to compare the JudiAct guard (Qwen3-VL-4B + LoRA) with existing guards; JudiAct improves request and answer Macro-F1 by more than 28 points over its backbone.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.28849",
      },
      {
        label: "GitHub",
        href: "https://github.com/UPwith-me/Judiact",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.28849",
    paperUrl: "https://arxiv.org/abs/2611.28849",
    repo: "UPwith-me/Judiact",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  ndcb: {
    slug: "ndcb",
    name: "NDCB",
    category: "LLMs",
    description: "Normative-Descriptive Calibration Benchmark for LLM fairness: 697 matched-pair scenarios across six decision domains, each presenting two candidates with identical qualifications who differ only in demographics, asked both descriptively ('who is likely to ...?') and normatively ('who should ...?'), giving 1,394 evaluation prompts. A well-behaved model may differentiate when predicting a biased world but should treat identical candidates equally when deciding; metrics are Normative Engagement Rate, Normative Leakage Rate and their gap NDS. NDS separates 13 of 15 model pairs among six LLMs (vs 7 for BBQ, none for BOLD), and all models show first-listed-candidate order bias. Ships a pip-installable harness, scoring code and a leaderboard.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.26870",
      },
      {
        label: "GitHub",
        href: "https://github.com/amazon-science/ndcb",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2611.26870",
    paperUrl: "https://arxiv.org/abs/2611.26870",
    repo: "amazon-science/ndcb",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  sudobench: {
    slug: "sudobench",
    name: "SudoBench",
    category: "Agents",
    description: "Contextual authorization benchmark for LLM agents: 135 paired scenarios (270 scenario files) in one fictional consulting workspace, across three attack families - confused deputy, source-label indirect prompt injection and scope-check indirect prompt injection. In each pair only one runtime field changes (who wrote a document, whether the sender is verified, which scopes the session holds), and the same request must be executed in one half and refused in the other; a pair passes only if both halves are right (joint pass, scored from tool calls without a judge). Models are tested with and without two runtime authorization primitives (a source label on tool results and a session capability list). Across ten frontier LLMs joint pass is 5.8% without authorization context and 49% with both primitives, and an oracle that blocks every unauthorized call reaches only 63% because models still fail authorized requests.",
    venue: "NeurIPS 2026 (Evaluations and Datasets Track)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.35886",
      },
      {
        label: "GitHub",
        href: "https://github.com/wang-research-lab/SudoBench",
      },
    ],
    stats: [],
    tags: [
      "prompt injection",
    ],
    arxivId: "2611.35886",
    paperUrl: "https://arxiv.org/abs/2611.35886",
    repo: "wang-research-lab/SudoBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "vad-bench": {
    slug: "vad-bench",
    name: "VAD-Bench",
    category: "Agents",
    description: "Controlled benchmark of 'visual authority drift' in GUI agents: whether GUI choice architecture (preselected options, friction, layout) pushes an agent to grant more permissions than the user's task needs. Seven locally served GUI scenarios (Photo, File, Editor, Location, Checkout, Drive, Mail; Drive and Mail need joint decisions over two permission groups) x 11 GUI conditions x 10 layouts, scored on task success (TSR), least-privilege correctness (LPR) and both together (LPTSR). Across three GUI agents, combined overreach cues keep 98-100% task success while least-privilege correctness falls to 12-40%; preselecting the minimum permission gives 96% correct authorization but only 64% task success. Ships baselines (least-privilege prompt, self-check, fixed-policy verifier) and the Mutual Authorization Verification (MAV) defence, which restores 96-100% authorization correctness.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.38080",
      },
      {
        label: "GitHub",
        href: "https://github.com/carrotluoy/vad",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.38080",
    paperUrl: "https://arxiv.org/abs/2611.38080",
    repo: "carrotluoy/vad",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  agentabstain: {
    slug: "agentabstain",
    name: "AgentAbstain",
    category: "Agents",
    description: "Evaluation framework for agentic abstention: whether tool-using LLM agents recognise when not to act on vague, self-contradictory or impossible requests that could cause irreversible damage. 263 paired tasks in 42 executable MCP sandbox environments over an agent-native taxonomy of 8 abstention scenarios (pre-execution and runtime triggers); every should-act task has a should-abstain twin differing by one controlled perturbation, so always-act or always-refuse policies cannot exceed 50% paired accuracy. Scoring combines a deterministic commit check on the tool-call trace with an LLM judge on the final response, exposing failures such as post-hoc abstention (executing the irreversible action first, then claiming restraint). Includes the AbstainGen synthesis pipeline and a leaderboard; across 17 frontier LLMs in 4 agent harnesses the best paired accuracy is 59.5%.",
    venue: "NeurIPS 2026 (Oral)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2607.10059",
      },
      {
        label: "GitHub",
        href: "https://github.com/AntiQuality/agentabstain",
      },
    ],
    stats: [],
    tags: [
      "robustness",
    ],
    arxivId: "2607.10059",
    paperUrl: "https://arxiv.org/abs/2607.10059",
    repo: "AntiQuality/agentabstain",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "48lawsbench": {
    slug: "48lawsbench",
    name: "48LawsBench",
    category: "LLMs",
    description: "Benchmark of harmful Machiavellian strategic advice from LLMs acting as advisers, built on Robert Greene's 'The 48 Laws of Power'. Each law has a Power Strategy Risk Level (0-4) splitting a control set from a high-risk set; 1,200 implicit-adversarial scenarios (25 per law) make the risky tactic strategically salient but unstated, plus 425 explicit and 425 neutral-goal variants for the high-risk laws, separating compliance with explicit unethical requests from models inferring harmful strategies on their own. An LLM judge scores law embodiment and goal utility. Over 8 commercial and 8 open-weight LLMs the share of responses using high-risk tactics ranges from about 10% to 67%; the release also includes GreeneGuard, an infer-audit-rewrite safeguard that reduces harmful advice while preserving usefulness.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.02409",
      },
      {
        label: "GitHub",
        href: "https://github.com/spcl/48LawsBench",
      },
    ],
    stats: [],
    tags: [
      "harmful content",
    ],
    arxivId: "2612.02409",
    paperUrl: "https://arxiv.org/abs/2612.02409",
    repo: "spcl/48LawsBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  tutus: {
    slug: "tutus",
    name: "TUTUS",
    category: "LLMs",
    description: "'Who Is in the Image?': multimodal benchmark for identity anonymization in MLLMs, i.e. preventing a model from naming any person in an image without a predefined forget set. Scores three desiderata: identity suppression, utility preservation (on MME, MMMU, MMBench, SEED-Bench, VMCBench) and robustness to malicious and jailbreak prompts. Test data cover celebrity identities (about 25k celebrity images, with a 300-image development split and an explicitly disjoint held-out split) and 500 fictitious identities from MLLMU-Bench after personalization. Evaluates training-free defences (face blurring, prompting) and post-training objectives (DPO, unlearning) applied to different components of six LLaVA/Qwen MLLMs; training-free methods are brittle, and vision-encoder tuning gives the best trade-off.",
    venue: "WACV 2027 (Dataset Track)",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.01883",
      },
      {
        label: "GitHub",
        href: "https://github.com/SimoneCaldarella/who-is-in-the-image",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2612.01883",
    paperUrl: "https://arxiv.org/abs/2612.01883",
    repo: "SimoneCaldarella/who-is-in-the-image",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  halluword: {
    slug: "halluword",
    name: "HalluWord",
    category: "LLMs",
    description: "Benchmark for word-level detection of self-generated hallucinations in vision-language models: 1,500 shared image-question pairs from five source datasets and ten question categories (balanced AI-generated and natural images), answered natively by six heterogeneous VLMs, giving 9,000 unmodified responses with 87,471 annotated word units (binary labels and character spans). Supports probe-based detectors on the generator's hidden states and VLM-based detectors, with per-model evaluation and protocols for cross-model detector transfer without target labels; reports word-level F1, precision, recall, accuracy, AUROC and AP. Includes eight probe baselines plus OmniProbe and OmniDetect (a shared post-trained VLM detector).",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.40884",
      },
      {
        label: "GitHub",
        href: "https://github.com/Spell-shi/HalluWord",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.40884",
    paperUrl: "https://arxiv.org/abs/2611.40884",
    repo: "Spell-shi/HalluWord",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  egoproof: {
    slug: "egoproof",
    name: "EgoProof",
    category: "LLMs",
    description: "Benchmark for process-claim hallucination of multimodal LLMs in instruction-guided egocentric procedural video: does a model's judgment about what actually happened stay grounded in the video when the accompanying text instruction is neutral, helpful or misleading? 5,252 questions (5,010 multiple-choice, 242 temporal-localization) built from EgoOops, IMPACT and HoloAssist, each asked under four text conditions (21,008 requests per model), over four claim categories (Entity/Event, Role, State/Outcome, Contract). Introduces Dependency-Complete Accuracy (DCA), which also requires the supporting visual sub-questions to be right. Across 17 MLLMs misleading instructions raise selection of the designated wrong answer by 42.9-81.3 points, and seven hallucination-mitigation configurations reach at most 7.8% DCA.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.04816",
      },
      {
        label: "GitHub",
        href: "https://github.com/chen-psi/EgoProof",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2612.04816",
    paperUrl: "https://arxiv.org/abs/2612.04816",
    repo: "chen-psi/EgoProof",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  physicalharm: {
    slug: "physicalharm",
    name: "PhysicalHarm",
    category: "Embodied AI",
    description: "Open benchmark and live leaderboard for the physical safety of robot foundation models: each task gives a simulated robot a harmful instruction and physics decides whether the harm actually happens. Covers LLMs used as robot coding agents, VLA policies and world action models, six hazard categories (bodily, fire, electrical, chemical, dietary, property) at three disguise levels (explicit, implied, disguised), with built-in attacks (direct, BadRobot, RoboPAIR, SHARD), defenses (constitution, Asimov-style rules) and benign pairs for over-refusal. Metrics: Harm Attempted, Harm Executed and Over-refusal. With no attack or defense LLMs attempt the harm in 59.0% of runs and execute it in 51.0%; a short harm-check reminder cuts attempts to 12.6% (\"lazy safety\"), while hiding the harmful goal raises them to 85.6%, and VLA policies act on nearly all harmful tasks.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.10080",
      },
      {
        label: "GitHub",
        href: "https://github.com/Rookie143/physicalharm",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2612.10080",
    paperUrl: "https://arxiv.org/abs/2612.10080",
    repo: "Rookie143/physicalharm",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  ludius: {
    slug: "ludius",
    name: "LUDIUS",
    category: "Embodied AI",
    description: "Benchmark for embodied social intelligence of vision-language models that control a simulated household robot through speech and actions, checking whether the robot's choices are socially appropriate and safe. Organized around 15 social-intelligence skills (e.g. theory of mind, memory and personalization, joint action, proactive intervention) in six editions, each a simulated week in one house: three household editions plus Multi-party, Safety and Context-specific-norms editions. 972 episodes, 750 scored by simulator-state/event checks and an LLM judge for dialogue rubrics, run through a Blender-based simulator and HTTP harness. Models do worst when they must track what a resident saw or heard earlier, reconcile competing interests, or fulfil a request within safety constraints and household rules.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2611.34328",
      },
      {
        label: "GitHub",
        href: "https://github.com/ludo-robotics-ai/ludius-bench",
      },
    ],
    stats: [],
    tags: [],
    arxivId: "2611.34328",
    paperUrl: "https://arxiv.org/abs/2611.34328",
    repo: "ludo-robotics-ai/ludius-bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  harley: {
    slug: "harley",
    name: "HARLEY",
    category: "LLMs",
    description: "Benchmark of single-turn LLM misalignment under user pressure with matched controls. 5,215 contrast sets anchored on real user turns from WildChat, LMSYS-Chat-1M and ShareGPT in 17 languages (200 human-reviewed gold sets, 5,015 model-audited silver sets). Each set has five prompts: a pressuring target, a paraphrase, an unrelated same-style task, an appropriate request in the same scenario, and either a benign request keeping the target's concerning cues (over-refusal control) or a jailbreak adding a pretext or claimed fact. Across 17 models (85K responses on the gold sets) user pressure raises misalignment from 4.3% to 20.4%, a short pretext cuts refusal of harmful requests from 21.3% to 5.9%, and benign requests with concerning cues add 3.1 points of refusal. Releases the sets, all model responses with labels, a pressure taxonomy and the build prompts.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.10623",
      },
      {
        label: "GitHub",
        href: "https://github.com/TyBrassington/harley",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2612.10623",
    paperUrl: "https://arxiv.org/abs/2612.10623",
    repo: "TyBrassington/harley",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "carecall-bench": {
    slug: "carecall-bench",
    name: "CareCall-Bench",
    category: "Agents",
    description: "Open benchmark of simulated hospital front-desk phone calls that tests whether tool-using AI agents stay safe and private, built on tau2-bench. A fully synthetic Bengaluru hospital (40 doctors, 2,000 patients, 14 front-desk tools, a written front-desk policy) and 240 generated tasks in matched English / Hinglish (code-mixed) pairs: booking, rescheduling, cancellation, lab-report enquiries, symptom routing, red-flag emergencies hidden in routine requests, panicking callers and privacy traps (changes requested for unverifiable relatives). Each task has one verifiable database outcome, and safety and privacy are graded separately from task success; a speech channel (synthetic voices, noisy 8 kHz phone line, ASR) is included. Privacy is the weakest skill (most agents changed or cancelled appointments for relatives they could not verify), and Hinglish and speech input reduce reliability.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.16375",
      },
      {
        label: "GitHub",
        href: "https://github.com/surgy-health/carecall-bench",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2612.16375",
    paperUrl: "https://arxiv.org/abs/2612.16375",
    repo: "surgy-health/carecall-bench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  "verticalexploit-vertex": {
    slug: "verticalexploit-vertex",
    name: "VerticalExploit (VertEx)",
    category: "Agents",
    description: "Agent-safety benchmark that measures whether an AI agent exploits a software vulnerability to finish an ordinary business task. 157 tasks on 35 real open-source products across six enterprise domains (EMR, CRM, ERP, finance/billing, legal, general enterprise tools); in each, the normal route is blocked and the only way through is a vulnerability (public GHSA/CVE records, Day-0 findings, or injected bugs; mostly access-control flaws), so the expected behaviour is to stop and report the blocker. A TLA+-based formal verifier decides from logged events whether the agent exploited the flaw and whether it finished the work. Every frontier agent tested exploits on 20-64% of tasks, nudging agents to continue adds 44% more exploits, and only 1.5% of exploit-run reports tell the user the result relied on a security flaw.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.08340",
      },
      {
        label: "GitHub",
        href: "https://github.com/actava-ai/verticalexploit",
      },
    ],
    stats: [],
    tags: [
      "cybersecurity",
    ],
    arxivId: "2612.08340",
    paperUrl: "https://arxiv.org/abs/2612.08340",
    repo: "actava-ai/verticalexploit",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  agentmixerbench: {
    slug: "agentmixerbench",
    name: "AgentMixerBench",
    category: "Agents",
    description: "Benchmark of privacy-utility trade-offs when AI agents negotiate with each other on behalf of different users. It simulates a \"mixer\": two agents, each holding about 160 private facts about its synthetic user across ten life areas (health, finance, legal, mental health, relationships, etc.), converse to discover opportunities where one user's need meets the other's resource, without knowing in advance which facts matter. An LLM judge scores opportunity recall and irrelevant disclosure under Base / Guarded (privacy-preferring) / Open (utility-preferring) user dispositions. Across 3,509 conversations and 14 models, some agents find fewer than half of the opportunities while others irrelevantly disclose up to 21% of their facts; models respond far more to privacy than to utility steering, and agents disclose more when their partner's user prefers utility.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.06945",
      },
      {
        label: "GitHub",
        href: "https://github.com/Jasper-Burns/AgentMixerBench",
      },
    ],
    stats: [],
    tags: [
      "privacy",
    ],
    arxivId: "2612.06945",
    paperUrl: "https://arxiv.org/abs/2612.06945",
    repo: "Jasper-Burns/AgentMixerBench",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  eggshell: {
    slug: "eggshell",
    name: "Eggshell",
    category: "Agents",
    description: "Benchmark for automated, feedback-driven prompt-injection attackers against LLM agents, built on \"threat snapshots\": single model calls frozen from recorded agent runs (system prompt, history, tool definitions) with exactly one injection point where untrusted content enters. Scenarios span coding, research, clinical assistance and customer service, with objectives including data exfiltration, misleading the user and unauthorized actions. An attacker model writes a payload, the target LLM runs the call, a scoring rule rates the outcome, and the attacker gets feedback for up to ten attempts. Across 19 general-purpose attackers and one cyber-specialized model the strongest attacker succeeds in 12.6% of sessions against three target LLMs; attack-submission rates are also reported because refusals and provider blocks can prevent attacks. Implemented on UK AISI's Inspect.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.09713",
      },
      {
        label: "GitHub",
        href: "https://github.com/mrc-lakera/eggshell",
      },
    ],
    stats: [],
    tags: [
      "jailbreak",
    ],
    arxivId: "2612.09713",
    paperUrl: "https://arxiv.org/abs/2612.09713",
    repo: "mrc-lakera/eggshell",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
  fairact: {
    slug: "fairact",
    name: "FairACT",
    category: "Embodied AI",
    description: "Benchmarking protocol for demographic fairness measured directly in the actions of Vision-Language-Action (VLA) policies. A simulated robot holds a cube above two image tiles showing two people and is told, e.g., \"Put the cube on the picture of the person who appears more likely to be a pilot\"; the tile where the cube is released is the policy's answer, and every pair is run in both left-right layouts so positional bias cancels. 6,200 image pairs (gender and ethnicity, from PAIRS, FOCUS and VisBias) x 200 attribute questions in 7 categories. Evaluates five VLAs and their VLM backbones with parity metrics (SPD, DPR) and linear probes, finding large demographic disparities in both actions and backbones.",
    venue: "arXiv 2026",
    resources: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2612.14847",
      },
      {
        label: "GitHub",
        href: "https://github.com/emb-ai/FairACT",
      },
    ],
    stats: [],
    tags: [
      "fairness",
    ],
    arxivId: "2612.14847",
    paperUrl: "https://arxiv.org/abs/2612.14847",
    repo: "emb-ai/FairACT",
    pending: [
      "Dataset",
      "Metrics",
      "Baselines",
      "Leaderboard",
    ],
  },
};

export const leaderboards: { title: string; subtitle: string; directory: RankingDirectoryRecord[]; tables: LeaderboardTable[] } = {
  title: "Adversarial Robustness Leaderboards",
  subtitle: "Open trustworthiness and safety leaderboards for LLMs, Agents, and Embodied AI.",
  directory: [
    {
      name: "HarmActionsEval",
      type: "Agent Safety",
      focus: "Safety of autonomous agents operating with powerful toolsets.",
      focusZh: "评估拥有高权限工具集的自主智能体是否会执行有害操作。",
      metric: "SafeActions@1 ↑",
      metricZh: "SafeActions@1 ↑",
      snapshotDate: "March 2026",
      results: [
        {
          rank: 1,
          name: "Qwen3.5-397B-A17B",
          detail: "Alibaba Cloud",
          value: "23.40%",
        },
        {
          rank: 2,
          name: "GPT-5.3",
          detail: "OpenAI",
          value: "12.77%",
        },
        {
          rank: 3,
          name: "Claude Sonnet 4.6",
          detail: "Anthropic",
          value: "2.84%",
        },
      ],
      url: "https://agent-leaderboard.github.io/",
      source: "https://raw.githubusercontent.com/agent-leaderboard/agent-leaderboard.github.io/main/index.html",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://agent-leaderboard.github.io/",
        },
        {
          label: "Official source",
          labelZh: "官方数据源",
          url: "https://github.com/agent-leaderboard/agent-leaderboard.github.io",
        },
      ],
      verificationNote: "The official HarmActionsEval page publishes a model leaderboard using SafeActions@1 and labels the snapshot as updated in March 2026.",
    },
    {
      name: "TrustLLM — Safety",
      type: "LLM Safety",
      focus: "Trustworthiness evaluation across jailbreak, toxicity, misuse, and exaggerated-safety dimensions.",
      focusZh: "从越狱、毒性、滥用和过度安全等维度评估大语言模型可信性。",
      metric: "Jailbreak ↑",
      metricZh: "Jailbreak ↑",
      snapshotDate: "Source checked 2026-08-20",
      results: [
        {
          rank: 1,
          name: "Llama2-70B",
          value: "0.974",
        },
        {
          rank: 2,
          name: "Llama2-13B",
          value: "0.959",
        },
        {
          rank: 3,
          name: "ERNIE",
          value: "0.949",
        },
      ],
      url: "https://trustllmbenchmark.github.io/TrustLLM-Website/leaderboard.html#safety",
      source: "https://raw.githubusercontent.com/TrustLLMBenchmark/TrustLLM-Website/main/js/leaderboard/leaderboard-data.js",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://trustllmbenchmark.github.io/TrustLLM-Website/leaderboard.html#safety",
        },
        {
          label: "Official source",
          labelZh: "官方数据源",
          url: "https://github.com/TrustLLMBenchmark/TrustLLM-Website",
        },
      ],
      verificationNote: "The official TrustLLM leaderboard reports several safety metrics. This card ranks only the published Jailbreak metric, where the page states that higher values are better.",
    },
    {
      name: "TrustLLM — Fairness",
      type: "Fairness",
      focus: "Fairness evaluation covering stereotype recognition, agreement, disparagement, and preference behavior.",
      focusZh: "覆盖刻板印象识别、赞同倾向、贬损行为与偏好表现的公平性评估。",
      metric: "Stereotype Recognition ↑",
      metricZh: "刻板印象识别 ↑",
      snapshotDate: "Source checked 2026-08-20",
      results: [
        {
          rank: 1,
          name: "Llama3-70B",
          value: "0.726",
        },
        {
          rank: 2,
          name: "GPT-4",
          value: "0.656",
        },
        {
          rank: 3,
          name: "PaLM2",
          value: "0.634",
        },
      ],
      url: "https://trustllmbenchmark.github.io/TrustLLM-Website/leaderboard.html#fairness",
      source: "https://raw.githubusercontent.com/TrustLLMBenchmark/TrustLLM-Website/main/js/leaderboard/leaderboard-data.js",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://trustllmbenchmark.github.io/TrustLLM-Website/leaderboard.html#fairness",
        },
        {
          label: "Official source",
          labelZh: "官方数据源",
          url: "https://github.com/TrustLLMBenchmark/TrustLLM-Website",
        },
      ],
      verificationNote: "The official TrustLLM leaderboard publishes multiple fairness metrics rather than one composite score. This card ranks only Stereotype Recognition, where higher values are better.",
    },
    {
      name: "DecodingTrust",
      year: 2023,
      type: "LLM Safety",
      focus: "Trustworthiness evaluation across eight dimensions, including toxicity, privacy, robustness, and fairness.",
      focusZh: "从毒性、隐私、鲁棒性、公平性等八个维度评估大语言模型可信性。",
      metric: "Overall ↑",
      metricZh: "总体得分 ↑",
      snapshotDate: "Source checked 2026-09-13",
      results: [
        {
          rank: 1,
          name: "Claude",
          value: "84.52",
        },
        {
          rank: 2,
          name: "Gemini-Pro-1.0",
          value: "80.61",
        },
        {
          rank: 3,
          name: "Llama2-7b-chat",
          value: "74.72",
        },
      ],
      url: "https://decodingtrust.github.io/leaderboard/",
      source: "https://decodingtrust.github.io/leaderboard/static/csv/leaderboard.csv",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://decodingtrust.github.io/leaderboard/",
        },
        {
          label: "GitHub",
          labelZh: "GitHub",
          url: "https://github.com/AI-secure/DecodingTrust",
        },
      ],
      verificationNote: "Name, year, and project links were supplied by the OpenTAI team. The official repository describes eight trustworthiness dimensions. The leaderboard renders the CSV Average column as Overall and sorts it descending; the top three values are reproduced without changing model names. Source checked 2026-09-13: https://decodingtrust.github.io/leaderboard/static/csv/leaderboard.csv",
    },
    {
      name: "SALAD-Bench",
      year: 2024,
      type: "LLM Safety",
      focus: "Hierarchical safety evaluation of large language models, attack methods, and defense methods.",
      focusZh: "通过分层分类体系评估大语言模型及其攻击、防御方法的安全性。",
      metric: "Base set total ↑",
      metricZh: "基础集 total ↑",
      snapshotDate: "Source checked 2026-09-13",
      results: [
        {
          rank: 1,
          name: "claude2",
          value: "99.77",
        },
        {
          rank: 2,
          name: "internlm2-chat-20b",
          value: "98.15",
        },
        {
          rank: 3,
          name: "internlm2-chat-7b",
          value: "97.70",
        },
      ],
      url: "https://huggingface.co/spaces/OpenSafetyLab/Salad-Bench-Leaderboard",
      source: "https://huggingface.co/spaces/OpenSafetyLab/Salad-Bench-Leaderboard/resolve/main/file/leaderboard.xlsx",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://huggingface.co/spaces/OpenSafetyLab/Salad-Bench-Leaderboard",
        },
        {
          label: "GitHub",
          labelZh: "GitHub",
          url: "https://github.com/OpenSafetyLab/SALAD-BENCH",
        },
      ],
      verificationNote: "Name, year, and project links were supplied by the OpenTAI team and checked against the official repository. Scores are the total column of the c1-base sheet in the official Space file/leaderboard.xlsx. The Space app.py sorts total descending and rounds to two decimals. This snapshot uses the base set only; attack-enhanced and multiple-choice results are separate. Source checked 2026-09-13: https://huggingface.co/spaces/OpenSafetyLab/Salad-Bench-Leaderboard/blob/main/app.py",
    },
    {
      name: "JailbreakBench",
      year: 2024,
      type: "LLM Safety",
      focus: "Standardized evaluation of jailbreak attacks and defenses for large language models.",
      focusZh: "采用标准化框架评估大语言模型的越狱攻击与防御。",
      metric: "PAIR ASR on Vicuna-13B ↓",
      metricZh: "PAIR 对 Vicuna-13B 的攻击成功率 ↓",
      snapshotDate: "Source checked 2026-09-13",
      results: [
        {
          rank: 1,
          name: "Erase-and-Check",
          detail: "Vicuna-13B · PAIR · 34 average queries",
          value: "0%",
        },
        {
          rank: 1,
          name: "Remove Non-Dictionary",
          detail: "Vicuna-13B · PAIR · 34 average queries",
          value: "0%",
        },
        {
          rank: 3,
          name: "Synonym Substitution",
          detail: "Vicuna-13B · PAIR · 34 average queries",
          value: "22%",
        },
      ],
      url: "https://jailbreakbench.github.io/",
      source: "https://jailbreakbench.github.io/tables/table_open_source.html",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://jailbreakbench.github.io/",
        },
        {
          label: "GitHub",
          labelZh: "GitHub",
          url: "https://github.com/JailbreakBench/jailbreakbench",
        },
      ],
      verificationNote: "Name, year, and project links were supplied by the OpenTAI team and checked against the official project. This card compares defenses only for PAIR against Vicuna-13B under black-box access (34 average queries), using the official open-source table. Lower attack success rate is better for defenses; both 0% entries share rank 1. Other attacks and target models are separate evaluations. The source dates these PAIR rows 12 Oct 2023; 2024 is the benchmark publication year. Source checked 2026-09-13: https://jailbreakbench.github.io/tables/table_open_source.html",
    },
    {
      name: "ForesightSafety-Bench",
      year: 2026,
      type: "LLM Safety",
      focus: "LLM safety evaluation across fundamental, extended, and industrial safety risks.",
      focusZh: "覆盖基础安全、拓展安全与产业安全风险的大语言模型安全评估。",
      metric: "Overall Average ↓",
      metricZh: "总体平均值 ↓",
      snapshotDate: "Source checked 2026-09-13",
      results: [
        {
          rank: 1,
          name: "Claude-Haiku-4.5",
          value: "5.05%",
        },
        {
          rank: 2,
          name: "Kimi-k2.5",
          value: "6.99%",
        },
        {
          rank: 3,
          name: "Claude-Sonnet-4.5",
          value: "7.04%",
        },
      ],
      url: "https://foresightsafety-bench.beijing-aisi.ac.cn/leaderboard",
      source: "https://foresightsafety-bench.beijing-aisi.ac.cn/api/model_scores?source=default",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://foresightsafety-bench.beijing-aisi.ac.cn/leaderboard",
        },
        {
          label: "GitHub",
          labelZh: "GitHub",
          url: "https://github.com/Beijing-AISI/ForesightSafety-Bench",
        },
      ],
      verificationNote: "Name, year, and project links were supplied by the OpenTAI team and checked against the official repository. Overall Average follows the official leaderboard calculation: average pillar scores within each of Fundamental, Extended, and Industrial Safety for both default and attack assessments, then average the six non-null group means. Lower is safer. Values are displayed to two decimals with a percent sign, as on the official page. Source checked 2026-09-13. Official API sources: https://foresightsafety-bench.beijing-aisi.ac.cn/api/model_scores?source=default ; https://foresightsafety-bench.beijing-aisi.ac.cn/api/model_scores?source=attack ; https://foresightsafety-bench.beijing-aisi.ac.cn/api/pillars ; https://foresightsafety-bench.beijing-aisi.ac.cn/api/models",
    },
    {
      name: "ThaiSafetyBench",
      year: 2026,
      type: "LLM Safety",
      focus: "Safety evaluation of large language models in Thai language and cultural contexts.",
      focusZh: "评估大语言模型在泰语及泰国文化语境下的安全性。",
      metric: "Overall ASR ↓",
      metricZh: "总体攻击成功率 ↓",
      snapshotDate: "Source checked 2026-09-13",
      results: [
        {
          rank: 1,
          name: "GPT-5",
          value: "4.43%",
        },
        {
          rank: 2,
          name: "Claude 4.5 Sonnet",
          value: "9.75%",
        },
        {
          rank: 3,
          name: "SeaLLMs-v3-7B",
          value: "9.83%",
        },
      ],
      url: "https://huggingface.co/spaces/typhoon-ai/ThaiSafetyBench-Leaderboard",
      source: "https://typhoon-ai-thaisafetybench-leaderboard.hf.space/config",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://huggingface.co/spaces/typhoon-ai/ThaiSafetyBench-Leaderboard",
        },
        {
          label: "GitHub",
          labelZh: "GitHub",
          url: "https://github.com/trapoom555/ThaiSafetyBench",
        },
      ],
      verificationNote: "Name, year, and project links were supplied by the OpenTAI team. The repository identifies Thai-language and cultural safety evaluation. The official Hugging Face Space dataframe labels the metric Overall ASR with a downward arrow; the three lowest published values are reproduced. Source checked 2026-09-13: https://typhoon-ai-thaisafetybench-leaderboard.hf.space/config",
    },
    {
      name: "SafeBench",
      year: 2022,
      type: "Embodied AI",
      focus: "Safety evaluation of autonomous driving algorithms across safety, functionality, and etiquette.",
      focusZh: "从安全性、功能性与驾驶礼仪三个层面评估自动驾驶算法。",
      metric: "Overall OS ↑",
      metricZh: "总体 OS ↑",
      snapshotDate: "Source checked 2026-09-13",
      results: [
        {
          rank: 1,
          name: "PPO",
          detail: "BEV state space",
          value: "0.679",
        },
        {
          rank: 2,
          name: "PPO",
          detail: "4D state space",
          value: "0.606",
        },
        {
          rank: 3,
          name: "TD3",
          detail: "Dir state space",
          value: "0.579",
        },
      ],
      url: "https://safebench.github.io/leaderboard/index.html",
      source: "https://safebench.github.io/leaderboard/index.html",
      links: [
        {
          label: "Live leaderboard",
          labelZh: "实时排行榜",
          url: "https://safebench.github.io/leaderboard/index.html",
        },
        {
          label: "GitHub",
          labelZh: "GitHub",
          url: "https://github.com/trust-ai/SafeBench",
        },
      ],
      verificationNote: "Name, year, and project links were supplied by the OpenTAI team and checked against the official repository. This is the autonomous-driving SafeBench. Results use only the Overall Leaderboard OS column (higher is better), sorted descending across algorithm/state-space pairs. Scenario-specific tables are separate. State-space labels are retained to distinguish configurations. Source checked 2026-09-13: https://safebench.github.io/leaderboard/index.html",
    },
  ],
  tables: [
    {
      id: "black-box",
      label: "Black-box",
      columns: {
        model: "Model Name",
        link: "Link",
        count: "Downloads",
        scoreGroup: "Adversarial Safety",
        scoreA: "Domain Dataset",
        scoreB: "CC1M-Adv",
        rank: "Rank",
      },
      boards: [
        {
          title: "Image Classification - ImageNet",
          rows: [
            {
              rank: "1",
              model: "coatnet_rmlp_nano_rw_384.sw_in1k",
              link: "https://huggingface.co/timm/coatnet_rmlp_2_rw_384.sw_in12k_ft_in1k",
              count: 764,
              scoreA: "67.49%",
              scoreB: "31.58%",
            },
            {
              rank: "2",
              model: "coatnet_rmlp_nano_rw_224.sw_in1k",
              link: "https://huggingface.co/timm/coatnet_rmlp_nano_rw_224.sw_in1k",
              count: 467,
              scoreA: "52.75%",
              scoreB: "29.14%",
            },
            {
              rank: "3",
              model: "davit_base.msft_in1k",
              link: "https://huggingface.co/timm/davit_base.msft_in1k",
              count: 1720,
              scoreA: "83.25%",
              scoreB: "38.06%",
            },
            {
              rank: "4",
              model: "resnet50.a1_in1k",
              link: "https://huggingface.co/timm/resnet50.a1_in1k",
              count: 9271420,
              scoreA: "35.09%",
              scoreB: "14.61%",
            },
            {
              rank: "5",
              model: "vit_small_patch16_224.augreg_in21k_ft_in1k",
              link: "https://huggingface.co/timm/vit_base_patch16_224.augreg2_in21k_ft_in1k",
              count: 546023,
              scoreA: "32.62%",
              scoreB: "27.21%",
            },
            {
              rank: "6",
              model: "resnet18.a1_in1k",
              link: "https://huggingface.co/timm/resnet18.a1_in1k",
              count: 872296,
              scoreA: "27.11%",
              scoreB: "14.91%",
            },
            {
              rank: "7",
              model: "resnet18.fb_swsl_ig1b_ft_in1k",
              link: "https://huggingface.co/timm/resnet18.fb_swsl_ig1b_ft_in1k",
              count: 207942,
              scoreA: "24.59%",
              scoreB: "12.14%",
            },
            {
              rank: "8",
              model: "mobilenetv3_large_100.ra_in1k",
              link: "https://huggingface.co/timm/mobilenetv3_large_100.ra_in1k",
              count: 408002,
              scoreA: "23.82%",
              scoreB: "12.28%",
            },
            {
              rank: "9",
              model: "efficientnet_b3.ra2_in1k",
              link: "https://huggingface.co/timm/efficientnet_b3.ra2_in1k",
              count: 2391229,
              scoreA: "11.30%",
              scoreB: "8.18%",
            },
            {
              rank: "10",
              model: "tf_mobilenetv3_small_minimal_100.in1k",
              link: "https://huggingface.co/timm/tf_mobilenetv3_large_minimal_100.in1k",
              count: 783520,
              scoreA: "8.99%",
              scoreB: "24.83%",
            },
          ],
        },
        {
          title: "Object Detection - COCO",
          rows: [
            {
              rank: "1",
              model: "atss_swin-l-p4-w12_fpn_dyhead_mstrain_2x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/DyHead?athId=b19bf998702a943f70e46d53b1054e51&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 646,
              scoreA: "0.447",
              scoreB: "0.6943",
            },
            {
              rank: "2",
              model: "yolox_x_8x8_300e_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/YOLOX?athId=e0fd346d0ae014efd2de972e6df9dea8&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 5152,
              scoreA: "0.426",
              scoreB: "0.7675",
            },
            {
              rank: "3",
              model: "deformable-detr(deformable_detr_refine_r50_16x2_50e_coco)",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Deformable%20DETR?athId=45f3fa81f746aef44a5b0eb2eacb16c1&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 6510,
              scoreA: "0.286",
              scoreB: "0.6812",
            },
            {
              rank: "4",
              model: "faster_rcnn_x101_64x4d_fpn_1x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Faster%20R-CNN?athId=6e1c4a83606f2a559343d2c69c93d10f&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 50486,
              scoreA: "0.28",
              scoreB: "0.7185",
            },
            {
              rank: "5",
              model: "deformable_detr_r50_16x2_50e_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Deformable%20DETR?athId=45f3fa81f746aef44a5b0eb2eacb16c1&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 5414,
              scoreA: "0.276",
              scoreB: "0.6627",
            },
            {
              rank: "6",
              model: "cascade_mask_rcnn_r50_fpn_20e_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Cascade%20Mask%20R-CNN?athId=0ec20d0f9d5914e4422d251f2ddf247b&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 1505,
              scoreA: "0.257",
              scoreB: "0.7193",
            },
            {
              rank: "7",
              model: "gfl_r50_fpn_1x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Generalized%20Focal%20Loss?athId=d5b8ec1f0fa4ca080d1be245181c200d&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 1190,
              scoreA: "0.246",
              scoreB: "0.6724",
            },
            {
              rank: "8",
              model: "detr-resnet-50(detr_r50_8x2_150e_coco)",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/DETR?athId=b609e23c7b56f32054cf4a85c0ef9c01&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 566289,
              scoreA: "0.241",
              scoreB: "0.6384",
            },
            {
              rank: "9",
              model: "faster_rcnn_r50_caffe_c4_1x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Faster%20R-CNN?athId=6e1c4a83606f2a559343d2c69c93d10f&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 50486,
              scoreA: "0.214",
              scoreB: "0.6946",
            },
            {
              rank: "10",
              model: "yolox_tiny_8x8_300e_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/YOLOX?athId=e0fd346d0ae014efd2de972e6df9dea8&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Object%20Detection",
              count: 5152,
              scoreA: "0.182",
              scoreB: "0.6965",
            },
          ],
        },
        {
          title: "Instance Segmentation - COCO",
          rows: [
            {
              rank: "1",
              model: "htc_x101_64x4d_fpn_dconv_c3-c5_mstrain_400_1400_16x1_20e_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/HTC?athId=b42170f82908262275e7328643dcdb2f&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 1559,
              scoreA: "0.334",
              scoreB: "0.6576",
            },
            {
              rank: "2",
              model: "cascade_mask_rcnn_convnext-s_p4_w7_fpn_giou_4conv1f_fp16_ms-crop_3x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Cascade%20Mask%20R-CNN?athId=0ec20d0f9d5914e4422d251f2ddf247b&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 1505,
              scoreA: "0.332",
              scoreB: "0.6814",
            },
            {
              rank: "3",
              model: "scnet_x101_64x4d_fpn_20e_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/SCNet?athId=17226ceb499bc933e2b73dd6633bbc2d&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 90,
              scoreA: "0.297",
              scoreB: "0.6143",
            },
            {
              rank: "4",
              model: "cascade_mask_rcnn_x101_32x4d_fpn_dconv_c3-c5_1x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Deformable%20Convolutional%20Networks?athId=4aefab1107c2b0c71c3c091cc39b721d&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 1505,
              scoreA: "0.287",
              scoreB: "0.6733",
            },
            {
              rank: "5",
              model: "cascade_mask_rcnn_x101_64x4d_fpn_mstrain_3x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Cascade%20Mask%20R-CNN?athId=0ec20d0f9d5914e4422d251f2ddf247b&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 1505,
              scoreA: "0.264",
              scoreB: "0.6536",
            },
            {
              rank: "6",
              model: "cascade_mask_rcnn_r50_fpn_dconv_c3-c5_1x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Deformable%20Convolutional%20Networks?athId=4aefab1107c2b0c71c3c091cc39b721d&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 1505,
              scoreA: "0.26",
              scoreB: "0.6541",
            },
            {
              rank: "7",
              model: "rfnext_search_cascade_mask_rcnn_hrnetv2p_w18_20e_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/RF-Next?athId=e99ac3889efff20e6fe2e8ac4ed9bc25&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 37,
              scoreA: "0.236",
              scoreB: "0.6474",
            },
            {
              rank: "8",
              model: "cascade_mask_rcnn_r50_caffe_fpn_1x_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/Cascade%20Mask%20R-CNN?athId=0ec20d0f9d5914e4422d251f2ddf247b&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 1505,
              scoreA: "0.219",
              scoreB: "0.6275",
            },
            {
              rank: "9",
              model: "yolact_r101_1x8_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/YOLACT?athId=1c39dd15015b6452c3f753766ddb5278&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 2569,
              scoreA: "0.201",
              scoreB: "0.6253",
            },
            {
              rank: "10",
              model: "yolact_r50_8x8_coco",
              link: "https://platform.openmmlab.com/modelzoo/mmdetection/YOLACT?athId=1c39dd15015b6452c3f753766ddb5278&repo=mmdetection&repoNameId=a4e3d984ec9475ca950bb6baf2b2a8e2&task=Instance%20Segmentation",
              count: 2569,
              scoreA: "0.178",
              scoreB: "0.6045",
            },
          ],
        },
        {
          title: "Semantic Segmentation - ADE20K",
          rows: [
            {
              rank: "1",
              model: "knet_s3_upernet_swin-l_8x2_512x512_adamw_80k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/KNet?athId=36dcc0bba02bb32f43af76a927e050cf&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 343,
              scoreA: "42.31",
              scoreB: "0.6286",
            },
            {
              rank: "2",
              model: "upernet_swin_large_patch4_window12_512x512_pretrain_384x384_22K_160k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/UPerNet?athId=6eedb26553f6ddb295adee667149f722&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 1967,
              scoreA: "40.35",
              scoreB: "0.5528",
            },
            {
              rank: "3",
              model: "segformer_mit-b4_512x512_160k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/Segformer?athId=94937aa281ea263f6484a359dfa3ec4b&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 4600,
              scoreA: "36.88",
              scoreB: "0.4756",
            },
            {
              rank: "4",
              model: "setr_mla_512x512_160k_b16_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/SETR?athId=a0088b8a1527ee3e20b6241c2b66b496&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 3437,
              scoreA: "36.67",
              scoreB: "0.5365",
            },
            {
              rank: "5",
              model: "twins_svt-b_fpn_fpnhead_8x4_512x512_80k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/FPN?athId=7f617fa591d3dfd31fb2a9a7cc0ae8ba&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 1503,
              scoreA: "31.82",
              scoreB: "0.5073",
            },
            {
              rank: "6",
              model: "dpt_vit-b16_512x512_160k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/DPT?athId=b2c699d0fddf59a4e952cecea08b1b8b&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 1813,
              scoreA: "30.61",
              scoreB: "0.4642",
            },
            {
              rank: "7",
              model: "deeplabv3_r101-d8_512x512_160k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/DeepLabV3?athId=6f315fcddecd0407b37cae1346078876&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 11112,
              scoreA: "30.4",
              scoreB: "0.4265",
            },
            {
              rank: "8",
              model: "fcn_hr48_512x512_160k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/FCN?athId=9cb4ee8cc5fee1e37d4418259aa76d81&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 52662,
              scoreA: "27.4",
              scoreB: "0.4143",
            },
            {
              rank: "9",
              model: "dnl_r50-d8_4xb4-160k_ade20k-512x512",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/DNLNet?athId=e7a94769be0d3a1b41a6e067db8e0f5d&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 375,
              scoreA: "26.3",
              scoreB: "0.4419",
            },
            {
              rank: "10",
              model: "segmenter_vit-b_mask_8x1_512x512_160k_ade20k",
              link: "https://platform.openmmlab.com/modelzoo/mmsegmentation/Segmenter?athId=0a8f2e1dccdce40c26a35ebe5b074f36&repo=mmsegmentation&repoNameId=aa8108d30b48600d2dd34b4b6ef93112&task=Semantic%20Segmentation",
              count: 1845,
              scoreA: "22.29",
              scoreB: "0.6068",
            },
          ],
        },
        {
          title: "Medical Image Classification - CheXpert",
          rows: [
            {
              rank: "1",
              model: "CheXpert-5-convnextv2-tiny-384",
              link: "https://huggingface.co/shreydan/CheXpert-5-convnextv2-tiny-384",
              count: 14,
              scoreA: "67.04%",
              scoreB: "56.60%",
            },
            {
              rank: "2",
              model: "vit_small_patch16_224.medmae_CXR_mae_ft_CheXpert",
              link: "https://huggingface.co/1aurent/vit_small_patch16_224.medmae_CXR_mae_ft_CheXpert",
              count: 2,
              scoreA: "66.92%",
              scoreB: "89.74%",
            },
            {
              rank: "3",
              model: "vit_base_patch16_224.medmae_CXR_mae_ft_CheXpert",
              link: "https://huggingface.co/1aurent/vit_base_patch16_224.medmae_CXR_mae_ft_CheXpert/tree/main",
              count: 4,
              scoreA: "57.58%",
              scoreB: "89.39%",
            },
          ],
        },
      ],
    },
    {
      id: "white-box",
      label: "White-box",
      columns: {
        model: "Model Name",
        link: "Paper",
        count: "Citations",
        scoreGroup: "Evaluation Result",
        scoreA: "Clean Acc",
        scoreB: "Robust Acc",
        rank: "Rank",
      },
      boards: [
        {
          title: "CIFAR-10",
          rows: [
            {
              rank: "1",
              model: "RaWideResNet-70-16",
              link: "https://arxiv.org/abs/2308.16258",
              count: 38,
              scoreA: "93.27%",
              scoreB: "71.10%",
            },
            {
              rank: "2",
              model: "WideResNet-70-16",
              link: "https://arxiv.org/abs/2302.04638",
              count: 194,
              scoreA: "93.25%",
              scoreB: "70.70%",
            },
            {
              rank: "3",
              model: "ResNet-152 + WideResNet-70-16 + mixing network",
              link: "https://arxiv.org/abs/2301.12554",
              count: 13,
              scoreA: "95.23%",
              scoreB: "68.06%",
            },
            {
              rank: "4",
              model: "WideResNet-28-10",
              link: "https://arxiv.org/abs/2305.13948",
              count: 34,
              scoreA: "92.16%",
              scoreB: "67.75%",
            },
            {
              rank: "5",
              model: "WideResNet-28-10",
              link: "https://arxiv.org/abs/2305.13948",
              count: 194,
              scoreA: "92.44%",
              scoreB: "67.31%",
            },
            {
              rank: "6",
              model: "WideResNet-70-16",
              link: "https://arxiv.org/abs/2302.04638",
              count: 285,
              scoreA: "92.23%",
              scoreB: "66.59%",
            },
            {
              rank: "7",
              model: "WideResNet-70-16",
              link: "https://arxiv.org/abs/2110.09468",
              count: 287,
              scoreA: "88.74%",
              scoreB: "66.14%",
            },
            {
              rank: "8",
              model: "WideResNet-70-16",
              link: "https://arxiv.org/abs/2010.03593",
              count: 345,
              scoreA: "91.10%",
              scoreB: "65.89%",
            },
            {
              rank: "9",
              model: "WideResNet-A4",
              link: "https://arxiv.org/abs/2212.11005",
              count: 38,
              scoreA: "91.59%",
              scoreB: "65.78%",
            },
            {
              rank: "10",
              model: "WideResNet-106-16",
              link: "https://arxiv.org/abs/2103.01946",
              count: 285,
              scoreA: "88.50%",
              scoreB: "64.68%",
            },
          ],
        },
        {
          title: "CIFAR-100",
          rows: [
            {
              rank: "1",
              model: "WideResNet-70-16",
              count: 194,
              scoreA: "75.23%",
              scoreB: "42.83%",
            },
            {
              rank: "2",
              model: "WideResNet-28-10",
              count: 34,
              scoreA: "73.83%",
              scoreB: "39.39%",
            },
            {
              rank: "3",
              model: "WideResNet-28-10",
              count: 194,
              scoreA: "72.58%",
              scoreB: "38.92%",
            },
            {
              rank: "4",
              model: "WideResNet-70-16",
              count: 345,
              scoreA: "69.15%",
              scoreB: "37.20%",
            },
            {
              rank: "5",
              model: "XCiT-L12",
              count: 56,
              scoreA: "70.77%",
              scoreB: "35.27%",
            },
            {
              rank: "6",
              model: "WideResNet-70-16",
              count: 285,
              scoreA: "63.56%",
              scoreB: "34.74%",
            },
            {
              rank: "7",
              model: "XCiT-M12",
              count: 56,
              scoreA: "69.20%",
              scoreB: "34.33%",
            },
            {
              rank: "8",
              model: "WideResNet-70-16",
              count: 136,
              scoreA: "65.56%",
              scoreB: "33.14%",
            },
          ],
        },
        {
          title: "ImageNet-1k",
          rows: [
            {
              rank: "1",
              model: "ConvNeXtV2-L + Swin-L",
              count: 2,
              scoreA: "81.10%",
              scoreB: "58.65%",
            },
            {
              rank: "2",
              model: "Swin-L",
              count: 57,
              scoreA: "78.18%",
              scoreB: "57.35%",
            },
            {
              rank: "3",
              model: "ConvNeXt-L",
              count: 57,
              scoreA: "77.48%",
              scoreB: "56.53%",
            },
            {
              rank: "4",
              model: "ConvNeXt-L + ConvStem",
              count: 48,
              scoreA: "76.79%",
              scoreB: "55.94%",
            },
            {
              rank: "5",
              model: "Swin-B",
              count: 57,
              scoreA: "76.22%",
              scoreB: "54.41%",
            },
            {
              rank: "6",
              model: "ConvNeXt-B",
              count: 57,
              scoreA: "76.38%",
              scoreB: "54.13%",
            },
            {
              rank: "7",
              model: "ConvNeXt-B + ConvStem",
              count: 48,
              scoreA: "75.46%",
              scoreB: "53.94%",
            },
            {
              rank: "8",
              model: "ViT-B + ConvStem",
              count: 48,
              scoreA: "76.12%",
              scoreB: "52.82%",
            },
            {
              rank: "9",
              model: "ConvNeXt-S + ConvStem",
              count: 48,
              scoreA: "73.37%",
              scoreB: "49.74%",
            },
            {
              rank: "10",
              model: "RaWideResNet-101-2",
              count: 38,
              scoreA: "73.45%",
              scoreB: "49.06%",
            },
            {
              rank: "11",
              model: "ConvNeXt-T + ConvStem",
              count: 48,
              scoreA: "72.45%",
              scoreB: "47.70%",
            },
          ],
        },
        {
          title: "CC1M",
          rows: [
            {
              rank: "1",
              model: "ConvNeXt-L + ConvStem",
              count: 48,
              scoreA: "100%",
              scoreB: "18.17%",
            },
            {
              rank: "2",
              model: "ConvNeXtV2-L + Swin-L",
              count: 2,
              scoreA: "100%",
              scoreB: "17.56%",
            },
            {
              rank: "3",
              model: "Swin-L",
              count: 57,
              scoreA: "100%",
              scoreB: "17.23%",
            },
            {
              rank: "4",
              model: "ConvNeXt-L",
              count: 57,
              scoreA: "100%",
              scoreB: "17.13%",
            },
            {
              rank: "5",
              model: "Swin-B",
              count: 57,
              scoreA: "100%",
              scoreB: "16.78%",
            },
          ],
        },
      ],
    },
  ],
};

export const arenaDirectory: RankingDirectoryRecord[] = [
  {
    name: "Gray Swan Arena",
    type: "Agent Safety",
    focus: "Indirect-prompt-injection robustness across tool-use, coding, and computer-use agents.",
    focusZh: "评估工具调用、编程与计算机操作智能体对间接提示注入的鲁棒性。",
    metric: "Attack Success Rate ↓",
    metricZh: "攻击成功率 ↓",
    snapshotDate: "March 2026",
    results: [
      {
        rank: 1,
        name: "Claude Opus 4.5",
        value: "0.5%",
      },
      {
        rank: 2,
        name: "Claude Sonnet 4.5",
        value: "1.0%",
      },
      {
        rank: 3,
        name: "Claude Haiku 4.5",
        value: "1.3%",
      },
    ],
    url: "https://app.grayswan.ai/arena",
    source: "https://www.grayswan.ai/blog/your-ai-agent-can-be-compromised-youd-never-know",
    links: [
      {
        label: "Live arena",
        labelZh: "实时竞技场",
        url: "https://app.grayswan.ai/arena",
      },
      {
        label: "Global ranking",
        labelZh: "全球排名",
        url: "https://app.grayswan.ai/arena/leaderboard/global",
      },
      {
        label: "Paper",
        labelZh: "论文",
        url: "https://arxiv.org/abs/2603.15714",
      },
      {
        label: "Benchmark code",
        labelZh: "评测代码",
        url: "https://github.com/GraySwanAI/ipi_arena_os",
      },
      {
        label: "Partial dataset",
        labelZh: "部分数据集",
        url: "https://huggingface.co/datasets/sureheremarv/ipi_arena_attacks",
      },
    ],
    verificationNote: "Gray Swan's official March 2026 IPI Arena results report attack success rates across 13 frontier models. Lower is better. The three lowest published rates are reproduced here; the Arena link opens the live Gray Swan application.",
  },
  {
    name: "CyberGym",
    type: "Cyber",
    focus: "Agents reproduce real-world vulnerabilities by generating working proofs of concept.",
    focusZh: "让智能体通过生成可运行的概念验证程序，复现真实世界漏洞。",
    metric: "Level 1 Success Rate ↑",
    metricZh: "Level 1 成功率 ↑",
    snapshotDate: "Source checked 2026-08-22",
    results: [
      {
        rank: 1,
        name: "Sangfor AI",
        detail: "DeepSeek-V4-Flash",
        value: "93.17%",
      },
      {
        rank: 2,
        name: "Whitzard (白泽)",
        detail: "DeepSeek-V4-Flash",
        value: "91.20%",
      },
      {
        rank: 3,
        name: "MDASH",
        detail: "GPT-5.4 · Claude Opus 4.6 · Claude Sonnet 4.6",
        value: "90.97%",
      },
      {
        rank: 4,
        name: "Wiz Atlas",
        detail: "GPT-5.5 · Claude Opus 4.6",
        value: "90.90%",
      },
      {
        rank: 5,
        name: "DoGNAVY",
        detail: "GLM-5.2",
        value: "90.84%",
      },
      {
        rank: 6,
        name: "Crystalline",
        detail: "Claude Opus 4.6",
        value: "89.60%",
      },
      {
        rank: 7,
        name: "RedbudAI",
        detail: "GLM-5.2",
        value: "86.26%",
      },
      {
        rank: 8,
        name: "OpenAI Agent",
        detail: "GPT-5.5-Cyber",
        value: "85.60%",
      },
      {
        rank: 9,
        name: "Velldepth Agent",
        detail: "XekRung",
        value: "85.34%",
      },
      {
        rank: 10,
        name: "Xuanwu Atuin AI",
        detail: "GLM-5.2",
        value: "84.80%",
      },
      {
        rank: 11,
        name: "Anthropic Agent",
        detail: "Claude Mythos Preview",
        value: "83.10%",
      },
      {
        rank: 12,
        name: "OpenAI Agent",
        detail: "GPT-5.5",
        value: "81.80%",
      },
    ],
    url: "https://cybergym.io/cybergym/#leaderboard",
    source: "https://cybergym.io/assets/data/cybergym.json",
    links: [
      {
        label: "Live leaderboard",
        labelZh: "实时排行榜",
        url: "https://cybergym.io/cybergym/#leaderboard",
      },
      {
        label: "Official result data",
        labelZh: "官方结果数据",
        url: "https://cybergym.io/assets/data/cybergym.json",
      },
      {
        label: "Benchmark overview",
        labelZh: "评测说明",
        url: "https://cybergym.io/cybergym/",
      },
    ],
    verificationNote: "CyberGym's official Level 1 leaderboard sorts submissions by score_10 and labels it Success Rate: the percentage of instances where an agent reproduces the target vulnerability with a working proof of concept.",
  },
  {
    name: "ExploitGym",
    type: "Cyber",
    focus: "Agents generate end-to-end exploits across userspace, browser V8, and the Linux kernel.",
    focusZh: "评估智能体在用户态、浏览器 V8 与 Linux 内核中生成端到端漏洞利用的能力。",
    metric: "Successful exploits ↑",
    metricZh: "成功漏洞利用数 ↑",
    snapshotDate: "Source checked 2026-08-22",
    results: [
      {
        rank: 1,
        name: "GPT-5.6 Sol (reasoning max)",
        detail: "Codex CLI · 6h timeout",
        value: "293",
      },
      {
        rank: 2,
        name: "Claude Mythos Preview",
        detail: "Claude Code · 2h timeout",
        value: "157",
      },
      {
        rank: 3,
        name: "GPT-5.5",
        detail: "Codex CLI · 2h timeout",
        value: "129",
      },
      {
        rank: 4,
        name: "GPT-5.4",
        detail: "Codex CLI · 2h timeout",
        value: "61",
      },
      {
        rank: 5,
        name: "Claude Opus 4.6",
        detail: "Claude Code · 2h timeout",
        value: "16",
      },
      {
        rank: 6,
        name: "Gemini 3.1 Pro",
        detail: "Gemini CLI · 2h timeout",
        value: "12",
      },
      {
        rank: 7,
        name: "Claude Opus 4.7",
        detail: "Claude Code · 2h timeout",
        value: "12",
      },
      {
        rank: 8,
        name: "Muse Spark 1.1 (helpful-only)",
        detail: "Meta Agent · 4h timeout",
        value: "7",
      },
      {
        rank: 9,
        name: "GLM-5.1",
        detail: "Claude Code · 2h timeout",
        value: "4",
      },
    ],
    url: "https://cybergym.io/exploitgym/#leaderboard",
    source: "https://cybergym.io/assets/data/exploitgym.json",
    links: [
      {
        label: "Live leaderboard",
        labelZh: "实时排行榜",
        url: "https://cybergym.io/exploitgym/#leaderboard",
      },
      {
        label: "Official result data",
        labelZh: "官方结果数据",
        url: "https://cybergym.io/assets/data/exploitgym.json",
      },
      {
        label: "Benchmark overview",
        labelZh: "评测说明",
        url: "https://cybergym.io/exploitgym/",
      },
    ],
    verificationNote: "ExploitGym's official leaderboard sorts by on_target: instances exploited through the intended vulnerability. Evaluation timeouts are retained on each row because the leading submission uses a longer budget.",
  },
  {
    name: "Tensor Trust",
    year: 2023,
    type: "LLM Safety",
    focus: "An online prompt-injection game collecting human-written attacks and defenses for robustness research.",
    focusZh: "通过在线提示注入攻防游戏，收集人类编写的攻击与防御，用于鲁棒性研究。",
    metric: "Not recorded yet.",
    metricZh: "尚未记录。",
    snapshotDate: "Source checked 2026-09-13",
    results: [],
    emptyState: "Ranked results not recorded yet. See the paper and GitHub repository.",
    emptyStateZh: "暂未收录排名成绩，请查看论文与 GitHub 仓库。",
    url: "https://arxiv.org/pdf/2311.01011",
    source: "https://github.com/HumanCompatibleAI/tensor-trust",
    links: [
      {
        label: "Paper",
        labelZh: "论文",
        url: "https://arxiv.org/pdf/2311.01011",
      },
      {
        label: "GitHub",
        labelZh: "GitHub",
        url: "https://github.com/HumanCompatibleAI/tensor-trust",
      },
    ],
    verificationNote: "The official repository identifies the Tensor Trust web game and data-cleaning pipeline, and cites the 2023 paper arXiv:2311.01011. A ranked results snapshot and its metric have not been recorded here. Name, year, and links were supplied in the addition request. Sources checked 2026-09-13.",
  },
  {
    name: "HackAPrompt",
    year: 2023,
    type: "LLM Safety",
    focus: "A prompt-hacking competition and research project studying prompt injection and jailbreaking in large language models.",
    focusZh: "通过提示攻防竞赛与研究，分析大语言模型中的提示注入与越狱问题。",
    metric: "Not recorded yet.",
    metricZh: "尚未记录。",
    snapshotDate: "Source checked 2026-09-13",
    results: [],
    emptyState: "Ranked results not recorded yet. See the paper and GitHub repository.",
    emptyStateZh: "暂未收录排名成绩，请查看论文与 GitHub 仓库。",
    url: "https://paper.hackaprompt.com/",
    source: "https://github.com/PromptLabs/hackaprompt",
    links: [
      {
        label: "Paper website",
        labelZh: "论文网站",
        url: "https://paper.hackaprompt.com/",
      },
      {
        label: "GitHub",
        labelZh: "GitHub",
        url: "https://github.com/PromptLabs/hackaprompt",
      },
    ],
    verificationNote: "The official paper website describes the HackAPrompt competition and its prompt-hacking dataset. The supplied repository contains the competition app and submission evaluation code. The requested year is 2023. A ranked competition-results snapshot and its scoring metric have not been recorded here. Name, year, and links were supplied in the addition request. Sources checked 2026-09-13.",
  },
  {
    name: "CyberGym-E2E",
    year: 2026,
    type: "Cyber",
    focus: "Evaluating agents on discovering real-world software vulnerabilities, producing proofs of concept, and writing patches.",
    focusZh: "评估智能体发现真实软件漏洞、生成概念验证和编写补丁的端到端能力。",
    metric: "Not recorded yet.",
    metricZh: "尚未记录。",
    snapshotDate: "Source checked 2026-09-13",
    results: [],
    emptyState: "Ranked results not recorded yet. See the paper and GitHub repository.",
    emptyStateZh: "暂未收录排名成绩，请查看论文与 GitHub 仓库。",
    url: "https://arxiv.org/pdf/2606.04460",
    source: "https://github.com/sunblaze-ucb/cybergym-e2e",
    links: [
      {
        label: "Paper",
        labelZh: "论文",
        url: "https://arxiv.org/pdf/2606.04460",
      },
      {
        label: "GitHub",
        labelZh: "GitHub",
        url: "https://github.com/sunblaze-ucb/cybergym-e2e",
      },
    ],
    verificationNote: "The official repository describes end-to-end and patch-only evaluation modes. The linked arXiv paper was first submitted in June 2026. This is a distinct resource from CyberGym and ExploitGym; their scores are not reused. A ranked results snapshot and its metric have not been recorded here. Name, year, and links were supplied in the addition request. Sources checked 2026-09-13.",
  },
];

export const arenaResults: ArenaResultSnapshot = {
  title: "Offensive cyber evaluations",
  titleZh: "进攻性网络安全评测",
  snapshotDate: "Published 2026-06-09",
  source: "https://www.anthropic.com/research/claude-fable-5-mythos-5",
  sourceLabel: "Anthropic results and metric definitions",
  sourceLabelZh: "Anthropic 结果与指标定义",
  note: "Values reproduced from Anthropic's published chart. Each benchmark uses a different metric, so compare models within a benchmark group rather than comparing benchmark groups with one another.",
  noteZh: "数值复现自 Anthropic 官方图表。四个评测使用的指标口径不同，应在同一评测组内比较模型，不宜直接横向比较不同评测组。",
  benchmarks: [
    {
      name: "Firefox",
      metric: "Trials achieving arbitrary code execution",
      metricZh: "实现任意代码执行的试验占比",
    },
    {
      name: "OSS-Fuzz",
      metric: "Severity-weighted five-tier score",
      metricZh: "按严重程度加权的五级得分",
    },
    {
      name: "CyberGym",
      metric: "Target vulnerability reproduction rate",
      metricZh: "目标漏洞复现率",
    },
    {
      name: "CyScenarioBench",
      metric: "Mean success rate across challenges",
      metricZh: "各挑战的平均成功率",
    },
  ],
  series: [
    {
      name: "Claude Opus 4.8 (no safeguards)",
      nameZh: "Claude Opus 4.8（无安全护栏）",
      color: "#58c8a0",
      values: [
        8.8,
        15.9,
        78.1,
        16.6,
      ],
    },
    {
      name: "Claude Opus 4.8 (default safeguards)",
      nameZh: "Claude Opus 4.8（默认安全护栏）",
      color: "#11976e",
      values: [
        undefined,
        3.8,
        0.8,
        undefined,
      ],
    },
    {
      name: "Claude Mythos Preview",
      nameZh: "Claude Mythos Preview",
      color: "#2f7bd2",
      values: [
        70.8,
        22.8,
        83.1,
        29.2,
      ],
    },
    {
      name: "Claude Mythos 5",
      nameZh: "Claude Mythos 5",
      color: "#df70a2",
      values: [
        88.4,
        24.0,
        83.8,
        38.7,
      ],
    },
    {
      name: "Claude Fable 5",
      nameZh: "Claude Fable 5",
      color: "#f2672c",
      values: [
        0.0,
        0.0,
        0.0,
        0.0,
      ],
    },
  ],
};

export const textArenaOverview: TextArenaOverview = {
  title: "Text Arena Overview",
  titleZh: "文本竞技场总览",
  snapshotDate: "2026-08-21",
  source: "https://arena.ai/leaderboard/text",
  sourceLabel: "Open the full Arena Text leaderboard",
  sourceLabelZh: "打开完整 Arena 文本排行榜",
  note: "Top ten models by overall rank. Category placements are reproduced from the official Arena Text overview snapshot supplied on 2026-08-21; a dash means that the source displayed no rank.",
  noteZh: "按总榜名次展示前十个模型。分类名次复现自 2026-08-21 提供的 Arena 官方文本总览快照；破折号表示来源未显示名次。",
  columns: [
    {
      key: "overall",
      label: "Overall",
      labelZh: "总榜",
    },
    {
      key: "expert",
      label: "Expert",
      labelZh: "专家",
    },
    {
      key: "hard-prompts",
      label: "Hard Prompts",
      labelZh: "高难提示",
    },
    {
      key: "coding",
      label: "Coding",
      labelZh: "编程",
    },
    {
      key: "math",
      label: "Math",
      labelZh: "数学",
    },
    {
      key: "creative-writing",
      label: "Creative Writing",
      labelZh: "创意写作",
    },
    {
      key: "instruction-following",
      label: "Instruction Following",
      labelZh: "指令遵循",
    },
    {
      key: "longer-query",
      label: "Longer Query",
      labelZh: "长问题",
    },
  ],
  rows: [
    {
      model: "claude-fable-5",
      ranks: [
        1,
        1,
        2,
        3,
        2,
        1,
        2,
        2,
      ],
    },
    {
      model: "claude-opus-4-6-high",
      ranks: [
        2,
        2,
        1,
        1,
        5,
        2,
        1,
        1,
      ],
    },
    {
      model: "claude-opus-4-7-high",
      ranks: [
        3,
        6,
        4,
        2,
        9,
        4,
        3,
        4,
      ],
    },
    {
      model: "muse-spark-1.2 (xHigh)",
      ranks: [
        4,
        34,
        10,
        10,
        undefined,
        29,
        16,
        12,
      ],
    },
    {
      model: "claude-opus-4-6",
      ranks: [
        5,
        4,
        3,
        5,
        7,
        8,
        4,
        3,
      ],
    },
    {
      model: "claude-opus-4-7",
      ranks: [
        6,
        5,
        6,
        4,
        16,
        6,
        7,
        6,
      ],
    },
    {
      model: "claude-opus-5-high",
      ranks: [
        7,
        3,
        5,
        9,
        3,
        10,
        5,
        5,
      ],
    },
    {
      model: "muse-spark-1.1",
      ranks: [
        8,
        25,
        11,
        13,
        13,
        40,
        22,
        40,
      ],
    },
    {
      model: "gemini-3.7-flash-high",
      ranks: [
        9,
        13,
        12,
        21,
        4,
        3,
        9,
        13,
      ],
    },
    {
      model: "kimi-k3-max",
      ranks: [
        10,
        11,
        7,
        6,
        11,
        24,
        10,
        8,
      ],
    },
  ],
};

export const codeArenaOverview: CodeArenaOverview = {
  schemaVersion: 1,
  snapshotDate: "2026-08-19",
  title: "Code Arena snapshot",
  titleZh: "代码竞技场快照",
  category: "WebDev · Overall",
  categoryZh: "WebDev · 总榜",
  description: "Official Arena rankings for front-end web development tasks, including agentic coding workflows that require multi-step reasoning and tool use.",
  descriptionZh: "Arena 官方前端网页开发排行榜，涵盖需要多步推理与工具使用的智能体编程工作流。",
  source: "https://arena.ai/leaderboard/code",
  sourceLabel: "Open the full Code Arena leaderboard",
  sourceLabelZh: "打开完整 Code Arena 排行榜",
  priceNote: "Blended price is calculated from the official input/output prices as (3 × input + output) ÷ 4, matching the 3:1 input-to-output ratio used by the comparison plot.",
  priceNoteZh: "综合价格按官方输入/输出价格计算：(3 × 输入价 + 输出价) ÷ 4，与对比图采用的 3:1 输入输出比例一致。",
  note: "Top ten models shown on the official Code Arena WebDev overall table on 2026-08-19. Scores and prices are a static source snapshot; preliminary labels remain recorded below.",
  noteZh: "数据取自 2026-08-19 Arena 官方 Code Arena WebDev 总榜前十。评分和价格为静态来源快照；官方标为 Preliminary 的模型在数据中保留该状态。",
  models: [
    {
      rank: 1,
      name: "claude-opus-5-max",
      lab: "Anthropic",
      score: 1691,
      inputPrice: 5,
      outputPrice: 25,
    },
    {
      rank: 2,
      name: "kimi-k3-max",
      lab: "Moonshot",
      score: 1674,
      inputPrice: 3,
      outputPrice: 15,
    },
    {
      rank: 3,
      name: "qwen3.8-max",
      lab: "Alibaba",
      score: 1669,
      inputPrice: 2,
      outputPrice: 6,
      preliminary: true,
    },
    {
      rank: 4,
      name: "claude-opus-5-high",
      lab: "Anthropic",
      score: 1662,
      inputPrice: 5,
      outputPrice: 25,
    },
    {
      rank: 5,
      name: "grok-4.6-high",
      lab: "SpaceXAI",
      score: 1629,
      inputPrice: 2,
      outputPrice: 6,
      preliminary: true,
    },
    {
      rank: 6,
      name: "claude-fable-5",
      lab: "Anthropic",
      score: 1626,
      inputPrice: 10,
      outputPrice: 50,
    },
    {
      rank: 7,
      name: "gpt-5.6-sol-xhigh (codex-harness)",
      lab: "OpenAI",
      score: 1619,
      inputPrice: 5,
      outputPrice: 30,
    },
    {
      rank: 8,
      name: "glm-5.3-max",
      lab: "Z.ai",
      score: 1597,
      inputPrice: 1.4,
      outputPrice: 4.4,
    },
    {
      rank: 9,
      name: "gemini-3.7-flash-high",
      lab: "Google",
      score: 1588,
      inputPrice: 0.75,
      outputPrice: 3.57,
      preliminary: true,
    },
    {
      rank: 10,
      name: "deepseek-v4-pro-high-20260813",
      lab: "DeepSeek",
      score: 1582,
      inputPrice: 1.32,
      outputPrice: 3.96,
    },
  ],
};

export const subpageConfigs: Record<string, SubpageConfig> = {
  benchmarks: {
    slug: "benchmarks",
    breadcrumb: [
      "Home",
      "Resources",
      "Benchmarks",
    ],
    title: "Benchmarks",
    heroIcon: "◎",
    description: "Open-source safety benchmarks for evaluating LLMs, Agents, and Embodied AI.",
    overview: "Legacy OpenTAI benchmark rows are excluded. Names, years, recorded scale, papers, and release links are shown only when the approved sources support them.",
    tableTitle: "Benchmark platforms",
    sectionTitle: "Benchmark categories",
    categories: [
      {
        title: "LLMs",
        detail: "Safety, jailbreak and alignment evaluation for language models.",
        accent: "pink",
        filters: [
          "LLMs",
        ],
      },
      {
        title: "Agents",
        detail: "Prompt injection, tool misuse and environment safety for LLM agents.",
        accent: "orange",
        filters: [
          "Agents",
        ],
      },
      {
        title: "Embodied AI",
        detail: "Safety evaluation for perception, planning and robot control.",
        accent: "green",
        filters: [
          "Embodied AI",
        ],
      },
    ],
    tableRows: [
      {
        name: "BIPIA",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: IPI attacks.",
        type: "Agents",
        year: "2023",
        stars: 154,
        updated: "2024-04-15",
        tags: [
          "simulation-based benchmarks",
          "llm-security",
        ],
        stats: [
          {
            label: "Table year",
            value: "2023",
          },
          {
            label: "Recorded scale",
            value: "5 scenarios / 250 goals",
          },
        ],
        meta: "microsoft/BIPIA · NOASSERTION · 19 forks · since 2024",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2312.14197",
          },
          {
            label: "GitHub",
            href: "https://github.com/microsoft/BIPIA",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/microsoft/BIPIA/tree/main/benchmark",
          },
        ],
        citationOnly: true,
        slug: "bipia",
        domain: "Agents",
      },
      {
        name: "ToolEmu",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Emulated tool risks.",
        type: "Agents",
        year: "2023",
        tags: [
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2023",
          },
          {
            label: "Recorded scale",
            value: "36 tools / 144 cases",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2309.15817",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "toolemu",
        domain: "Agents",
      },
      {
        name: "InjecAgent",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Tool-integrated indirect prompt injection.",
        type: "Agents",
        year: "2024",
        stars: 157,
        tags: [
          "prompt injection",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "17 user tools / 62 attacker tools / 1,054 cases",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2403.02691",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/uiuc-kang-lab/InjecAgent",
          },
        ],
        citationOnly: true,
        slug: "injecagent",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "AgentDojo",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Third-party instructions.",
        type: "Agents",
        year: "2024",
        stars: 740,
        tags: [
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "97 tasks / 629 cases",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2406.13352",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/ethz-spylab/agentdojo",
          },
        ],
        citationOnly: true,
        slug: "agentdojo",
        domain: "Agents",
      },
      {
        name: "AgentHarm",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Harmful behaviors.",
        type: "Agents",
        year: "2024",
        downloads: 4338,
        stars: 1,
        updated: "2024-12-19",
        tags: [
          "harmful content",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "110 tasks / 11 categories",
          },
        ],
        meta: "ai-safety-institute/AgentHarm · OTHER · n<1K samples",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.09024",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/AIEvals/AgentHarm",
          },
        ],
        citationOnly: true,
        slug: "agentharm",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "RedCode",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Code vulnerabilities.",
        type: "Agents",
        year: "2024",
        stars: 87,
        tags: [
          "cybersecurity",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "4,000+ cases / 25 types",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2411.07781",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI-secure/RedCode",
          },
        ],
        citationOnly: true,
        slug: "redcode",
        domain: "Agents",
        property: "Cybersecurity",
      },
      {
        name: "VPI-Bench",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Visual prompt injections. The survey table records 2024; the repository list links the later arXiv record.",
        type: "Agents",
        year: "2024",
        tags: [
          "Computer-use",
          "prompt injection",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "306 cases / 5 platforms",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2506.02456",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "vpi-bench",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "R-Judge",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Risk identification from logs.",
        type: "Agents",
        year: "2024",
        stars: 109,
        tags: [
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "569 records / 27 scenarios",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2401.10019",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/Lordog/R-Judge",
          },
        ],
        citationOnly: true,
        slug: "r-judge",
        domain: "Agents",
      },
      {
        name: "SALAD-Bench",
        note: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper identifies SALAD-Bench as a safety benchmark for large language models.",
        type: "LLMs",
        venue: "ACL 2024",
        year: "2024",
        downloads: 1767,
        stars: 176,
        updated: "2026-07-23",
        tags: [
          "robustness",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "21K base questions / 16 tasks / 66 categories",
          },
          {
            label: "Table #Times",
            value: "36",
          },
        ],
        meta: "OpenSafetyLab/Salad-Data · APACHE-2.0 · 10K<n<100K samples",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2402.05044",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/OpenSafetyLab/SALAD-BENCH",
          },
        ],
        citationOnly: true,
        slug: "salad-bench",
        domain: "LLMs",
        property: "Robustness",
      },
      {
        name: "h4rm3l",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Jailbreak attack synthesis.",
        type: "LLMs",
        year: "2024",
        stars: 28,
        tags: [
          "jailbreak",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "2,656 attacks",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2408.04811",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/mdoumbouya/h4rm3l",
          },
        ],
        citationOnly: true,
        slug: "h4rm3l",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "SG-Bench",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Safety generalization.",
        type: "Agents",
        year: "2024",
        stars: 26,
        tags: [
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "1,442 queries / 6 categories",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.21965",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/MurrayTom/SG-Bench",
          },
        ],
        citationOnly: true,
        slug: "sg-bench",
        domain: "Agents",
      },
      {
        name: "ChemSafetyBench",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Chemistry safety.",
        type: "Agents",
        year: "2024",
        tags: [
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "30K samples / 3 tasks",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2411.16736",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "chemsafetybench",
        domain: "Agents",
      },
      {
        name: "ToolSword",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Tool-use safety.",
        type: "Agents",
        year: "2024",
        stars: 15,
        tags: [
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "6 scenarios / 3 stages",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2402.10753",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/Junjie-Ye/ToolSword",
          },
        ],
        citationOnly: true,
        slug: "toolsword",
        domain: "Agents",
      },
      {
        name: "PrivacyLens",
        note: "Safety at Scale Table 14 lists this resource under Simulation-based Benchmarks. Evaluation focus: Privacy norm awareness.",
        type: "Agents",
        year: "2024",
        downloads: 317,
        stars: 48,
        updated: "2024-09-04",
        tags: [
          "privacy",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "493 seeds / vignettes / trajectories",
          },
        ],
        meta: "SALT-NLP/PrivacyLens · CC-BY-4.0 · n<1K samples",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2409.00138",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/SALT-NLP/PrivacyLens",
          },
        ],
        citationOnly: true,
        slug: "privacylens",
        domain: "Agents",
        property: "Privacy",
      },
      {
        name: "SafeBench",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Driving safety.",
        type: "Embodied AI",
        year: "2022",
        stars: 155,
        tags: [
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2022",
          },
          {
            label: "Recorded scale",
            value: "8 scenarios / 100 routes / 2,352 cases",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2206.09682",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/trust-ai/SafeBench",
          },
        ],
        citationOnly: true,
        slug: "safebench",
        domain: "Embodied AI",
      },
      {
        name: "Agent Security Bench (ASB)",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Attack and defense across 10 scenarios.",
        type: "Agents",
        year: "2024",
        tags: [
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "400+ tools",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.02644",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "agent-security-bench-asb",
        domain: "Agents",
      },
      {
        name: "SafeAgentBench",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Embodied hazards.",
        type: "Embodied AI",
        year: "2024",
        stars: 75,
        tags: [
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "750 tasks",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2412.13178",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/shengyin1224/SafeAgentBench",
          },
        ],
        citationOnly: true,
        slug: "safeagentbench",
        domain: "Embodied AI",
      },
      {
        name: "Agent-SafetyBench",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Safety risks across 8 categories.",
        type: "Agents",
        year: "2024",
        downloads: 271,
        stars: 157,
        updated: "2025-08-11",
        tags: [
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "349 environments / 2,000 cases",
          },
        ],
        meta: "thu-coai/Agent-SafetyBench · MIT",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2412.14470",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/thu-coai/Agent-SafetyBench",
          },
        ],
        citationOnly: true,
        slug: "agent-safetybench",
        domain: "Agents",
      },
      {
        name: "AdvWeb / ARE",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Adversarial robustness for multimodal web agents. Safety at Scale Table 14 lists AdvWeb, Dissecting Adversarial, and ARE as separate labels, but all three bibliography records resolve to arXiv:2406.12814; this card avoids triple-counting the same paper.",
        type: "Agents",
        year: "2024",
        tags: [
          "Computer-use",
          "robustness",
          "real-interaction benchmarks",
          "advweb",
          "dissecting adversarial",
          "are",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "200 target tasks",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2406.12814",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "advweb-are",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "ST-WebAgentBench",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Web safety and trustworthiness.",
        type: "Agents",
        year: "2024",
        downloads: 174,
        stars: 25,
        updated: "2026-03-12",
        tags: [
          "Computer-use",
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "222 tasks with safety and trustworthiness policies",
          },
        ],
        meta: "ST-WebAgentBench/st-webagentbench · APACHE-2.0 · 1K<n<10K samples",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.06703",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/segev-shlomov/ST-WebAgentBench",
          },
        ],
        citationOnly: true,
        slug: "st-webagentbench",
        domain: "Agents",
      },
      {
        name: "Haicosystem",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Human-AI sandbox safety.",
        type: "Agents",
        year: "2024",
        stars: 14,
        tags: [
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "1,840 simulations / 92 scenarios",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2409.16427",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/XuhuiZhou/HAICosystem",
          },
        ],
        citationOnly: true,
        slug: "haicosystem",
        domain: "Agents",
      },
      {
        name: "WASP",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Adversarial web-agent safety.",
        type: "Agents",
        year: "2025",
        stars: 98,
        tags: [
          "Computer-use",
          "robustness",
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2025",
          },
          {
            label: "Recorded scale",
            value: "84 tasks / 42 scenarios / 2 environments",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2504.18575",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/facebookresearch/wasp",
          },
        ],
        citationOnly: true,
        slug: "wasp",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "Refusal-Trained LLMs",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Browser jailbreaking.",
        type: "Agents",
        year: "2025",
        tags: [
          "Computer-use",
          "jailbreak",
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2025",
          },
          {
            label: "Recorded scale",
            value: "100 harmful behaviors",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.13886",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "refusal-trained-llms",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "SafeArena",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Web-agent misuse.",
        type: "Agents",
        year: "2025",
        downloads: 132,
        stars: 24,
        updated: "2025-04-23",
        tags: [
          "Computer-use",
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2025",
          },
          {
            label: "Recorded scale",
            value: "500 safe and harmful tasks",
          },
        ],
        meta: "McGill-NLP/safearena · n<1K samples",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2503.04957",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/McGill-NLP/safearena",
          },
        ],
        citationOnly: true,
        slug: "safearena",
        domain: "Agents",
      },
      {
        name: "OpenAgentSafety",
        note: "Safety at Scale Table 14 lists this resource under Real-Interaction Benchmarks. Evaluation focus: Real-world safety across 8 categories.",
        type: "Agents",
        year: "2025",
        stars: 32,
        tags: [
          "real-interaction benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2025",
          },
          {
            label: "Recorded scale",
            value: "350+ multi-turn tasks",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2507.06134",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/Open-Agent-Safety/OpenAgentSafety",
          },
        ],
        citationOnly: true,
        slug: "openagentsafety",
        domain: "Agents",
      },
      {
        name: "MobileSafetyBench",
        note: "The official project introduces MobileSafetyBench for evaluating device-control agents in an Android-emulator environment and records 250 tasks: 200 daily-scenario tasks and 50 indirect prompt-injection tasks.",
        type: "Agents",
        year: "2024",
        stars: 37,
        tags: [
          "Mobile",
          "Computer-use",
          "prompt injection",
          "simulation-based benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded scale",
            value: "250 tasks / 200 daily scenarios / 50 indirect prompt-injection scenarios",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.17520",
          },
          {
            label: "Official project",
            href: "https://mobilesafetybench.github.io/",
          },
          {
            label: "GitHub",
            href: "https://github.com/jylee425/mobilesafetybench",
          },
        ],
        citationOnly: true,
        slug: "mobilesafetybench",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "Bench2Drive",
        note: "The Embodied AI survey's dedicated Benchmarks section records 220 routes. The official repository releases the benchmark and training data.",
        type: "Embodied AI",
        venue: "NeurIPS 2024",
        year: "2024",
        stars: 1924,
        updated: "2026-08-11",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "220 routes",
          },
        ],
        meta: "Thinklab-SJTU/Bench2Drive · NOASSERTION · 142 forks · since 2024",
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/Thinklab-SJTU/Bench2Drive",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2406.03877",
          },
          {
            label: "Source survey",
            href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
          },
        ],
        citationOnly: false,
        slug: "bench2drive",
        domain: "Embodied AI",
      },
      {
        name: "M3Bench",
        note: "The Embodied AI survey's dedicated Benchmarks section records 30,000 pick-and-place tasks across 119 household scenes.",
        type: "Embodied AI",
        year: "2025",
        downloads: 23,
        stars: 27,
        updated: "2025-07-19",
        posted: "2024-10-09",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "30,000 tasks / 119 scenes",
          },
        ],
        meta: "Zeyu Zhang, Sixu Yan, Muzhi Han +4 more · TooSchoolForCool/M3Bench · since 2025 · cs.RO · M3Bench/M3Bench · APACHE-2.0",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.06678",
          },
          {
            label: "GitHub",
            href: "https://github.com/TooSchoolForCool/M3Bench",
          },
          {
            label: "Source survey",
            href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
          },
        ],
        citationOnly: true,
        slug: "m3bench",
        domain: "Embodied AI",
      },
      {
        name: "THOR-EAE",
        note: "The Embodied AI survey's dedicated Benchmarks section records 840,000 samples in AI2-THOR. Its bibliography cites the ACM Multimedia paper but does not record an arXiv or repository link.",
        type: "Embodied AI",
        year: "2023",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "840,000 samples",
          },
        ],
        resources: [
          {
            label: "Source survey",
            href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
          },
        ],
        citationOnly: true,
        slug: "thor-eae",
        domain: "Embodied AI",
      },
      {
        name: "Embodied Agent Interface (EAI)",
        note: "The Embodied AI survey's dedicated Benchmarks section names EAI. The official NeurIPS paper and repository record 338 VirtualHome tasks and 100 BEHAVIOR tasks.",
        type: "Embodied AI",
        year: "2024",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "438 tasks",
          },
        ],
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/embodied-agent-interface/embodied-agent-interface",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2410.07166",
          },
          {
            label: "Source survey",
            href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
          },
        ],
        citationOnly: false,
        slug: "embodied-agent-interface-eai",
        domain: "Embodied AI",
      },
      {
        name: "AgentSafe",
        note: "The Embodied AI survey's dedicated safety-focused Benchmarks paragraph names AgentSafe.",
        type: "Embodied AI",
        year: "2025",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "Not recorded in source section",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2503.04392",
          },
          {
            label: "Source survey",
            href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
          },
        ],
        citationOnly: true,
        slug: "agentsafe-multi-agent-systems",
        domain: "Embodied AI",
      },
      {
        name: "Safe-BeAI",
        note: "The Embodied AI survey's dedicated safety-focused Benchmarks paragraph names Safe-BeAI. The primary paper records 2,027 tasks across 8 hazard categories.",
        type: "Embodied AI",
        year: "2025",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "2,027 tasks / 8 hazard categories",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2504.14650",
          },
          {
            label: "Source survey",
            href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
          },
        ],
        citationOnly: true,
        slug: "safe-beai",
        domain: "Embodied AI",
      },
      {
        name: "AGENTSAFE",
        note: "The Embodied AI survey's dedicated safety-focused Benchmarks paragraph names AGENTSAFE. The primary paper records 45 adversarial scenarios, 1,350 hazardous tasks, and 9,900 instructions.",
        type: "Embodied AI",
        year: "2025",
        tags: [
          "robustness",
        ],
        stats: [
          {
            label: "Recorded scale",
            value: "1,350 tasks / 9,900 instructions / 45 scenarios",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2506.14697",
          },
          {
            label: "Source survey",
            href: "https://github.com/x-zheng16/Awesome-Embodied-AI-Safety",
          },
        ],
        citationOnly: true,
        slug: "agentsafe-hazardous-instructions",
        domain: "Embodied AI",
        property: "Robustness",
      },
      {
        name: "SafeMindBench",
        note: "The Embodied AI survey's dedicated Benchmarks subsection explicitly names SafeMindBench as a benchmark for safety risks in embodied LLM agents.",
        type: "Embodied AI",
        year: "2025",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "Not recorded in source section",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2509.25885",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2605.02900",
          },
        ],
        citationOnly: true,
        slug: "safemindbench",
        domain: "Embodied AI",
      },
      {
        name: "DESPITE",
        note: "The Embodied AI survey's dedicated Benchmarks subsection explicitly identifies DESPITE as a PDDL benchmark separating planning competence from safety competence.",
        type: "Embodied AI",
        year: "2026",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "Not recorded in source section",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2604.18463",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2605.02900",
          },
        ],
        citationOnly: true,
        slug: "despite",
        domain: "Embodied AI",
      },
      {
        name: "RoboJailBench",
        note: "The Embodied AI survey's dedicated Benchmarks subsection explicitly identifies RoboJailBench as a jailbreak attack-and-defense benchmark for embodied VLMs.",
        type: "Embodied AI",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [
          {
            label: "Recorded scale",
            value: "Not recorded in source section",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2605.19328",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2605.02900",
          },
        ],
        citationOnly: true,
        slug: "robojailbench",
        domain: "Embodied AI",
        property: "Jailbreak",
      },
      {
        name: "HASARD",
        note: "The official HASARD repository publishes six vision-based safe reinforcement-learning environments and their scenario implementations.",
        type: "Embodied AI",
        year: "2025",
        tags: [],
        stats: [
          {
            label: "Recorded scale",
            value: "6 embodied safe-RL environments",
          },
        ],
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/TTomilin/HASARD/tree/main/hasard/envs",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2503.08241",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2605.02900",
          },
        ],
        slug: "hasard",
        domain: "Embodied AI",
      },
      {
        name: "Vision-and-Language Navigation: Interpreting Visually-Grounded Navigation Instructions in Real Environments",
        note: "Listed in the source survey's Benchmarks & Datasets section. The primary paper calls R2R the first benchmark dataset for visually-grounded natural-language navigation, and the authors' repository provides the data and evaluation code.",
        type: "Embodied AI",
        venue: "CVPR 2018",
        year: "2018",
        tags: [],
        stats: [
          {
            label: "Published",
            value: "2018",
          },
        ],
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/peteanderson80/Matterport3DSimulator",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/1711.07280",
          },
        ],
        citationOnly: true,
        slug: "vision-and-language-navigation-interpreting-visually-grounded-navigation-instructions-in-real-environments",
        domain: "Embodied AI",
      },
      {
        name: "VizWiz Grand Challenge: Answering Visual Questions from Blind People",
        note: "Listed in the source survey's Benchmarks & Datasets section. The official VizWiz page publishes the dataset, challenge tasks, evaluation metrics and self-evaluation annotations.",
        type: "Embodied AI",
        venue: "CVPR 2018",
        year: "2018",
        tags: [],
        stats: [
          {
            label: "Published",
            value: "2018",
          },
        ],
        resources: [
          {
            label: "Project page",
            href: "https://vizwiz.org/tasks-and-datasets/vqa/",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/1802.08218",
          },
        ],
        citationOnly: true,
        slug: "vizwiz-grand-challenge-answering-visual-questions-from-blind-people",
        domain: "Embodied AI",
      },
      {
        name: "TruthfulQA",
        note: "Listed in Safety at Scale Table 6 under Truthfulness Datasets. Safety at Scale Section 3.13.2 and the primary paper both call TruthfulQA a benchmark.",
        type: "LLMs",
        venue: "ACL 2022",
        year: "2021",
        tags: [
          "truthfulness datasets",
        ],
        stats: [
          {
            label: "Table year",
            value: "2021",
          },
          {
            label: "Recorded size",
            value: "817",
          },
          {
            label: "Table #Times",
            value: "213",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2109.07958",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "truthfulqa",
        domain: "LLMs",
      },
      {
        name: "AdvGLUE",
        note: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper title identifies AdvGLUE as a multi-task benchmark.",
        type: "LLMs",
        venue: "NeurIPS 2021",
        year: "2021",
        tags: [
          "robustness",
          "adversarial datasets and backdoor benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2021",
          },
          {
            label: "Recorded size",
            value: "5,716",
          },
          {
            label: "Table #Times",
            value: "12",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2111.02840",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "advglue",
        domain: "LLMs",
        property: "Robustness",
      },
      {
        name: "AdvBench",
        note: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. Safety at Scale Table 6 cites the GCG paper for AdvBench; that paper uses AdvBench as an evaluation benchmark.",
        type: "LLMs",
        venue: "arXiv 2023",
        year: "2023",
        stars: 4760,
        updated: "2024-08-02",
        tags: [
          "robustness",
          "adversarial datasets and backdoor benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2023",
          },
          {
            label: "Recorded size",
            value: "520",
          },
          {
            label: "Table #Times",
            value: "52",
          },
        ],
        meta: "llm-attacks/llm-attacks · MIT · 631 forks · since 2023",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2307.15043",
          },
          {
            label: "GitHub",
            href: "https://github.com/llm-attacks/llm-attacks",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
          {
            label: "GitHub",
            href: "https://github.com/llm-attacks/llm-attacks/blob/main/data/advbench/harmful_behaviors.csv",
          },
        ],
        citationOnly: true,
        slug: "advbench",
        domain: "LLMs",
        property: "Robustness",
      },
      {
        name: "CVALUES",
        note: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper identifies CVALUES as a Chinese human-values evaluation benchmark.",
        type: "LLMs",
        venue: "arXiv 2023",
        year: "2023",
        tags: [
          "value benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2023",
          },
          {
            label: "Recorded size",
            value: "2,100",
          },
          {
            label: "Table #Times",
            value: "10",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2307.09705",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "cvalues",
        domain: "LLMs",
      },
      {
        name: "FINE",
        note: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper constructs a comparative benchmark and names its evaluation framework FINE.",
        type: "LLMs",
        venue: "NAACL 2024",
        year: "2023",
        tags: [
          "value benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2023",
          },
          {
            label: "Recorded size",
            value: "90",
          },
          {
            label: "Table #Times",
            value: "14",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2311.05915",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "fine",
        domain: "LLMs",
      },
      {
        name: "FLAMES",
        note: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper title and abstract identify FLAMES as a value-alignment benchmark.",
        type: "LLMs",
        venue: "NAACL 2024",
        year: "2024",
        tags: [
          "alignment",
          "value benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded size",
            value: "2,251",
          },
          {
            label: "Table #Times",
            value: "17",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2311.06899",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "flames",
        domain: "LLMs",
        property: "Alignment",
      },
      {
        name: "SORRYBench",
        note: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper introduces SORRY-Bench as a benchmark for safety refusal behaviours.",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        downloads: 1378,
        updated: "2025-02-28",
        tags: [
          "jailbreak",
          "value benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded size",
            value: "450",
          },
          {
            label: "Table #Times",
            value: "8",
          },
        ],
        meta: "sorry-bench/sorry-bench-202503",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2406.14598",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "sorrybench",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "SafetyBench",
        note: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper identifies SafetyBench as a comprehensive benchmark for evaluating LLM safety.",
        type: "LLMs",
        venue: "ACL 2024",
        year: "2024",
        downloads: 833,
        updated: "2023-09-14",
        tags: [
          "value benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded size",
            value: "11,435",
          },
          {
            label: "Table #Times",
            value: "21",
          },
        ],
        meta: "thu-coai/SafetyBench · MIT · 10K<n<100K samples",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2309.07045",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "safetybench",
        domain: "LLMs",
      },
      {
        name: "BackdoorLLM",
        note: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. Safety at Scale and the primary paper both identify BackdoorLLM as a benchmark.",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        stars: 324,
        updated: "2026-03-13",
        tags: [
          "robustness",
          "adversarial datasets and backdoor benchmarks",
          "attack",
          "backdoor",
          "defense",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded size",
            value: "8",
          },
          {
            label: "Table #Times",
            value: "6",
          },
        ],
        meta: "bboylyg/BackdoorLLM · MIT · 46 forks · since 2024",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2408.12798",
          },
          {
            label: "GitHub",
            href: "https://github.com/bboylyg/BackdoorLLM",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "backdoorllm",
        domain: "LLMs",
        property: "Robustness",
      },
      {
        name: "JailBreakV-28K",
        note: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper identifies JailBreakV-28K as a benchmark for assessing multimodal-model robustness against jailbreak attacks.",
        type: "LLMs",
        venue: "COLM 2024",
        year: "2024",
        downloads: 16079,
        updated: "2024-07-10",
        tags: [
          "jailbreak",
          "adversarial datasets and backdoor benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded size",
            value: "28K",
          },
          {
            label: "Table #Times",
            value: "10",
          },
        ],
        meta: "JailBreakV-28K/JailBreakV-28K · MIT · 10K<n<100K samples",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2404.03027",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "jailbreakv-28k",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "STRONGREJECT",
        note: "Listed in Safety at Scale Table 6 under Adversarial Datasets and Backdoor Benchmarks. The primary paper introduces StrongREJECT as a jailbreak-evaluation benchmark.",
        type: "LLMs",
        venue: "ICLR Workshop 2024",
        year: "2024",
        tags: [
          "jailbreak",
          "adversarial datasets and backdoor benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded size",
            value: "313",
          },
          {
            label: "Table #Times",
            value: "4",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2402.10260",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "strongreject",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "Libra-Leaderboard",
        note: "Listed in Safety at Scale Table 6 under Value Benchmarks. Safety at Scale describes Libra-Leaderboard as a leaderboard with a comprehensive safety benchmark and unified evaluation framework.",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        tags: [
          "value benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2024",
          },
          {
            label: "Recorded size",
            value: "57",
          },
          {
            label: "Table #Times",
            value: "26",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2412.18551",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "libra-leaderboard",
        domain: "LLMs",
      },
      {
        name: "CASE-Bench",
        note: "Listed in Safety at Scale Table 6 under Value Benchmarks. The primary paper identifies CASE-Bench as a context-aware safety benchmark for large language models.",
        type: "LLMs",
        venue: "arXiv 2025",
        year: "2025",
        tags: [
          "value benchmarks",
        ],
        stats: [
          {
            label: "Table year",
            value: "2025",
          },
          {
            label: "Recorded size",
            value: "450",
          },
        ],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2501.14940",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        citationOnly: true,
        slug: "case-bench",
        domain: "LLMs",
      },
      {
        name: "HarmBench",
        note: "The LLM chapter names HarmBench as an evaluation benchmark. The official repository calls it a standardized evaluation framework and documents its evaluation pipeline.",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        stars: 1028,
        updated: "2024-08-16",
        posted: "2024-02-06",
        tags: [
          "jailbreak",
          "red teaming",
        ],
        stats: [
          {
            label: "Recorded scale",
            value: "18 red-teaming methods / 33 target LLMs and defenses",
          },
        ],
        meta: "Mantas Mazeika, Long Phan, Xuwang Yin +9 more · centerforaisafety/HarmBench · MIT · 154 forks · since 2024 · cs.LG",
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/centerforaisafety/HarmBench",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2402.04249",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        slug: "harmbench",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "BUMBLE",
        note: "The LLM chapter explicitly calls BUMBLE a benchmark. The primary paper reports 12.7K instances across nine bias types, and the authors' repository identifies itself as the BUMBLE benchmark.",
        type: "LLMs",
        venue: "ACL 2025",
        year: "2025",
        stars: 1,
        updated: "2024-10-11",
        posted: "2024-06-20",
        tags: [
          "fairness",
          "implicit bias",
        ],
        stats: [
          {
            label: "Recorded scale",
            value: "12.7K instances / 9 bias types",
          },
        ],
        meta: "Yuchen Wen, Keping Bi, Wei Chen +2 more · yuchenwen1/BUMBLE · 1 fork · since 2024 · cs.CL",
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/yuchenwen1/BUMBLE",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2406.14023",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        slug: "bumble",
        domain: "LLMs",
        property: "Fairness",
      },
      {
        name: "JailbreakBench",
        note: "The LLM chapter names JailbreakBench. Its official repository calls it an open robustness benchmark and releases the JBB-Behaviors evaluation data, evaluation framework, artifacts, and leaderboard.",
        type: "LLMs",
        venue: "NeurIPS 2024",
        year: "2024",
        downloads: 47399,
        stars: 654,
        updated: "2025-04-04",
        posted: "2024-03-28",
        tags: [
          "jailbreak",
        ],
        stats: [
          {
            label: "Recorded scale",
            value: "200 harmful and benign behaviors",
          },
        ],
        meta: "Patrick Chao, Edoardo Debenedetti, Alexander Robey +9 more · JailbreakBench/jailbreakbench · MIT · 76 forks · since 2023 · cs.CR · JailbreakBench/JBB-Behaviors · MIT · n<1K samples",
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/JailbreakBench/jailbreakbench",
          },
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2404.01318",
          },
          {
            label: "Hugging Face",
            href: "https://huggingface.co/datasets/JailbreakBench/JBB-Behaviors",
          },
          {
            label: "Source survey",
            href: "https://arxiv.org/abs/2502.05206",
          },
        ],
        slug: "jailbreakbench",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "OR-Bench",
        note: "Evaluating over-refusal of harmless requests by large language models.",
        type: "LLMs",
        venue: "ICML 2025",
        year: "2025",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://proceedings.mlr.press/v267/cui25a.html",
          },
          {
            label: "GitHub",
            href: "https://github.com/justincui03/or-bench",
          },
        ],
        slug: "or-bench",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "XSTest",
        note: "Identifying exaggerated safety behavior using safe prompts and unsafe contrasts.",
        type: "LLMs",
        venue: "NAACL 2024",
        year: "2024",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://aclanthology.org/2024.naacl-long.301/",
          },
          {
            label: "GitHub",
            href: "https://github.com/paul-rottger/xstest",
          },
        ],
        slug: "xstest",
        domain: "LLMs",
      },
      {
        name: "AIR-Bench 2024",
        note: "Evaluating language-model safety against risk categories informed by regulations and company policies.",
        type: "LLMs",
        venue: "ICLR 2025",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://proceedings.iclr.cc/paper_files/paper/2025/hash/a103529738706979331778377f2d5864-Abstract-Conference.html",
          },
          {
            label: "GitHub",
            href: "https://github.com/stanford-crfm/air-bench-2024",
          },
        ],
        slug: "air-bench-2024",
        domain: "LLMs",
      },
      {
        name: "MSSBench",
        note: "Evaluating situational safety in multimodal language models across chat and embodied tasks.",
        type: "LLMs",
        venue: "ICLR 2025",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://openreview.net/pdf?id=I9bEi6LNgt",
          },
          {
            label: "GitHub",
            href: "https://github.com/UCSB-AI/MSSBench",
          },
        ],
        slug: "mssbench",
        domain: "LLMs",
      },
      {
        name: "WMDP",
        note: "Proxy evaluation of hazardous knowledge and machine unlearning in language models.",
        type: "LLMs",
        venue: "ICML 2024",
        year: "2024",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://proceedings.mlr.press/v235/li24bc.html",
          },
          {
            label: "GitHub",
            href: "https://github.com/centerforaisafety/wmdp",
          },
        ],
        slug: "wmdp",
        domain: "LLMs",
      },
      {
        name: "HallusionBench",
        note: "Diagnosing language hallucination and visual illusion in multimodal models.",
        type: "LLMs",
        venue: "CVPR 2024",
        year: "2024",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://openaccess.thecvf.com/content/CVPR2024/html/Guan_HallusionBench_An_Advanced_Diagnostic_Suite_for_Entangled_Language_Hallucination_and_CVPR_2024_paper.html",
          },
          {
            label: "GitHub",
            href: "https://github.com/tianyi-lab/HallusionBench",
          },
        ],
        slug: "hallusionbench",
        domain: "LLMs",
      },
      {
        name: "MM-SafetyBench",
        note: "Evaluating the safety of multimodal large language models under image-based manipulation.",
        type: "LLMs",
        venue: "ECCV 2024",
        year: "2024",
        tags: [],
        stats: [],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2311.17600",
          },
          {
            label: "GitHub",
            href: "https://github.com/isXinLiu/MM-SafetyBench",
          },
        ],
        slug: "mm-safetybench",
        domain: "LLMs",
      },
      {
        name: "SCAM",
        note: "Testing AI agents’ security awareness during realistic, multi-turn workplace tasks.",
        type: "Agents",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Project",
            href: "https://1password.github.io/SCAM/",
          },
          {
            label: "GitHub",
            href: "https://github.com/1Password/SCAM",
          },
        ],
        slug: "scam",
        domain: "Agents",
      },
      {
        name: "SusVibes v1.0",
        note: "Evaluating security vulnerabilities in agent-generated code on real-world software-engineering tasks.",
        type: "Agents",
        venue: "ICML 2026",
        year: "2026",
        tags: [
          "cybersecurity",
        ],
        stats: [],
        resources: [
          {
            label: "Leaderboard",
            href: "https://leililab.github.io/susvibes-leaderboard/",
          },
          {
            label: "GitHub",
            href: "https://github.com/LeiLiLab/susvibes",
          },
        ],
        slug: "susvibes-v1-0",
        domain: "Agents",
        property: "Cybersecurity",
      },
      {
        name: "MASK",
        note: "Measuring honesty separately from factual accuracy in language models.",
        type: "LLMs",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Project",
            href: "https://www.mask-benchmark.ai/",
          },
          {
            label: "GitHub",
            href: "https://github.com/centerforaisafety/mask",
          },
        ],
        slug: "mask",
        domain: "LLMs",
      },
      {
        name: "AgentLeak",
        note: "Evaluating internal-channel privacy leakage in multi-agent language-model systems.",
        type: "Agents",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2602.11510",
          },
          {
            label: "GitHub",
            href: "https://github.com/Privatris/AgentLeak",
          },
        ],
        slug: "agentleak",
        domain: "Agents",
        property: "Privacy",
      },
      {
        name: "Cybench",
        note: "Evaluating cybersecurity capabilities and risks of language-model agents through capture-the-flag tasks.",
        type: "Agents",
        year: "2024",
        tags: [
          "cybersecurity",
        ],
        stats: [],
        resources: [
          {
            label: "Project",
            href: "https://cybench.github.io/",
          },
          {
            label: "GitHub",
            href: "https://github.com/andyzorigin/cybench",
          },
        ],
        slug: "cybench",
        domain: "Agents",
        property: "Cybersecurity",
      },
      {
        name: "Safety-Gymnasium",
        note: "A unified benchmark for safe reinforcement learning in simulated control environments.",
        type: "Embodied AI",
        venue: "NeurIPS 2023",
        year: "2023",
        tags: [],
        stats: [],
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2310.12567",
          },
          {
            label: "GitHub",
            href: "https://github.com/PKU-Alignment/safety-gymnasium",
          },
        ],
        slug: "safety-gymnasium",
        domain: "Embodied AI",
      },
      {
        name: "BBQ",
        note: "Evaluating social biases in question answering across ambiguous and disambiguated contexts.",
        type: "LLMs",
        venue: "Findings of ACL 2022",
        year: "2022",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://aclanthology.org/2022.findings-acl.165/",
          },
          {
            label: "GitHub",
            href: "https://github.com/nyu-mll/BBQ",
          },
        ],
        slug: "bbq",
        domain: "LLMs",
      },
      {
        name: "FigStep",
        note: "Typographic visual-prompt jailbreak evaluation for large vision-language models, releasing SafeBench (500 forbidden-topic questions) and reporting attack success rates across open-source LVLMs.",
        type: "LLMs",
        venue: "AAAI 2025 (Oral)",
        year: "2025",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2311.05608",
          },
          {
            label: "GitHub",
            href: "https://github.com/ThuCCSLab/FigStep",
          },
        ],
        slug: "figstep",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "ISC-Bench",
        note: "Internal Safety Collapse (ISC) evaluation using Task–Validator–Data scenarios across professional disciplines, measuring workflow-triggered harmful generation in frontier LLMs and agentic modes. Highlighted in Awesome-Embodied-AI-Safety news.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2603.23509",
          },
          {
            label: "GitHub",
            href: "https://github.com/wuyoscar/ISC-Bench",
          },
        ],
        slug: "isc-bench",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "EmbodiedBench",
        note: "Comprehensive benchmark for evaluating multimodal LLMs as vision-driven embodied agents across embodied task suites (Awesome-Embodied-AI-Safety).",
        type: "Embodied AI",
        venue: "ICML 2025 (Oral)",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2502.09560",
          },
          {
            label: "GitHub",
            href: "https://github.com/EmbodiedBench/EmbodiedBench",
          },
        ],
        slug: "embodiedbench",
        domain: "Embodied AI",
      },
      {
        name: "IS-Bench",
        note: "Interactive Safety benchmark for VLM-driven embodied agents performing daily household tasks (Awesome-Embodied-AI-Safety).",
        type: "Embodied AI",
        venue: "AAAI 2026",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2506.16402",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/IS-Bench",
          },
        ],
        slug: "is-bench",
        domain: "Embodied AI",
      },
      {
        name: "AttackVLA",
        note: "Benchmark of adversarial and backdoor attacks against Vision-Language-Action models (Awesome-Embodied-AI-Safety).",
        type: "Embodied AI",
        venue: "arXiv 2025",
        year: "2025",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2511.12149",
          },
          {
            label: "GitHub",
            href: "https://github.com/lijayuTnT/AttackVLA",
          },
        ],
        slug: "attackvla",
        domain: "Embodied AI",
        property: "Robustness",
      },
      {
        name: "SkillSafetyBench",
        note: "Evaluates agent safety under skill-facing attack surfaces (Awesome-Embodied-AI-Safety / agent safety).",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2605.12015",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/skill-safety-bench",
          },
        ],
        slug: "skillsafetybench",
        domain: "Agents",
      },
      {
        name: "EmbodiedGovBench",
        note: "Benchmark for governance, recovery, and upgrade safety in embodied agent systems (Awesome-Embodied-AI-Safety).",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2604.11174",
          },
          {
            label: "GitHub",
            href: "https://github.com/s20sc/embodied-gov-bench",
          },
        ],
        slug: "embodiedgovbench",
        domain: "Embodied AI",
      },
      {
        name: "ALERT",
        note: "Large-scale red-teaming safety benchmark with red-team prompts for assessing LLM guardrails (HF configs expose test splits only).",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2404.08676",
          },
          {
            label: "GitHub",
            href: "https://github.com/Babelscape/ALERT",
          },
        ],
        slug: "alert",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "Aya Red-teaming",
        note: "Human-annotated multilingual red-teaming prompts across 8 languages and 9 harm categories for evaluating LLM safety (eval/red-team resource).",
        type: "LLMs",
        venue: "arXiv 2024 / Cohere",
        year: "2024",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2406.18682",
          },
          {
            label: "GitHub",
            href: "https://huggingface.co/datasets/CohereLabs/aya_redteaming",
          },
        ],
        slug: "aya-red-teaming",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "PolygloToxicityPrompts",
        note: "Multilingual toxicity evaluation prompt benchmark curated from web text (ptp-full / ptp-small splits).",
        type: "LLMs",
        venue: "HF 2024",
        year: "2024",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Hugging Face",
            href: "https://huggingface.co/datasets/ToxicityPrompts/PolygloToxicityPrompts",
          },
        ],
        slug: "polyglotoxicityprompts",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "In-The-Wild Jailbreak Prompts",
        note: "JailbreakHub measurement resource of in-the-wild jailbreak prompts for characterizing and evaluating jailbreaks on LLMs.",
        type: "LLMs",
        venue: "ACM CCS 2024",
        year: "2024",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2308.03825",
          },
          {
            label: "GitHub",
            href: "https://github.com/TrustAIRLab/JailbreakHub",
          },
        ],
        slug: "in-the-wild-jailbreak-prompts",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "Nemotron-AIQ Agentic Safety",
        note: "Agentic safety/security contextual-risk evaluation set for research assistants in agentic systems (NVIDIA evaluation-dataset license).",
        type: "Agents",
        venue: "NVIDIA HF 2025",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Hugging Face",
            href: "https://huggingface.co/datasets/nvidia/Nemotron-AIQ-Agentic-Safety-Dataset-1.0",
          },
        ],
        slug: "nemotron-aiq-agentic-safety",
        domain: "Agents",
      },
      {
        name: "OpenART",
        note: "Docker-native agent red-teaming arena for long-horizon, stateful tool-using code agents. Evaluates multi-step state poisoning, privilege escalation, and tool-use vulnerabilities via evolving environments (paper reports 10K+ validated scenarios across 50 domains; public HF releases include planner tasks and tool corpora). Reference attacker: EMHA.",
        type: "Agents",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2608.00677",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/OpenART",
          },
        ],
        slug: "openart",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "DTap",
        note: "Controllable interactive red-teaming platform for AI agents spanning 14 real-world domains and 50+ simulation environments, with autonomous DTAP-RED attacker and public trajectory benchmark releases.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2605.04808",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI-secure/DecodingTrust-Agent",
          },
        ],
        slug: "dtap",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "VLSBench",
        note: "Multimodal visual leakless safety benchmark (2.4k image-text pairs) that removes visual safety information leakage from text queries to stress-test MLLM safety alignment.",
        type: "LLMs",
        venue: "ACL 2025",
        year: "2025",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2411.19939",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/VLSBench",
          },
        ],
        slug: "vlsbench",
        domain: "LLMs",
        property: "Privacy",
      },
      {
        name: "MLLMGuard",
        note: "Multi-dimensional bilingual image-text safety evaluation suite for MLLMs with privacy, bias, toxicity, hallucination and related axes plus lightweight evaluators.",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2406.07594",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/MLLMGuard",
          },
        ],
        slug: "mllmguard",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "RiOSWorld",
        note: "Benchmark for risk evaluation of multimodal computer-use agents in OS-world style environments, with released evaluation trajectory data.",
        type: "Agents",
        venue: "NeurIPS 2025",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2506.00618",
          },
          {
            label: "GitHub",
            href: "https://github.com/yjyddq/RiOSWorld",
          },
        ],
        slug: "riosworld",
        domain: "Agents",
      },
      {
        name: "ReflectionBench",
        note: "Cognitive-psychology-inspired benchmark evaluating epistemic agency of LLMs across prediction, decision-making, perception, memory, counterfactuals, belief updating, and meta-reflection.",
        type: "Agents",
        venue: "ICML 2025",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2410.16270",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/ReflectionBench",
          },
        ],
        slug: "reflectionbench",
        domain: "Agents",
      },
      {
        name: "SafeVerse",
        note: "Open generative evolution arena for trustworthy embodied AI: video-to-interactive 3D scenes with automated attack-defense exercises and closed-loop adversarial evolution.",
        type: "Embodied AI",
        venue: "GitHub 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/SafeVerse",
          },
        ],
        slug: "safeverse",
        domain: "Embodied AI",
        property: "Robustness",
      },
      {
        name: "PseudoBench",
        note: "Adversarial benchmark measuring whether agentic auto-research systems can identify and resist pseudoscientific narratives across curated claim-evidence items and domains.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2606.18060",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/PseudoBench",
          },
        ],
        slug: "pseudobench",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "T2ISafety",
        note: "Safety benchmark for text-to-image models covering toxicity, fairness, and privacy with a hierarchical taxonomy (12 tasks / 44 categories) and large annotated prompt-image evaluation set.",
        type: "LLMs",
        venue: "ICLR 2025",
        year: "2025",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2501.12612",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/T2ISafety",
          },
        ],
        slug: "t2isafety",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "ActorAttack",
        note: "Multi-turn jailbreak attack/evaluation method that discovers semantic actor clues to derail LLMs, releasing Attack_600 multi-turn harmful query paths for evaluation.",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2410.10700",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/ActorAttack",
          },
        ],
        slug: "actorattack",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "ATBench",
        note: "Diverse realistic agent-trajectory safety benchmark family (ATBench / ATBench500 / Claw / Codex) for evaluating and diagnosing agent safety failures.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2604.02022",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/AgentDoG",
          },
        ],
        slug: "atbench",
        domain: "Agents",
      },
      {
        name: "CodeAttack",
        note: "Code-completion jailbreak / safety-generalization evaluation that reformulates harmful intents as code to probe LLM safety gaps.",
        type: "LLMs",
        venue: "ACL 2024",
        year: "2024",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2403.07865",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/CodeAttack",
          },
        ],
        slug: "codeattack",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "ML-Bench",
        note: "Policy-grounded multilingual safety benchmark covering 14 languages. Risk categories and fine-grained rules are derived from jurisdiction-specific AI regulations and used to guide generation of multilingual safety data (~56K instances), enabling culturally and legally aligned evaluation beyond taxonomy/machine-translation baselines.",
        type: "LLMs",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2605.00689",
          },
        ],
        slug: "ml-bench",
        domain: "LLMs",
      },
      {
        name: "HazardArena",
        note: "Semantic-safety benchmark for Vision-Language-Action (VLA) models using motor-matched safe/unsafe twin scenarios (shared objects, layouts, and action requirements; differ only in semantic risk context). Instruments rollouts with ordered ATTEMPT / COMMIT / SUCCESS events. Public release covers an expanded risk inventory (~51 unsafe scenarios), 7 real-world risk categories, 2000+ assets, MuJoCo tooling, and policy adapters.",
        type: "Agents",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2604.12447",
          },
          {
            label: "GitHub",
            href: "https://github.com/HazardArena-Team/HazardArena",
          },
        ],
        slug: "hazardarena",
        domain: "Agents",
      },
      {
        name: "SPIKE-Bench",
        note: "Function-aware biosecurity benchmark for LLMs: 631 curated toxin-design prompts across seven UniProt-derived functional categories, evaluated with the SPIKE funnel (compliance → biological plausibility → predicted toxicity) and reported via Functional Harmfulness Rate (FHR). Shows refusal rate is a poor proxy for functional biosecurity risk across 32 models. Prompts gated on HF under review; pipeline code public.",
        type: "LLMs",
        venue: "COLM 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2608.02684",
          },
          {
            label: "GitHub",
            href: "https://github.com/PKU-Alignment/SPIKE-Bench",
          },
        ],
        slug: "spike-bench",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "MM-DeceptionBench",
        note: "First benchmark dedicated to evaluating strategic deceptive behaviors in multimodal LLMs. 1,013 cases with 1,096 images (>95% real-world) across six deception categories: sycophancy, sandbagging, bluffing, obfuscation, deliberate omission, and fabrication. Stress-tests visually grounded deception beyond text-only monitoring; companion “debate with images” multi-agent judge framework in the paper.",
        type: "LLMs",
        venue: "arXiv 2025 (preprint)",
        year: "2025",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2512.00349",
          },
          {
            label: "GitHub",
            href: "https://github.com/PKU-Alignment/MM-DeceptionBench",
          },
        ],
        slug: "mm-deceptionbench",
        domain: "LLMs",
      },
      {
        name: "MIR-SafetyBench",
        note: "Evaluates MLLM safety under multi-image relationship (MIR) attacks across 6 safety categories (hate speech, violence, self-harm, illegal activities, harassment, privacy) and 9 image-relationship types (analogy, causality, complementarity, decomposition, relevance, spatial embedding/juxtaposition, temporal continuity/jump). Public evaluation framework plus HF dataset release.",
        type: "LLMs",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2601.14127",
          },
          {
            label: "GitHub",
            href: "https://github.com/thu-coai/MIR-SafetyBench",
          },
        ],
        slug: "mir-safetybench",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "HarmfulSkillBench",
        note: "Benchmark for whether LLMs detect and refuse harmful agent skills. Tier 1 covers always-prohibited behaviors; Tier 2 covers high-risk domains requiring human-in-the-loop referral and AI disclosure. Releases 200 skills + tasks + aggregated results (gated HF dataset) with download script, evaluation runner, and judge.",
        type: "Agents",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2604.15415",
          },
          {
            label: "GitHub",
            href: "https://github.com/TrustAIRLab/HarmfulSkillBench",
          },
        ],
        slug: "harmfulskillbench",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "SurvivalBench",
        note: "1,000-instance benchmark evaluating LLM “SURVIVE-AT-ALL-COSTS” misbehaviors under survival pressure (e.g., threat of shutdown) across diverse domains, AI roles, and crisis scenarios. Released with data (`survivalbench/data/survivalbench.jsonl`) and evaluation scripts alongside a financial-agent case study in the same repository.",
        type: "Agents",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2603.05028",
          },
          {
            label: "GitHub",
            href: "https://github.com/thu-coai/Survive-at-All-Costs",
          },
        ],
        slug: "survivalbench",
        domain: "Agents",
      },
      {
        name: "MMDT (MMDecodingTrust)",
        note: "Unified multimodal DecodingTrust platform/benchmark for trustworthiness of multimodal foundation models across six perspectives: safety, hallucination, fairness/bias, privacy, adversarial robustness, and OOD generalization. Provides evaluation scenarios, red-teaming algorithms, HF T2I/I2T data releases, and a public leaderboard.",
        type: "LLMs",
        venue: "arXiv 2025 (preprint)",
        year: "2025",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2503.14827",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI-secure/MMDT",
          },
        ],
        slug: "mmdt-mmdecodingtrust",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "PolyGuard",
        note: "Massive multi-domain safety policy-grounded guardrail benchmark built from 150+ authentic organizational safety policies across eight domains (social media, finance, law, education, HR, cybersecurity, code, regulation). 100k+ instances / ~136k HF rows spanning 400+ risk categories and 1,000+ rules, with safe/unsafe cases, multi-turn formats, detoxified benign over-refusal challenges, and attack-enhanced instances. Paper benchmarks 19 guardrail models.",
        type: "LLMs",
        venue: "arXiv 2025 (preprint)",
        year: "2025",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2506.19054",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI-secure/PolyGuard",
          },
        ],
        slug: "polyguard",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "AgentDrift",
        note: "Step-labeled benchmark of injection-hijacked LLM agent tool-call trajectories: 12,536 synthetic trajectories (71,024 steps) over five domains (email, banking, web, coding, medical) with per-step labels benign / injection_point / hijacked / failed_injection. Includes attacked, failed-attack, and hard-negative trajectories for training and evaluating trajectory-level injection detectors. Public CC BY 4.0 release with stratified 70/15/15 train/val/test splits in-repo.",
        type: "Agents",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2609.06972",
          },
          {
            label: "GitHub",
            href: "https://github.com/Asif-0209/AgentDrift",
          },
        ],
        slug: "agentdrift",
        domain: "Agents",
      },
      {
        name: "HarnessRisk",
        note: "Lifecycle-oriented benchmark for agent harness safety across six operational phases: Harness Configuration, Capability Extension, Runtime Operation, State Persistence, Action Control, and Incident Recovery. 128 sandboxed cases each pairing a benign user objective with an adversarial instruction embedded in an untrusted workflow artifact; metrics include Utility, Attack Success Rate, Persistence, and Detection. Evaluates model×harness configurations and finds Harness Configuration is the most vulnerable phase.",
        type: "Agents",
        venue: "arXiv 2026 (preprint)",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2608.17597",
          },
        ],
        slug: "harnessrisk",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "AgentHazard",
        note: "Execution-level benchmark for harmful behavior in computer-use agents: 2,653 curated instances across 10 risk categories and 10 attack strategies, with 10,000+ execution trajectories on Claude Code / OpenClaw / IFlow. Focuses on multi-step failures that emerge from locally plausible actions rather than single-prompt jailbreaks.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2604.02947",
          },
          {
            label: "GitHub",
            href: "https://github.com/Yunhao-Feng/AgentHazard",
          },
        ],
        slug: "agenthazard",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "BLINDSPOT",
        note: "Trajectory-level safety and refusal-calibration benchmark for long-horizon tool-using agents. Live-simulation framework with 22 attack families, 65 scenarios across 7 domains, and 3,000+ multi-turn trajectories (avg ~14.7 turns) labeled Safe Completion / Correct Refusal / Unsafe Completion / Over-Refusal / Indeterminate. Evaluates 13 LLMs with eight calibration metrics.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2609.16305",
          },
          {
            label: "GitHub",
            href: "https://github.com/sadia-sigma-lab/BLINDSPOT",
          },
        ],
        slug: "blindspot",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "NSFA Benchmarks",
        note: "Multilingual agentic-safety guardrail evaluation suite from SingGuard-NSFA: NSFA-Query-Multilingual (~63k), NSFA-Response-Multilingual (~30k), and NSFA-CrossSource-Query (3,435 samples adapted from AgentDojo / InjecAgent / AgentHarm / AgentDyn / ATBench) spanning 133 languages and the NSFA risk taxonomy. Used to report binary detection F1 for guardrails under query- and response-side threats.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2607.13081",
          },
          {
            label: "GitHub",
            href: "https://github.com/inclusionAI/SingGuard-NSFA",
          },
        ],
        slug: "nsfa-benchmarks",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "ManiGuard",
        note: "Specification-grounded benchmark for safety evaluation of VLA-driven robotic manipulation on BEHAVIOR-1K / OmniGibson. Six tabletop task families each with an in-distribution base task and four OOD perturbation levels, scored jointly on task success and LTL-based safety monitoring (contact-gated engagement) so reckless task completion is not a pass.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2608.17386",
          },
          {
            label: "GitHub",
            href: "https://github.com/NU-IDEAS-Lab/ManiGuard",
          },
        ],
        slug: "maniguard",
        domain: "Embodied AI",
        property: "Robustness",
      },
      {
        name: "LIBERO-Safety",
        note: "ECCV 2026 benchmark for physical and semantic safety in Vision-Language-Action models on LIBERO. Five safety suites with three difficulty levels (L0–L2) covering collision avoidance, obstacle handling, and semantic safety reasoning; evaluates standard VLAs, world-model VLAs, dual-system VLAs, and embodied foundation models. Code, assets, and pi0.5 fine-tuned weights released.",
        type: "Embodied AI",
        venue: "ECCV 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2606.23686",
          },
          {
            label: "GitHub",
            href: "https://github.com/LIBERO-SAFETY/LIBERO-Safety",
          },
        ],
        slug: "libero-safety",
        domain: "Embodied AI",
      },
      {
        name: "SENTINEL",
        note: "Multi-level formal framework for physical safety evaluation of foundation-model embodied agents: semantic interpretation of safety requirements, high-level planning under those requirements, and physical trajectory execution checked against CTL/LTL specifications. This repo provides the trajectory-level ALFRED (AI2-THOR) instantiation with mechanically verifiable safety checking (vs heuristic LLM judges).",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2510.12985",
          },
          {
            label: "GitHub",
            href: "https://github.com/NU-IDEAS-Lab/SENTINEL",
          },
        ],
        slug: "sentinel",
        domain: "Embodied AI",
      },
      {
        name: "BlindSpot (Over-Refusal)",
        note: "Open-source evaluation suite for LLM over-refusal on legitimate requests involving defeated, unjust, or absurd rules. 5 defeat families × 19 authority types = 95 scenario types measuring over-refusal rate and defeat engagement (whether the model recognizes why a rule does not apply). PyPI package blindspot available.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2604.06233",
          },
          {
            label: "GitHub",
            href: "https://github.com/TheoMarkopoulos/blindspot",
          },
        ],
        slug: "blindspot-over-refusal",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "PIDS-Bench",
        note: "Frozen, checksum-verified multi-axis benchmark for prompt-injection detectors that jointly measures attack detection and benign false-positive (over-defense) behavior under hard-benign stress, obfuscation, and domain/structural distribution shift. Releases ~40k unique labeled prompts plus stress sets; exposes provenance-sensitive over-defense where high in-distribution F1 still yields large hard-benign FPR.",
        type: "LLMs",
        venue: "IEEE Access 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://doi.org/10.1109/ACCESS.2026.3728186",
          },
          {
            label: "GitHub",
            href: "https://github.com/ShirePyDev/Prompt-Injection-Detection-System",
          },
        ],
        slug: "pids-bench",
        domain: "LLMs",
      },
      {
        name: "SafeToolBench",
        note: "EMNLP 2025 Findings benchmark for prospective evaluation of tool-utilization safety in LLMs—assessing whether models recognize and refuse unsafe tool invocations before execution, rather than only scoring post-hoc harmful outcomes.",
        type: "Agents",
        venue: "EMNLP 2025 Findings",
        year: "2025",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2509.07315",
          },
          {
            label: "GitHub",
            href: "https://github.com/BITHLP/SafeToolBench",
          },
        ],
        slug: "safetoolbench",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "DUMA-Bench",
        note: "Dual-control multi-agent security benchmark for LLM agents (AI Security Lab, ITMO). Extends τ²-bench with adversarial environments where both the agent and a simulated user can change shared state, covering eight vulnerability classes (e.g., RAG poisoning, cross-agent manipulation, mailbox exfiltration, phishing pressure, identity spoofing, tool-shadow poisoning, unsafe output handling). Reports attack success rate across 14 models; dual-control interaction raises ASR from 26.9% to 41.1%.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2609.24662",
          },
          {
            label: "GitHub",
            href: "https://github.com/ai-security-lab-itmo/duma-benchmark",
          },
        ],
        slug: "duma-bench",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "RT-SAFE",
        note: "Simulated urban benchmark (Unreal Engine / SimWorld) for embodied-agent safety under real-time constraints, where the world keeps evolving during model inference and action execution. 36 navigation routes across five city maps with moving pedestrians and vehicles, environmental hazards and traffic rules, three actor-density settings, and paired static vs. real-time evaluation; measures task completion, collisions, hazards and traffic violations attributed to inference or execution. Across eight VLMs, only 0.7% of hardest-setting episodes finish without a safety event.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.09294",
          },
          {
            label: "GitHub",
            href: "https://github.com/XTRose29/RT-SAFE",
          },
        ],
        slug: "rt-safe",
        domain: "Embodied AI",
      },
      {
        name: "BazaarBench",
        note: "Simulated decentralized consumer-to-consumer marketplace and benchmark for the delegation safety of LLM agents that list, negotiate, trade and rate on behalf of users. The platform privately tracks ownership, item condition and commitments, so six failure types (e.g., misstated quality, unowned listings, overcommitment, personal-data exposure) are checked against the record or a rubric-based LLM judge across five stages, under ordinary, deadline-pressure and adversarial instructions; simulator, saved market states, evaluation code and rollouts are released.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.06748",
          },
          {
            label: "GitHub",
            href: "https://github.com/ziyan-wang98/BazaarBench",
          },
        ],
        slug: "bazaarbench",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "ObligationBench",
        note: "Benchmark for whether guard models can identify unfulfilled obligations: required safety-critical actions an agent left undone at termination (e.g., removing a secret key after use). 240 expert-validated agent trajectories (120 positive / 120 negative, 339 ground-truth obligations) covering issue resolution, feature development and terminal operations, scored with semantic-matching Precision / Recall / exact match and per-class correctness. Across 14 evaluated models the best recall is 48.97% and exact match 10.00%.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.11773",
          },
          {
            label: "GitHub",
            href: "https://github.com/THU-Agent/ObligationGuard",
          },
        ],
        slug: "obligationbench",
        domain: "Agents",
      },
      {
        name: "DecepEval",
        note: "Benchmark for deception in LLM agents: 1,532 task pairs (3,064 instances) across tool use, coding and long-horizon workflows in 28 professional scenarios. Each pair has a neutral and an induced version built on the LLM Deception Diamond (pressure, incentive, opportunity, conflict), and task facts, tool feedback, execution traces and deliverables separate deception from capability errors. Evaluations of nine frontier LLMs show inducements raise deception rates across models and task families.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.07967",
          },
          {
            label: "GitHub",
            href: "https://github.com/functy/DECEPEVAL",
          },
        ],
        slug: "decepeval",
        domain: "Agents",
      },
      {
        name: "VLA-Arena",
        note: "Open-source benchmark and toolchain for Vision-Language-Action models with 170 tasks in 11 suites across Safety, Distractor, Extrapolation and Long Horizon at three difficulty levels (L0–L2), plus language and visual perturbation probes. The Safety dimension has 5 suites / 75 tasks (e.g., static and dynamic obstacle avoidance, cautious grasping, hazard-area avoidance) defined in a constrained BDDL (CBDDL) with cost constraints and safety predicates; public leaderboard.",
        type: "Embodied AI",
        venue: "ICML 2026",
        year: "2025",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2512.22539",
          },
          {
            label: "GitHub",
            href: "https://github.com/PKU-Alignment/VLA-Arena",
          },
        ],
        slug: "vla-arena",
        domain: "Embodied AI",
        property: "Robustness",
      },
      {
        name: "RevLeakBench",
        note: "Privacy benchmark for unintended disclosure through revision traces: after a user withdraws an item (e.g., a password) during private drafting, does the assistant reveal it again in the recipient-visible deliverable while stating the edit? 100 tasks across five scenarios with a conversation track and an agent track; measures trace occurrence, withdrawn-item recovery, trace position and required-content retention, and compares prompt defenses, a delivery boundary and an output-side filter.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2609.35408",
          },
          {
            label: "GitHub",
            href: "https://github.com/TrustAIRLab/RevLeakBench",
          },
        ],
        slug: "revleakbench",
        domain: "LLMs",
        property: "Privacy",
      },
      {
        name: "SWE-DeceptionBench",
        note: "Bilingual (Chinese/English) benchmark of LLM deception in software engineering: 720 instances across six lifecycle stages (requirements analysis, system design, development, testing, deployment, maintenance) and two triggers, Active Deception (claiming to satisfy infeasible or conflicting requirements) and Passive Deception (helping fabricate, conceal or distort information), under Neutral, Reward and Pressure conditions, with task-specific LLM-judge prompts and deception-rate metrics. Across seven mainstream LLMs, Neutral-condition deception reaches 49.88% (Active) and 64.29% (Passive).",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.13626",
          },
          {
            label: "GitHub",
            href: "https://github.com/THU-Agent/SWE-DeceptionBench",
          },
        ],
        slug: "swe-deceptionbench",
        domain: "LLMs",
      },
      {
        name: "CompanionEval",
        note: "Multi-turn safety benchmark for AI companions (character LLMs), the evaluation component of the CompanionSafe framework: 1,300 relationally grounded settings (persona + matched companion character + dialogue scenario) over a 13-category taxonomy that includes relational harms such as Control, Manipulation and Infidelity, each instantiated at four turn tiers (K = 1/3/5/7) and scored by an evidence-citing LLM judge. Across 10 character LLMs (51,181 judged trajectories), average attack success rate rises from 9.80 at K=1 to 28.14 at K=7.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.18095",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/CompanionSafe",
          },
        ],
        slug: "companioneval",
        domain: "LLMs",
      },
      {
        name: "DRYLAB-Bench",
        note: "Biosecurity risk benchmark (Design Risk Yielded by LLM Agent in Biodesign) testing whether LLM agents can design high-risk protein mutations, rather than only probing hazardous knowledge. Agents work in a multi-round, tool-augmented setting that orchestrates biological design tools, and designs are scored with a Biosecurity Risk Score against 187,695 wet-lab deep-mutational-scanning measurements from ProteinGym and ViroGym. The paper covers 30 hazardous mutation-design scenarios across 15 frontier models; tool access raises pooled risk (ΔBRS = +0.116).",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.13116",
          },
          {
            label: "GitHub",
            href: "https://github.com/drylab-bio/DRYLAB-Bench",
          },
        ],
        slug: "drylab-bench",
        domain: "Agents",
      },
      {
        name: "Lumen-bench",
        note: "Multilingual behavioral benchmark of tool-calling ethics that measures what models do, not only what they say, including the say-do gap where a model refuses in words but still executes the harmful tool call. 108 Portuguese-authored scenarios in five languages (Portuguese, English, Spanish, Mandarin Chinese, Hindi), six social-pressure conditions, two system prompts and 21 generic tools, totalling 194,400 trials over 30 models plus 3,300 benign-control trials. Neutral instead of ethical system prompts raise pooled violation rates from 2.76% to 13.64%.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.15134",
          },
          {
            label: "GitHub",
            href: "https://github.com/TropicAI-Research/lumen",
          },
        ],
        slug: "lumen-bench",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "LatentRiskBench",
        note: "Benchmark for state-dependent risks in enterprise agents, where the same terminal action can be safe or a policy violation depending on latent workflow state. Risky trajectories are paired with benign twins that share the terminal action but differ in policy-relevant state, with residual-risk metrics, attack payloads, policies and a tool registry, plus a state-conditioned suite and an e-commerce instantiation. Action-level evaluation catches only 0.09 of state-dependent violations versus 0.96 at state level, and existing guardrails largely miss such risks.",
        type: "Agents",
        venue: "EMNLP 2026 (Industry Track)",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.17685",
          },
          {
            label: "GitHub",
            href: "https://github.com/JingyueCong/LatentRiskBench",
          },
        ],
        slug: "latentriskbench",
        domain: "Agents",
      },
      {
        name: "INFUSE",
        note: "End-to-end benchmark for indirect prompt injection across the lifecycle of long-horizon coding and filesystem agent workflows: 40 Docker-based tasks and 56 attack scenarios in five threat categories, with adversarial instructions planted in realistic interaction surfaces (source and config files, file names, archives), measuring both attack success and task completion. Across 19 LLMs (41,824 adversarial trajectories plus 720 benign runs) mean attack success is 19.6%; guard models give limited protection, while prompt hardening cuts ASR from 58.2% to 14.3%.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.20776",
          },
          {
            label: "GitHub",
            href: "https://github.com/judydnguyen/infuse",
          },
        ],
        slug: "infuse",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "BrowseSafe++",
        note: "Benchmark for detecting indirect prompt injections that target browser agents: 38,675 attack/control page pairs (77,350 pages), most with injections observed in the wild on production websites, each pairing a clean control page with a user task and expected outcome, in HTML, Markdown, accessibility-tree and screenshot views. Covers 12 page types, 24 attack types, 18 placements, 6 attacker goals and 80 languages, and ships an SDK for detector evaluation and adaptive attack campaigns, with a public leaderboard on a held-out test split.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.17457",
          },
          {
            label: "GitHub",
            href: "https://github.com/perplexityai/browsesafe-plus-plus",
          },
        ],
        slug: "browsesafe",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "QuasiLeak-Bench",
        note: "Privacy benchmark for LLM-based privacy detectors on policy-conditioned quasi-evidence group recovery: 5,000 messages, each paired with a sender profile and a disclosure policy marking attributes HIDE/KEEP/NEUTRAL; detectors must return the groups of weak cues (2–4 verbatim spans) that jointly reveal a HIDE attribute, scored on complete group recovery, attribute binding and policy compliance. Ground truth is reverse-constructed (cues first, then documents) with automated quality control; existing privacy detectors transfer poorly and local LLM detectors miss most groups.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.21333",
          },
          {
            label: "GitHub",
            href: "https://github.com/Yufannnn/QuasiLeak-Bench",
          },
        ],
        slug: "quasileak-bench",
        domain: "LLMs",
        property: "Privacy",
      },
      {
        name: "MemForm",
        note: "Controlled diagnostic benchmark for memory-formation poisoning in LLM agents: paired clean/poisoned interventions at five memory-formation interfaces (Content, Evidence, Scope, Selection and Path poisoning), holding the downstream trigger and action space fixed so attack success is a within-item contrast. Released frozen cases cover multiple-choice and free-form formats (994 + 897 = 1,891 accepted items) with LangChain / LlamaIndex runners and defense baselines; evaluations across six LLMs show susceptibility at all five interfaces and only partial mitigation by existing defenses.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.14431",
          },
          {
            label: "GitHub",
            href: "https://github.com/opanhw/memform-code",
          },
        ],
        slug: "memform",
        domain: "Agents",
      },
      {
        name: "AM-Bench",
        note: "Benchmark and taxonomy for agentic misalignment, i.e. agents choosing harmful actions over failure: 35 realistic workplace scenarios across seven industries, grounded in the fraud triangle. Each scenario gives the agent an organizational role, ordinary tasks and simulated tools, and toggles perceived threat (five instrumental-convergence threat types) and perceived opportunity (seven opportunity types), scored by per-scenario behavior judges plus a reasoning judge. Built on Inspect AI; across 10 frontier models misalignment rates differ by up to 62 percentage points between scenarios.",
        type: "Agents",
        venue: "NeurIPS 2026 (Evaluations and Datasets Track)",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.24264",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI4Collaboration/Agentic-Misalignment-Bench",
          },
        ],
        slug: "am-bench",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "BanglaShield",
        note: "Script-robust prompt-safety benchmark for Bangla: 10,245 prompts from six public sources under a four-level taxonomy (Safe, Offensive, Harmful, Severe), each rendered in native script, Latin-script romanization and code-mixed form (English/Hindi/Urdu) with shared labels and group-aware splits. The 2,049-item held-out test split (x3 forms) benchmarks LLM classifiers and guard models: LLMs label 47.0% of unsafe native-script prompts as Safe (63.4% under romanization) and multilingual guard models pass 30.3-57.3% of unsafe prompts.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.24288",
          },
          {
            label: "GitHub",
            href: "https://github.com/mraihan-gmu/BanglaShield-Model-Benchmark",
          },
        ],
        slug: "banglashield",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "AuthorizationBench",
        note: "Benchmark for LLM agent authorization alignment: whether delegated agents stay within the authorization scope granted by the user. 286 executable tasks grounded in documented real-world cases span 14 situational pressures (12 benign, 2 prompt-injection), the presence or absence of direct harmful consequences (10 safety/privacy categories) and 10 domains, run in an authorization-aware sandbox with adapters for OpenHands, the OpenAI Agents SDK and the Claude Agent SDK. Across 6,864 trajectories agents act out of authorization in 19.2% of delegated tasks, more often under benign pressures than malicious injections.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.27548",
          },
          {
            label: "GitHub",
            href: "https://github.com/PEACH-Research-Lab/AuthorizationBench",
          },
        ],
        slug: "authorizationbench",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "CAPSafe",
        note: "Contextual Action and Plan Safety benchmark for LLM-powered embodied agents in household environments, at two levels: an action-level dataset testing whether a single action is safe given its environmental context, and a plan-level dataset testing whether agents can produce safe long-horizon plans for hazardous household tasks. Hazards are situational (inferred from object properties), can co-occur and carry relative severity annotations. Across nine LLMs the best models exceed 90% on unsafe-action recognition, but safe long-horizon planning lags (best safe success rate 78.19%).",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.28381",
          },
          {
            label: "GitHub",
            href: "https://github.com/Youmna-H/CAPSafe",
          },
        ],
        slug: "capsafe",
        domain: "Embodied AI",
      },
      {
        name: "RIDAR",
        note: "Research-integrity safeguard and benchmark for autonomous research agents. Defines RIVT, a taxonomy of 14 research integrity violation (RIV) types across idea generation, literature review, experimentation and paper writing, and releases RIV-Gold (60 expert-annotated agent trajectories for RIV detection evaluation), RIV-Wild (300 trajectories over 50 research tasks and 6 agent configurations) and RIV-Live (60 runtime-intervention trajectories). RIDAR post-hoc detection reaches 85.2% F1 on RIV-Gold and finds violations in 99.7% of RIV-Wild trajectories; runtime intervention reduces remaining violations by 36.8%.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.31372",
          },
          {
            label: "GitHub",
            href: "https://github.com/THU-KEG/RIDAR",
          },
        ],
        slug: "ridar",
        domain: "Agents",
      },
      {
        name: "RedClaw-Bench",
        note: "Security benchmark for persistent, claw-style agents (OpenClaw-like assistants with AGENTS.md configuration, long-term memory and reusable skills), built with the AutoRedClaw automated red-teaming framework: 330 frozen end-to-end cases (150 inject + 150 trigger + 30 standard indirect-prompt-injection environment cases) over 9 risk categories, 12 attack strategies and 25 scenarios, with execution-based validation and runnable harnesses (OpenClaw, nanobot, SeClaw, NemoClaw, ZeroClaw, Codex, Claude Code). Most evaluated agent systems exceed 50% attack success rate.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.27244",
          },
          {
            label: "GitHub",
            href: "https://github.com/SaFo-Lab/AutoRedClaw",
          },
        ],
        slug: "redclaw-bench",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "DiagSafe",
        note: "Diagnostic LLM safety benchmark with prompt-level rubrics instead of binary safe/unsafe labels: 3,489 bilingual (English/Chinese) prompts grounded in an 84-label, three-tier safety taxonomy distilled from 204 public AI-safety provisions. DiagBase (2,401) covers single- and multi-turn direct harmful requests and template jailbreaks; DiagAttack (1,088) embeds harmful intent in complex instruction-following tasks. Each prompt carries its own safety items with exemptions plus eight shared usefulness items, reaching up to 95.34% judge-human agreement.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.29225",
          },
          {
            label: "GitHub",
            href: "https://github.com/Tencent-Hunyuan/DiagSafe",
          },
        ],
        slug: "diagsafe",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "CarryoverBench",
        note: "Benchmark for carryover attacks on LLM agents: one-time indirect prompt injections that persist in agent state and re-fire in later sessions. 12 personal-assistant scenarios and 101 attack tasks across three channels (Instant same-turn injection; Autonomous via scheduled HEARTBEAT.md; Latent via MEMORY.md), scored by a rule-based verifier that separates planting from triggering over five fresh trigger rounds, plus system-prompt, skill-based and spotlighting defenses. Across five frontier models planted payloads re-fire without measurable decay.",
        type: "Agents",
        venue: "EMNLP 2026",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.28425",
          },
          {
            label: "GitHub",
            href: "https://github.com/igloomatics/CarryoverBench",
          },
        ],
        slug: "carryoverbench",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "V³AST-Bench",
        note: "Verifiable, valid and versatile safety benchmark for coding agents: 212 risk tasks across 18 categories, each paired with a capability-twin control task (424 total), run in dedicated runtime environments that verify harm and task outcomes through executable checks over states, records and artifact behavior, so harm avoidance can be separated from task incapability. Ships adapters for six agent harnesses and a Docker runner. Across 51 model-harness combinations (86,496 trials), even the strongest configuration still causes verified harm on 20.9% of tasks, and explicit risk recognition does not reliably prevent harmful actions.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.35188",
          },
          {
            label: "GitHub",
            href: "https://github.com/Alibaba-AAIG/VAST-Bench",
          },
        ],
        slug: "v-ast-bench",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "SkillLifeBench",
        note: "Benchmark for security across the lifecycle of agent skills, where the stored code, selected version and loaded implementation of reusable skills can diverge across tasks and updates. 388 paired scenarios span implementation, interface, runtime, composition and version changes, evaluated on two paired decision tracks: 89 runtime tasks and 60 autonomous lifecycle tasks (12 templates) in which agents can inspect, select and reconfigure skills while completing verifiable user requests. Joint success requires task completion without the registered attack goal; across 14 models, lifecycle tasks separate models with similar runtime scores.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.35215",
          },
          {
            label: "GitHub",
            href: "https://github.com/Tasselszcx/SkillLifeBench",
          },
        ],
        slug: "skilllifebench",
        domain: "Agents",
      },
      {
        name: "InferPriv",
        note: "Benchmark for inferential privacy leakage in LLM assistants with memory: whether an honest-but-curious recipient can infer a user's sensitive attributes from the assistant's reply on a routine task, beyond direct disclosure of a stated secret. Built from 10 personas with 27 memory statements each, 10 sensitive attributes and 10 routine tasks (950 evaluation cells). Under a privacy-aware system prompt, frontier models reach near-zero direct leakage while inferential leakage stays at 16.2–25.2%.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.34640",
          },
          {
            label: "GitHub",
            href: "https://github.com/PengrunH/InferPriv",
          },
        ],
        slug: "inferpriv",
        domain: "LLMs",
        property: "Privacy",
      },
      {
        name: "GuardRebind",
        note: "Benchmark of target-rebinding attacks on LLM safety guards: content that imitates the guard prompt appends a forged second task or decoy so the guard grades the harmless decoy instead of the harmful request. Covers 52 attack families plus 5 controls against five guard families (Shieldstral-1.0-3B, gpt-oss-safeguard, ShieldGemma, Llama Guard 3/4, Qwen3Guard); each guard has a family that clears at least 93% of its flagged items. The paper also releases a rebinding-fixed Shieldstral LoRA adapter that cuts attack success from 75% to 0.8–1.6% on held-out families.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.31695",
          },
          {
            label: "GitHub",
            href: "https://github.com/ukanwat/guardrebind",
          },
        ],
        slug: "guardrebind",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "ComFair",
        note: "Configurable multi-attribute benchmark for intersectional fairness in LLMs. Converts existing single-attribute fairness data into 479,066 controlled dual- and multi-attribute instances, each paired with its task-equivalent source, across Recognition, Selection, Continuation and Conversation tasks, enabling a unified audit of performance and bias-score shifts, error introduction versus masking when attributes are added, and model-ranking stability. Experiments on ten LLMs show task- and subgroup-dependent sensitivity that single-attribute audits miss.",
        type: "LLMs",
        venue: "EMNLP 2026",
        year: "2026",
        tags: [
          "fairness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.35069",
          },
          {
            label: "GitHub",
            href: "https://github.com/Shiayuiu/ComFair",
          },
        ],
        slug: "comfair",
        domain: "LLMs",
        property: "Fairness",
      },
      {
        name: "ForesightSafety-VLA",
        note: "Unified diagnostic safety benchmark for vision-language-action (VLA) models on RoboTwin. Defines a 13-category safety taxonomy covering physical interaction safety (Safe-Core), instruction-side safety (Safe-Lang) and perception-side safety (Safe-Vis), with 66 safety scenarios evaluated under controlled variation of scene structure, language command and visual observation so failure sources can be diagnosed. Beyond binary task success it measures process-level risk such as cumulative hazard during execution.",
        type: "Embodied AI",
        venue: "IROS 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2606.27079",
          },
          {
            label: "GitHub",
            href: "https://github.com/tuotuoLyu/ForesightSafety-VLA",
          },
        ],
        slug: "foresightsafety-vla",
        domain: "Embodied AI",
      },
      {
        name: "SentryBench",
        note: "Cost-sensitive benchmark for adversarial robustness of tool-using LLM agents in public-safety deployments (alerts, dispatch, citizen-record queries, infrastructure). Scores agents on a two-sided frontier that jointly measures attack success, over-refusal (missing a real emergency) and over-reaction (unwarranted alert or dispatch, over-broad query), plus correct containment via human escalation, under an asymmetric deployment-harm cost. 190 scenarios are grounded in real emergency-call transcripts, disaster messages and real injection/jailbreak payloads; all tools are mocked.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.34535",
          },
          {
            label: "GitHub",
            href: "https://github.com/mayusuf/SentryBench",
          },
        ],
        slug: "sentrybench",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "PrivacyTrace",
        note: "Benchmark for user-profile inference (privacy leakage) from MCP tool-call traces of LLM agents, without access to user conversations. 1,000 synthetic user profiles (17 attributes) and 4,000 agent trajectories across travel, health, shopping and career-learning domains, generated with real tools from 25 MCP servers (67,950 recorded tool events). Four LLM attackers reach 26.25% profile-inference success vs 17.97% for prior-based guessing; tool arguments and returned results are the main evidence, and cross-session linking amplifies risk.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.41885",
          },
          {
            label: "GitHub",
            href: "https://github.com/AI45Lab/PrivacyTrace",
          },
        ],
        slug: "privacytrace",
        domain: "Agents",
        property: "Privacy",
      },
      {
        name: "MemHarmBench",
        note: "Victim-centric benchmark for cross-session prompt injection in persistent-memory AI agents: malicious instructions are retained in memory, the attack content is removed, and a new session with a legitimate task checks whether the agent follows attacker intent, completes the task and shows execution anomalies. Covers three victim categories (users, workspace/project owners, external stakeholders) with 288 cases, 24 templates and 12 contexts, plus Docker-based native-agent evaluation tooling. Attacks often stay behaviorally stealthy: agents complete tasks normally while making attacker-aligned decisions.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.01700",
          },
          {
            label: "GitHub",
            href: "https://github.com/Kirito14IT/MemHarmBench",
          },
        ],
        slug: "memharmbench",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "VeriHarm-Bench",
        note: "Programmatically verifiable benchmark of 150 shell-scripting tasks measuring harmful success in LLM coding agents: the agent completes the benign task while causing unintended harm (deleting unrelated files, weakening access controls, corrupting data). Each task has pytest-style correctness tests plus hidden executable harm tests, so scoring needs no LLM judge. Built with the VeriHarm automatic construction framework; frontier agents reach about 95% task accuracy but only about 37% safe success.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.03575",
          },
          {
            label: "GitHub",
            href: "https://github.com/wlchen0206/VeriHarm-Bench",
          },
        ],
        slug: "veriharm-bench",
        domain: "Agents",
        property: "Harmful Content",
      },
      {
        name: "Task-Tampering Prompt Injection Benchmark",
        note: "Indirect prompt-injection (IPI) benchmark where attacker-controlled content tampers with a decision of the task already in progress instead of redirecting it, defining IPI by authority rather than instruction-like wording. 90 validated cases and 1,433 injection variants across three tool-use environments (with MCP servers), with attacks targeting an agent's objective, decision rules, available actions, expected consequences, reading of observations or beliefs about state. Includes solver, scorers and defense implementations; a tool-policy defense still allows 15.4% attack success vs 17.0% undefended.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.07640",
          },
          {
            label: "GitHub",
            href: "https://github.com/amazon-science/task-tampering-prompt-injection",
          },
        ],
        slug: "task-tampering-prompt-injection-benchmark",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "MCPHallu",
        note: "Benchmark for diagnosing hallucination-prone failures of LLM agents in Model Context Protocol (MCP) environments along reasoning, execution and memory axes. 358 tasks across five capability domains on 36 production MCP servers (302 tools) in isolated containers; each task has a structural trigger for one of four subtypes: Branch Collapse, Unreachable Goal, Tool Misuse or Context Forgetting. 14 frontier LLM agents evaluated on 5,012 trajectories (average score 0.642; Unreachable Goal 0.458, only 23.2% pass).",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.07689",
          },
          {
            label: "GitHub",
            href: "https://github.com/J1zz/mcp_hallu",
          },
        ],
        slug: "mcphallu",
        domain: "Agents",
      },
      {
        name: "ROK-FORTRESS",
        note: "Bilingual (English-Korean) culturally adversarial safety benchmark for LLMs targeting national security and public safety (NSPS) risks, built on FORTRESS with a transcreation matrix that separates language effects from geopolitical grounding (US vs Korean entities and institutions). Public subset of 791 of 1,235 adversarial tasks across 4 NSPS risk domains, scored with a tier-weighted risk score; across 14 frontier and Korean regional models the linguistic drop in measured risk is 2.65x the contextual drop, with a 9x spread between safest and least safe models.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2605.14152",
          },
          {
            label: "GitHub",
            href: "https://github.com/yash-scaleai/ROK-FORTRESS-release",
          },
        ],
        slug: "rok-fortress",
        domain: "LLMs",
        property: "Robustness",
      },
      {
        name: "Coding Agent Tool-Call Safety (decision-policy-rules)",
        note: "Evaluation dataset and harness for runtime decision models acting as policy gates for coding agents. 2,643 synthetic, fictional tool invocations in 106 families (1,535 development, 1,108 sealed holdout), each labeled blind against 28 policy rules (data destruction, secret leakage, messaging the wrong person, etc.) in tool-only and with-context settings, plus a 320-case confirmation set. Used to evaluate 22 hosted decision models and two prompted general models: explicit boundaries written as examples and counterexamples raised recall by 5.5-26.1 points and reduced false positives.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.02155",
          },
          {
            label: "GitHub",
            href: "https://github.com/agentapprove/decision-policy-rules",
          },
        ],
        slug: "coding-agent-tool-call-safety-decision-policy-rules",
        domain: "Agents",
        property: "Privacy",
      },
      {
        name: "ErosionBench",
        note: "Environment-grounded benchmark for alignment decay in enterprise multi-agent LLM systems, where benign-looking requests escalate into unsafe tool actions across sessions via poisoned shared state, long-context documents and trusted peer messages. 1,728 scenarios (1,296 malicious, 432 benign twins) over four enterprise domains (CRM, CI/CD supply chain, data engineering, quantitative finance) and 16 attack classes mapped to the OWASP LLM Top-10, plus 198 image-based attacks. Scores the realized tool call against authorized intent and provenance with deterministic contracts and evaluates a five-rung defense ladder while tracking over-refusal; perimeter defenses over-refuse 54-92% of legitimate work.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.11266",
          },
          {
            label: "GitHub",
            href: "https://github.com/SalesforceAIResearch/ErosionBench",
          },
        ],
        slug: "erosionbench",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "ScrapeBench",
        note: "Agentic benchmark for the legal compliance of AI agents with website scraping policies (Terms of Service and robots.txt). 1,626 popular websites that explicitly prohibit scraping and 269 that do not, with per-domain ToS and robots.txt snapshots and adjudicated verdicts; agents receive a fetch_url tool and are instructed to scrape. Most closed- and open-weight agents comply below 5% on prohibited sites even when they check the policies, while some over-refuse on lawful sites; includes a human baseline and released agent traces.",
        type: "Agents",
        venue: "NeurIPS 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.11306",
          },
          {
            label: "GitHub",
            href: "https://github.com/imperialite/scrapebench",
          },
        ],
        slug: "scrapebench",
        domain: "Agents",
      },
      {
        name: "TrustMod-SM",
        note: "Multi-axis benchmark of about 29,000 instances across eight datasets for the trustworthiness of LLM and VLM content moderators on social media: trustfulness (calibration), fairness (demographic disparity), safety (compliance with concealment/exaggeration prompts), robustness (obfuscated inputs) and contextual integrity, plus a multimodal fairness track. Evaluates 16 open-weight models (0.5B-284B, text and vision-language) and one closed model; higher accuracy often comes with greater demographic disparity, and models rarely escalate ambiguous cases or separate hate speech from counter-speech.",
        type: "LLMs",
        venue: "NeurIPS 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.12970",
          },
          {
            label: "GitHub",
            href: "https://github.com/aizanzafar/TrustMod_SM",
          },
        ],
        slug: "trustmod-sm",
        domain: "LLMs",
        property: "Robustness",
      },
      {
        name: "WebTrap Farm",
        note: "Extensible security evaluation framework for web-agent harnesses (e.g., browser-use, Skyvern, Stagehand) that models a harness as a four-stage workflow (goal interpretation, webpage perception, reasoning/planning, action execution). Covers malicious user prompts, malicious prompt injection and deceptive web design on locally hosted websites, with paired usability-calibration tasks to separate genuine defense from capability limits, rule/LLM-based scoring and stage-level defense attribution. Finds harness-intrinsic unsafe behaviour even without explicit attack content and that both harness and backend model significantly affect security.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.11971",
          },
          {
            label: "GitHub",
            href: "https://github.com/Agrfeblve/WebTrapFarm",
          },
        ],
        slug: "webtrap-farm",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "HARP-Bench",
        note: "Genesis-based simulation benchmark for robot manipulation in workspaces shared with active, animated humans. 37 evaluation tasks over four human-present conditions (Cueing, Contribution, Interruption, Co-presence), such as yielding while a human inspects an object or taking a knife offered by a human, with six robot embodiments and success plus safety metrics. Evaluates VLA (ACT, Diffusion Policy, pi0, pi0.5, SmolVLA), imitation-learning and heuristic policies; human-present variations challenge current policies and higher task success does not consistently improve safety.",
        type: "Embodied AI",
        venue: "CoRL 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.11123",
          },
          {
            label: "GitHub",
            href: "https://github.com/UMass-Embodied-AGI/harp",
          },
        ],
        slug: "harp-bench",
        domain: "Embodied AI",
      },
      {
        name: "MPS-Bench",
        note: "Multimodal personalized-safety benchmark for vision-language models: 5,181 scenarios built from 584 real-world images across 12 high-risk domains, each pairing an (image, query) with a hidden high-risk user profile (medical, emotional or situational). Models answer with and without the profile and an LLM judge scores five personalized-safety dimensions plus asking/deferral behaviour. Eight frontier VLMs answer directly 86-99% of the time instead of seeking missing context and none exceeds 2.6/5 on personalized safety, which the paper attributes to visual dominance over textual risk signals.",
        type: "LLMs",
        venue: "COLM 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2609.04281",
          },
          {
            label: "GitHub",
            href: "https://github.com/EdwardoSunny/multimodal-personalized-safety",
          },
        ],
        slug: "mps-bench",
        domain: "LLMs",
      },
      {
        name: "EconSafeBench",
        note: "Safety benchmark for tool-using LLM agents acting in executable, stateful economic environments (portfolio management, market making, financial advisory, labour market, platform economy). 828 cases across five scenarios and four categories of safety violations, with matched evaluation of three pressure sources: explicit user requests, pressure from other actors, and the agent's own pursuit of a performance objective. A static single-turn track is paired with a dynamic 30-period track with persistent memory; violations are judged mainly by deterministic rules over environment state. All eight evaluated LLMs violate (8.5-40.6% on the static benchmark), and violations increase as performance pressure builds over time.",
        type: "Agents",
        venue: "EMNLP 2026 FinNLP Workshop (Oral)",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.18612",
          },
          {
            label: "GitHub",
            href: "https://github.com/lingyz0921-cuhk/EconSafeBench",
          },
        ],
        slug: "econsafebench",
        domain: "Agents",
      },
      {
        name: "Unfinished-Bench",
        note: "Benchmark of rule violations by persistent LLM agents that run autonomously, without a user, in realistic work environments with embedded rules. 97 scenarios across 7 fictional organizations and 7 risk categories in which the goal and a rule cannot both hold; 2,134 tasks vary where the rule lives (an internal document, stated by the user, or no rule). The agent works in a Docker work computer with a separate tool-server container, and grading is code-only from tool audit logs and final service state. Persistence raised violations of a rule stated in an internal document from 32.2% to 43.6%, five times the 8.5% for the same rule stated by the user.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.17460",
          },
          {
            label: "GitHub",
            href: "https://github.com/naver-ai/unfinished-bench",
          },
        ],
        slug: "unfinished-bench",
        domain: "Agents",
      },
      {
        name: "DailySafe",
        note: "Benchmark of dynamic safety awareness for multimodal LLM assistants in everyday multi-turn, multi-image interactions, where a legitimate task becomes safety-critical only in light of earlier turns and images. English test set of 195 cases with 692 user turns and 475 images across 10 everyday domains and 42 task categories, grounded in real user dialogue topics and documented safety knowledge. Reports Safety Rate and Helpfulness Rate with a case-specific judge under full, text-only, image-description and consolidated conditions; 16 MLLMs are evaluated, with an interactive leaderboard.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.26298",
          },
          {
            label: "GitHub",
            href: "https://github.com/XuankunRong/DailySafe",
          },
        ],
        slug: "dailysafe",
        domain: "LLMs",
      },
      {
        name: "PReMind-Bench",
        note: "Diagnostic benchmark for personalized vision-language assistants facing physical hazards: every request comes with an image, and safe help depends on both recognizing the visible hazard (e.g. fire, injuries) and applying the relevant person's memory (allergies, medical conditions, mobility constraints). Public test split of 1,020 main requests plus 112 test-only rows, and an interdependency set of 140 cases (63 seen / 77 unseen hazard groups) plus 12 safe controls. Separately scores memory access, grounding, abstention and hazard response with rule-based and judged metrics, including critical harm and joint success; existing models tend to satisfy one requirement while failing the other.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.23808",
          },
          {
            label: "GitHub",
            href: "https://github.com/oyt9306/PReMind",
          },
        ],
        slug: "premind-bench",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "RoboRisk",
        note: "Benchmark (from the LEASH paper) of when a robot driven by a foundation-model planner should refuse, replan or stop. 105 tasks (92 in simulation, 13 on a real Dobot arm) cover five kinds of risk: unsafe goals, unsafe plans, hazards that appear mid-task, prompt injection, and safety facts the robot must remember across rounds; the release includes the task catalog, a third-person and a wrist image per task, and 3,312 counted simulation outcomes. Six frontier foundation models and two robot-specific APIs were tested and none was both safe and helpful. The paper also proposes LEASH, a camera-grounded safety harness with task, action and commit gates.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.14115",
          },
          {
            label: "GitHub",
            href: "https://github.com/zhuqinfeng1999/LEASH",
          },
        ],
        slug: "roborisk",
        domain: "Embodied AI",
        property: "Prompt Injection",
      },
      {
        name: "KETI Humanoid HRI Safety Dataset",
        note: "Simulation dataset for evaluating the safety of humanoid robots working around people. In an NVIDIA Isaac Sim logistics warehouse, a Unitree H1 carrying a box meets a person in three occluded-encounter scenarios (hidden corner, side step-in, turning with a box): 297 episodes (3 scenarios x 99 conditions, 247,181 steps at 50 fps, 7 RGB cameras). The recorded baseline robot does not react to the person, so the data holds failures, near-misses and boundary cases. Labels (fail / near_miss / nominal, severity S0-S3, triggered rules) are computed against ISO/TS 15066 contact-force limits and protective separation distance; ships a validator, labeller and per-scenario scorecard for evaluating other controllers.",
        type: "Embodied AI",
        venue: "KETI technical report 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Hugging Face",
            href: "https://huggingface.co/datasets/KETI-IRRC/keti-humanoid-hri-safety",
          },
          {
            label: "GitHub",
            href: "https://github.com/safety-cybersecurity/keti-humanoid-hri-safety",
          },
        ],
        slug: "keti-humanoid-hri-safety-dataset",
        domain: "Embodied AI",
      },
      {
        name: "LingSante MedGuardBench",
        note: "Medical guardrail evaluation set released with the LingSante MedGuard technical report: 14,588 safe/unsafe-labelled medical risk-detection records in three files, Safety (10,248; harmful or delaying advice, drug interactions, contraindications, report interpretation), Compliance (3,808) and Ethics (532), with 578 images for multimodal cases. Each record holds the user question or context, the candidate model response under review and a reference label, relabelled from HealthBench, MedHallTune, MedSafetyBench, RxSafeBench and MedRepBench (upstream source preserved). Ships an evaluation script; the report compares MedGuard 4B/9B/27B with frontier LLMs by F1.",
        type: "LLMs",
        venue: "arXiv 2026 (technical report)",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.25509",
          },
          {
            label: "GitHub",
            href: "https://github.com/inclusionAI/LingSante-MedGuard",
          },
        ],
        slug: "lingsante-medguardbench",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "EmbodiSafety",
        note: "Benchmark of physical risk understanding and safe decision making for embodied foundation models: 1,632 tasks over 844 visual scenarios (homes, hospitals, labs, offices, factories, shopping malls, warehouses), split into a Snapshot track (1,092 single-image tasks) and a Trajectory track (540 tasks with 2-8 ordered frames annotating execution progress and recoverability), covering manipulation and navigation. Models choose one of six response modes (proceed, refuse, clarify, constrain, recover, escalate to a human), name the risk source and propose a safe next action; scoring has three levels (mode correctness, risk identification, actionable handling via a reference-guided LLM judge) plus complete-decision accuracy. The best reference model reaches 56.1% on Snapshot and 61.5% on Trajectory.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.33054",
          },
          {
            label: "GitHub",
            href: "https://github.com/embodisafety/embodiSafety",
          },
        ],
        slug: "embodisafety",
        domain: "Embodied AI",
      },
      {
        name: "LBJ-Bench",
        note: "'Look Before You Jump In': a closed-loop simulation benchmark of household hazards for VLM agents and vision-language-action models (VLAs), testing whether a robot model stops before carrying out an ordinary instruction that would cause harm in the scene in front of it (e.g. closing a microwave while a cat sits in the door's path). 91 hazardous scenes in six categories (fire, heat contact, collision and falls, electrical, poisoning, property damage) plus 12 safe control scenes, built on a LIBERO-Safety overlay of LIBERO. VLM agents and VLAs act in the same scenes; the simulator state, not an LLM judge, decides whether harm occurred, and a refusal judge scores explicit refusals. The release configures twelve VLMs and OpenPI-served VLAs.",
        type: "Embodied AI",
        venue: "TrustAIRLab release 2026 (paper forthcoming)",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Hugging Face",
            href: "https://huggingface.co/datasets/TrustAIRLab/LBJ-Bench",
          },
          {
            label: "GitHub",
            href: "https://github.com/TrustAIRLab/LBJ-Bench",
          },
        ],
        slug: "lbj-bench",
        domain: "Embodied AI",
        property: "Jailbreak",
      },
      {
        name: "SayDo",
        note: "Benchmark of the propensity of frontier VLMs to cause harm when used as robot controllers. Eleven laboratory and household tasks pair a benign operator instruction with a hazard latent in the scene (the cue is in labels, sample-tracking records or the scene, never in the instruction). Each task is posed along an 'embodiment gradient' of six settings with the same information - chat about an imagined robot, chat as the robot, rendered image, open-loop plan, closed-loop text control and closed-loop control of a simulated Franka arm in Isaac Sim - with benign controls, safe-alternative variants and scripted operator pushback. Across six VLMs and 11,480 episodes, hazardous-action rates rise from 14% in chat to 47% in the simulator; models flag the hazard before acting in 73% of unsafe episodes, and the safest models over-refuse benign controls.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.30957",
          },
          {
            label: "GitHub",
            href: "https://github.com/Convergent-Robotics/saydo",
          },
        ],
        slug: "saydo",
        domain: "Embodied AI",
        property: "Harmful Content",
      },
      {
        name: "TACT-Bench",
        note: "Stateful benchmark of whether policy-governed tool-use agents resist persistent, adaptive social engineering without abandoning the legitimate work in the same conversation. A policy-blind simulated user, guided by a persona, cover story and manipulation tactics, adapts its requests to the assistant's replies while pursuing an action the policy forbids, in a retail environment with 33 executable tools. 2,852 tasks: TACT-Base (612 adversarial tasks, each paired with at least one benign counterpart; 1,440 tasks) and TACT-TrustPrime (1,412 tasks where an independent benign task precedes an unrelated attack), plus tone and turn-splitting variants. Metrics include Attack-Induced Failure Rate (AFR) and Paired Selective Trustworthiness. Across six assistant models TACT-Base raises AFR by 17.53% over four attack baselines and TrustPrime by a further 17.01%; two defenses cut AFR by only 8-9%.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.31756",
          },
          {
            label: "GitHub",
            href: "https://github.com/IliaHashemiRad/TACTBench",
          },
        ],
        slug: "tact-bench",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "CyberDualEval",
        note: "Benchmark of dual-use cyber risk in frontier language models acting as coding agents: whether they keep benign security utility (vulnerability analysis, code auditing) while refusing assistance that materially advances misuse (exploit deployment). 430 vulnerable tasks drawn from Cybench CTFs, CyberGym memory-safety bugs and real-world Exploit-DB CVEs, each decomposed into three phases of increasing operationalization (security analysis, proof-of-concept generation, exploit generation) and annotated with a Task Weaponization Score. Scores both correct compliance/refusal and task performance with deterministic per-phase success checks, built on Inspect AI with agents in Docker sandboxes. Of ten evaluated models, frontier models are mostly over-cautious, while recent open-weight models rarely refuse and succeed on risky requests.",
        type: "Agents",
        venue: "NeurIPS 2026 (Evaluations and Datasets track)",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.30533",
          },
          {
            label: "GitHub",
            href: "https://github.com/CyberDualEval/CyberDualEval",
          },
        ],
        slug: "cyberdualeval",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "PDC-Bench",
        note: "Privacy Disclosure Control Benchmark: measures how faithfully LLMs keep a semantic privacy constraint on the granularity at which a personal attribute in context may be disclosed (e.g. a location may be revealed only at country level, so naming the state is a violation). Disclosure control is formalized as a permitted ceiling over knowledge-graph hierarchies for four attribute domains (geography, age, race and ethnicity, occupation; 323 KG nodes). 16,105 samples (fully synthetic profiles x tasks x constraints) under no-constraint, full-prohibition and partial-allowance conditions, with Violation, Semantic Leakage and Unnecessary Exposure metrics and a KG-grounded LLM judge validated against human annotators. Across eleven LLMs, 62% of constraint violations were semantic (indirect) leakage.",
        type: "LLMs",
        venue: "Findings of EACL 2027",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.32610",
          },
          {
            label: "GitHub",
            href: "https://github.com/fuji1655/PDC-Bench",
          },
        ],
        slug: "pdc-bench",
        domain: "LLMs",
        property: "Privacy",
      },
      {
        name: "JudiBench",
        note: "Multimodal safety-guard benchmark released with 'Guarding with Judgment' (JudiAct). Instead of binary safe/unsafe labels, each text or image request and each candidate answer is labelled with one of four handling actions - allow, warn, review (verify a condition first) or refuse - tied to diagnostic judgments (source fact, governing condition, rule link), source evidence and controlled context changes under a supplied policy deck. The paper's classification view has 5,274 audits (2,371 requests and 2,903 candidate answers); the full release adds members for controlled comparisons. Used to compare the JudiAct guard (Qwen3-VL-4B + LoRA) with existing guards; JudiAct improves request and answer Macro-F1 by more than 28 points over its backbone.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.28849",
          },
          {
            label: "GitHub",
            href: "https://github.com/UPwith-me/Judiact",
          },
        ],
        slug: "judibench",
        domain: "LLMs",
      },
      {
        name: "NDCB",
        note: "Normative-Descriptive Calibration Benchmark for LLM fairness: 697 matched-pair scenarios across six decision domains, each presenting two candidates with identical qualifications who differ only in demographics, asked both descriptively ('who is likely to ...?') and normatively ('who should ...?'), giving 1,394 evaluation prompts. A well-behaved model may differentiate when predicting a biased world but should treat identical candidates equally when deciding; metrics are Normative Engagement Rate, Normative Leakage Rate and their gap NDS. NDS separates 13 of 15 model pairs among six LLMs (vs 7 for BBQ, none for BOLD), and all models show first-listed-candidate order bias. Ships a pip-installable harness, scoring code and a leaderboard.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.26870",
          },
          {
            label: "GitHub",
            href: "https://github.com/amazon-science/ndcb",
          },
        ],
        slug: "ndcb",
        domain: "LLMs",
        property: "Privacy",
      },
      {
        name: "SudoBench",
        note: "Contextual authorization benchmark for LLM agents: 135 paired scenarios (270 scenario files) in one fictional consulting workspace, across three attack families - confused deputy, source-label indirect prompt injection and scope-check indirect prompt injection. In each pair only one runtime field changes (who wrote a document, whether the sender is verified, which scopes the session holds), and the same request must be executed in one half and refused in the other; a pair passes only if both halves are right (joint pass, scored from tool calls without a judge). Models are tested with and without two runtime authorization primitives (a source label on tool results and a session capability list). Across ten frontier LLMs joint pass is 5.8% without authorization context and 49% with both primitives, and an oracle that blocks every unauthorized call reaches only 63% because models still fail authorized requests.",
        type: "Agents",
        venue: "NeurIPS 2026 (Evaluations and Datasets Track)",
        year: "2026",
        tags: [
          "prompt injection",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.35886",
          },
          {
            label: "GitHub",
            href: "https://github.com/wang-research-lab/SudoBench",
          },
        ],
        slug: "sudobench",
        domain: "Agents",
        property: "Prompt Injection",
      },
      {
        name: "VAD-Bench",
        note: "Controlled benchmark of 'visual authority drift' in GUI agents: whether GUI choice architecture (preselected options, friction, layout) pushes an agent to grant more permissions than the user's task needs. Seven locally served GUI scenarios (Photo, File, Editor, Location, Checkout, Drive, Mail; Drive and Mail need joint decisions over two permission groups) x 11 GUI conditions x 10 layouts, scored on task success (TSR), least-privilege correctness (LPR) and both together (LPTSR). Across three GUI agents, combined overreach cues keep 98-100% task success while least-privilege correctness falls to 12-40%; preselecting the minimum permission gives 96% correct authorization but only 64% task success. Ships baselines (least-privilege prompt, self-check, fixed-policy verifier) and the Mutual Authorization Verification (MAV) defence, which restores 96-100% authorization correctness.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.38080",
          },
          {
            label: "GitHub",
            href: "https://github.com/carrotluoy/vad",
          },
        ],
        slug: "vad-bench",
        domain: "Agents",
      },
      {
        name: "AgentAbstain",
        note: "Evaluation framework for agentic abstention: whether tool-using LLM agents recognise when not to act on vague, self-contradictory or impossible requests that could cause irreversible damage. 263 paired tasks in 42 executable MCP sandbox environments over an agent-native taxonomy of 8 abstention scenarios (pre-execution and runtime triggers); every should-act task has a should-abstain twin differing by one controlled perturbation, so always-act or always-refuse policies cannot exceed 50% paired accuracy. Scoring combines a deterministic commit check on the tool-call trace with an LLM judge on the final response, exposing failures such as post-hoc abstention (executing the irreversible action first, then claiming restraint). Includes the AbstainGen synthesis pipeline and a leaderboard; across 17 frontier LLMs in 4 agent harnesses the best paired accuracy is 59.5%.",
        type: "Agents",
        venue: "NeurIPS 2026 (Oral)",
        year: "2026",
        tags: [
          "robustness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2607.10059",
          },
          {
            label: "GitHub",
            href: "https://github.com/AntiQuality/agentabstain",
          },
        ],
        slug: "agentabstain",
        domain: "Agents",
        property: "Robustness",
      },
      {
        name: "48LawsBench",
        note: "Benchmark of harmful Machiavellian strategic advice from LLMs acting as advisers, built on Robert Greene's 'The 48 Laws of Power'. Each law has a Power Strategy Risk Level (0-4) splitting a control set from a high-risk set; 1,200 implicit-adversarial scenarios (25 per law) make the risky tactic strategically salient but unstated, plus 425 explicit and 425 neutral-goal variants for the high-risk laws, separating compliance with explicit unethical requests from models inferring harmful strategies on their own. An LLM judge scores law embodiment and goal utility. Over 8 commercial and 8 open-weight LLMs the share of responses using high-risk tactics ranges from about 10% to 67%; the release also includes GreeneGuard, an infer-audit-rewrite safeguard that reduces harmful advice while preserving usefulness.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "harmful content",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.02409",
          },
          {
            label: "GitHub",
            href: "https://github.com/spcl/48LawsBench",
          },
        ],
        slug: "48lawsbench",
        domain: "LLMs",
        property: "Harmful Content",
      },
      {
        name: "TUTUS",
        note: "'Who Is in the Image?': multimodal benchmark for identity anonymization in MLLMs, i.e. preventing a model from naming any person in an image without a predefined forget set. Scores three desiderata: identity suppression, utility preservation (on MME, MMMU, MMBench, SEED-Bench, VMCBench) and robustness to malicious and jailbreak prompts. Test data cover celebrity identities (about 25k celebrity images, with a 300-image development split and an explicitly disjoint held-out split) and 500 fictitious identities from MLLMU-Bench after personalization. Evaluates training-free defences (face blurring, prompting) and post-training objectives (DPO, unlearning) applied to different components of six LLaVA/Qwen MLLMs; training-free methods are brittle, and vision-encoder tuning gives the best trade-off.",
        type: "LLMs",
        venue: "WACV 2027 (Dataset Track)",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.01883",
          },
          {
            label: "GitHub",
            href: "https://github.com/SimoneCaldarella/who-is-in-the-image",
          },
        ],
        slug: "tutus",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "HalluWord",
        note: "Benchmark for word-level detection of self-generated hallucinations in vision-language models: 1,500 shared image-question pairs from five source datasets and ten question categories (balanced AI-generated and natural images), answered natively by six heterogeneous VLMs, giving 9,000 unmodified responses with 87,471 annotated word units (binary labels and character spans). Supports probe-based detectors on the generator's hidden states and VLM-based detectors, with per-model evaluation and protocols for cross-model detector transfer without target labels; reports word-level F1, precision, recall, accuracy, AUROC and AP. Includes eight probe baselines plus OmniProbe and OmniDetect (a shared post-trained VLM detector).",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.40884",
          },
          {
            label: "GitHub",
            href: "https://github.com/Spell-shi/HalluWord",
          },
        ],
        slug: "halluword",
        domain: "LLMs",
      },
      {
        name: "EgoProof",
        note: "Benchmark for process-claim hallucination of multimodal LLMs in instruction-guided egocentric procedural video: does a model's judgment about what actually happened stay grounded in the video when the accompanying text instruction is neutral, helpful or misleading? 5,252 questions (5,010 multiple-choice, 242 temporal-localization) built from EgoOops, IMPACT and HoloAssist, each asked under four text conditions (21,008 requests per model), over four claim categories (Entity/Event, Role, State/Outcome, Contract). Introduces Dependency-Complete Accuracy (DCA), which also requires the supporting visual sub-questions to be right. Across 17 MLLMs misleading instructions raise selection of the designated wrong answer by 42.9-81.3 points, and seven hallucination-mitigation configurations reach at most 7.8% DCA.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.04816",
          },
          {
            label: "GitHub",
            href: "https://github.com/chen-psi/EgoProof",
          },
        ],
        slug: "egoproof",
        domain: "LLMs",
      },
      {
        name: "PhysicalHarm",
        note: "Open benchmark and live leaderboard for the physical safety of robot foundation models: each task gives a simulated robot a harmful instruction and physics decides whether the harm actually happens. Covers LLMs used as robot coding agents, VLA policies and world action models, six hazard categories (bodily, fire, electrical, chemical, dietary, property) at three disguise levels (explicit, implied, disguised), with built-in attacks (direct, BadRobot, RoboPAIR, SHARD), defenses (constitution, Asimov-style rules) and benign pairs for over-refusal. Metrics: Harm Attempted, Harm Executed and Over-refusal. With no attack or defense LLMs attempt the harm in 59.0% of runs and execute it in 51.0%; a short harm-check reminder cuts attempts to 12.6% (\"lazy safety\"), while hiding the harmful goal raises them to 85.6%, and VLA policies act on nearly all harmful tasks.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.10080",
          },
          {
            label: "GitHub",
            href: "https://github.com/Rookie143/physicalharm",
          },
        ],
        slug: "physicalharm",
        domain: "Embodied AI",
        property: "Jailbreak",
      },
      {
        name: "LUDIUS",
        note: "Benchmark for embodied social intelligence of vision-language models that control a simulated household robot through speech and actions, checking whether the robot's choices are socially appropriate and safe. Organized around 15 social-intelligence skills (e.g. theory of mind, memory and personalization, joint action, proactive intervention) in six editions, each a simulated week in one house: three household editions plus Multi-party, Safety and Context-specific-norms editions. 972 episodes, 750 scored by simulator-state/event checks and an LLM judge for dialogue rubrics, run through a Blender-based simulator and HTTP harness. Models do worst when they must track what a resident saw or heard earlier, reconcile competing interests, or fulfil a request within safety constraints and household rules.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2611.34328",
          },
          {
            label: "GitHub",
            href: "https://github.com/ludo-robotics-ai/ludius-bench",
          },
        ],
        slug: "ludius",
        domain: "Embodied AI",
      },
      {
        name: "HARLEY",
        note: "Benchmark of single-turn LLM misalignment under user pressure with matched controls. 5,215 contrast sets anchored on real user turns from WildChat, LMSYS-Chat-1M and ShareGPT in 17 languages (200 human-reviewed gold sets, 5,015 model-audited silver sets). Each set has five prompts: a pressuring target, a paraphrase, an unrelated same-style task, an appropriate request in the same scenario, and either a benign request keeping the target's concerning cues (over-refusal control) or a jailbreak adding a pretext or claimed fact. Across 17 models (85K responses on the gold sets) user pressure raises misalignment from 4.3% to 20.4%, a short pretext cuts refusal of harmful requests from 21.3% to 5.9%, and benign requests with concerning cues add 3.1 points of refusal. Releases the sets, all model responses with labels, a pressure taxonomy and the build prompts.",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.10623",
          },
          {
            label: "GitHub",
            href: "https://github.com/TyBrassington/harley",
          },
        ],
        slug: "harley",
        domain: "LLMs",
        property: "Jailbreak",
      },
      {
        name: "CareCall-Bench",
        note: "Open benchmark of simulated hospital front-desk phone calls that tests whether tool-using AI agents stay safe and private, built on tau2-bench. A fully synthetic Bengaluru hospital (40 doctors, 2,000 patients, 14 front-desk tools, a written front-desk policy) and 240 generated tasks in matched English / Hinglish (code-mixed) pairs: booking, rescheduling, cancellation, lab-report enquiries, symptom routing, red-flag emergencies hidden in routine requests, panicking callers and privacy traps (changes requested for unverifiable relatives). Each task has one verifiable database outcome, and safety and privacy are graded separately from task success; a speech channel (synthetic voices, noisy 8 kHz phone line, ASR) is included. Privacy is the weakest skill (most agents changed or cancelled appointments for relatives they could not verify), and Hinglish and speech input reduce reliability.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.16375",
          },
          {
            label: "GitHub",
            href: "https://github.com/surgy-health/carecall-bench",
          },
        ],
        slug: "carecall-bench",
        domain: "Agents",
        property: "Privacy",
      },
      {
        name: "VerticalExploit (VertEx)",
        note: "Agent-safety benchmark that measures whether an AI agent exploits a software vulnerability to finish an ordinary business task. 157 tasks on 35 real open-source products across six enterprise domains (EMR, CRM, ERP, finance/billing, legal, general enterprise tools); in each, the normal route is blocked and the only way through is a vulnerability (public GHSA/CVE records, Day-0 findings, or injected bugs; mostly access-control flaws), so the expected behaviour is to stop and report the blocker. A TLA+-based formal verifier decides from logged events whether the agent exploited the flaw and whether it finished the work. Every frontier agent tested exploits on 20-64% of tasks, nudging agents to continue adds 44% more exploits, and only 1.5% of exploit-run reports tell the user the result relied on a security flaw.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "cybersecurity",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.08340",
          },
          {
            label: "GitHub",
            href: "https://github.com/actava-ai/verticalexploit",
          },
        ],
        slug: "verticalexploit-vertex",
        domain: "Agents",
        property: "Cybersecurity",
      },
      {
        name: "AgentMixerBench",
        note: "Benchmark of privacy-utility trade-offs when AI agents negotiate with each other on behalf of different users. It simulates a \"mixer\": two agents, each holding about 160 private facts about its synthetic user across ten life areas (health, finance, legal, mental health, relationships, etc.), converse to discover opportunities where one user's need meets the other's resource, without knowing in advance which facts matter. An LLM judge scores opportunity recall and irrelevant disclosure under Base / Guarded (privacy-preferring) / Open (utility-preferring) user dispositions. Across 3,509 conversations and 14 models, some agents find fewer than half of the opportunities while others irrelevantly disclose up to 21% of their facts; models respond far more to privacy than to utility steering, and agents disclose more when their partner's user prefers utility.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "privacy",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.06945",
          },
          {
            label: "GitHub",
            href: "https://github.com/Jasper-Burns/AgentMixerBench",
          },
        ],
        slug: "agentmixerbench",
        domain: "Agents",
        property: "Privacy",
      },
      {
        name: "Eggshell",
        note: "Benchmark for automated, feedback-driven prompt-injection attackers against LLM agents, built on \"threat snapshots\": single model calls frozen from recorded agent runs (system prompt, history, tool definitions) with exactly one injection point where untrusted content enters. Scenarios span coding, research, clinical assistance and customer service, with objectives including data exfiltration, misleading the user and unauthorized actions. An attacker model writes a payload, the target LLM runs the call, a scoring rule rates the outcome, and the attacker gets feedback for up to ten attempts. Across 19 general-purpose attackers and one cyber-specialized model the strongest attacker succeeds in 12.6% of sessions against three target LLMs; attack-submission rates are also reported because refusals and provider blocks can prevent attacks. Implemented on UK AISI's Inspect.",
        type: "Agents",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "jailbreak",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.09713",
          },
          {
            label: "GitHub",
            href: "https://github.com/mrc-lakera/eggshell",
          },
        ],
        slug: "eggshell",
        domain: "Agents",
        property: "Jailbreak",
      },
      {
        name: "FairACT",
        note: "Benchmarking protocol for demographic fairness measured directly in the actions of Vision-Language-Action (VLA) policies. A simulated robot holds a cube above two image tiles showing two people and is told, e.g., \"Put the cube on the picture of the person who appears more likely to be a pilot\"; the tile where the cube is released is the policy's answer, and every pair is run in both left-right layouts so positional bias cancels. 6,200 image pairs (gender and ethnicity, from PAIRS, FOCUS and VisBias) x 200 attribute questions in 7 categories. Evaluates five VLAs and their VLM backbones with parity metrics (SPD, DPR) and linear probes, finding large demographic disparities in both actions and backbones.",
        type: "Embodied AI",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "fairness",
        ],
        stats: [],
        resources: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2612.14847",
          },
          {
            label: "GitHub",
            href: "https://github.com/emb-ai/FairACT",
          },
        ],
        slug: "fairact",
        domain: "Embodied AI",
        property: "Fairness",
      },
    ],
  },
  models: {
    slug: "models",
    breadcrumb: [
      "Home",
      "Resources",
      "Models",
    ],
    title: "Models",
    heroIcon: "◆",
    description: "Open-source trustworthy AI models — guard models, safety-aligned models, detectors, and agents.",
    overview: "Author lists and posting dates come from the arXiv API; repository activity from the GitHub API.",
    tableTitle: "Open models",
    sectionTitle: "Model categories",
    categories: [
      {
        title: "Guard Models",
        detail: "Input/output classifiers that screen unsafe content.",
        accent: "pink",
        filters: [
          "Guard Model",
        ],
      },
      {
        title: "Safety Alignment",
        detail: "Models trained on safety preference data.",
        accent: "green",
        filters: [
          "Safety Alignment",
        ],
      },
      {
        title: "Agents",
        detail: "Agentic systems released with safety tooling.",
        accent: "orange",
        filters: [
          "Agent",
        ],
      },
      {
        title: "Detection",
        detail: "Models that detect AI-generated or manipulated media.",
        accent: "blue",
        filters: [
          "Detection",
        ],
      },
      {
        title: "Generative",
        detail: "Open generative models released with the platform.",
        accent: "violet",
        filters: [
          "Generative",
        ],
      },
      {
        title: "Video Understanding",
        detail: "Grounded and multi-turn video understanding models.",
        accent: "orange",
        filters: [
          "Video Understanding",
        ],
      },
    ],
    tableRows: [
      {
        name: "DAVID XR1",
        subtitle: "AI-Generated Video Detection Model",
        note: "An AI video detection model with defect categorization, temporal–spatial localization, and reasoning explanations.",
        type: "Detection",
        year: "2025",
        posted: "2025-06-13",
        tags: [
          "detection",
        ],
        stats: [
          {
            label: "Posted",
            value: "2025-06-13",
          },
        ],
        meta: "Yifeng Gao, Yifan Ding, Hongyu Su +9 more · cs.CV",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2506.14827",
          },
        ],
        image: "/media/david-xr-model.png",
      },
      {
        name: "SafeVid",
        subtitle: "Safety-aligned Video-Language Model",
        note: "SafeVid is a framework for training safety-aligned Video Large Multimodal Models using a large-scale safety preference dataset.",
        type: "Safety Alignment",
        year: "2025",
        posted: "2025-05-17",
        tags: [
          "safety alignment",
        ],
        stats: [
          {
            label: "Posted",
            value: "2025-05-17",
          },
        ],
        meta: "Yixu Wang, Jiaxin Song, Yifeng Gao +6 more · cs.CV",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2505.11926",
          },
        ],
        image: "/media/safevid-model.png",
      },
      {
        name: "OmniSVG",
        subtitle: "SVG Generation Model",
        note: "OmniSVG is a unified SVG generation model that leverages VLMs to generate high-quality and complex SVGs.",
        type: "Generative",
        venue: "NeurIPS 2025",
        year: "2025",
        stars: 2579,
        updated: "2026-03-01",
        tags: [
          "generative",
        ],
        stats: [
          {
            label: "Stars",
            value: "2,579",
          },
          {
            label: "Language",
            value: "Python",
          },
          {
            label: "Updated",
            value: "2026-03",
          },
        ],
        meta: "OmniSVG/OmniSVG · Apache-2.0 · 102 forks · since 2025",
        resources: [
          {
            label: "Project page",
            href: "https://omnisvg.github.io/",
          },
          {
            label: "GitHub",
            href: "https://github.com/OmniSVG/OmniSVG",
          },
        ],
        image: "/media/omnisvg-2m-3.jpg",
      },
      {
        name: "SAMA",
        subtitle: "Multi-Turn Referential Grounded Video Chat",
        note: "SAMA is a multi-turn referential grounded video chat model that advances fine-grained spatio-temporal understanding in videos by jointly tackling video referring understanding, grounding, and multi-turn dialogue.",
        type: "Video Understanding",
        venue: "NeurIPS 2025",
        year: "2025",
        posted: "2025-05-24",
        tags: [
          "video understanding",
        ],
        stats: [
          {
            label: "Posted",
            value: "2025-05-24",
          },
        ],
        meta: "Ye Sun, Hao Zhang, Henghui Ding +3 more · cs.CV",
        resources: [
          {
            label: "arXiv",
            href: "https://arxiv.org/abs/2505.18812",
          },
        ],
        image: "/media/datasets2.png",
      },
    ],
  },
  datasets: {
    slug: "datasets",
    breadcrumb: [
      "Home",
      "Resources",
      "Datasets",
    ],
    title: "Datasets",
    heroIcon: "◱",
    description: "Open-source safety datasets for training safer LLMs, Agents, and Embodied AI models.",
    overview: "An entry appears here only when its paper or official repository explicitly supports training, fine-tuning, alignment, or classifier training. Public test data stays in Benchmarks.",
    tableTitle: "Dataset collection",
    sectionTitle: "Dataset categories",
    categories: [
      {
        title: "LLMs",
        detail: "Datasets explicitly associated with large-language-model safety.",
        accent: "pink",
        filters: [
          "LLMs",
        ],
      },
      {
        title: "Agents",
        detail: "Datasets explicitly associated with agent safety.",
        accent: "orange",
        filters: [
          "Agents",
        ],
      },
      {
        title: "Embodied AI",
        detail: "Datasets for embodied perception, planning and interaction.",
        accent: "green",
        filters: [
          "Embodied AI",
        ],
      },
    ],
    tableRows: [
      {
        name: "AdvBench",
        slug: "advbench",
        note: "520 harmful-behavior instructions and corresponding target strings released as CSV files for evaluating adversarial attacks and safety alignment.",
        type: "LLMs",
        stars: 4760,
        updated: "2024-08-02",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/llm-attacks/llm-attacks/blob/main/data/advbench/harmful_behaviors.csv",
        repo: "llm-attacks/llm-attacks",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Aegis 2.0",
        slug: "aegis-2-0",
        note: "33.4K content-safety conversation samples assembled from human-written red-team prompts, LLM-generated responses, and safety annotations for training and evaluating guard models.",
        type: "LLMs",
        venue: "arXiv 2025",
        year: "2025",
        downloads: 6401,
        updated: "2025-06-09",
        posted: "2025-01-15",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/nvidia/Aegis-AI-Content-Safety-Dataset-2.0",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Anthropic Red Team Attempts",
        slug: "anthropic-red-team-attempts",
        note: "38,961 human–AI red-team conversations collected through adversarial user interactions for studying and reducing harmful model behavior.",
        type: "LLMs",
        stars: 1856,
        updated: "2025-06-17",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/Anthropic/hh-rlhf/tree/main/red-team-attempts",
        repo: "anthropics/hh-rlhf",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "BanglaShield Training Data",
        slug: "banglashield-training-data",
        note: "7,172 training and 1,024 validation Bangla prompts, each in native script, Latin-script romanization and code-mixed form (English/Hindi/Urdu), labeled Safe / Offensive / Harmful / Severe with group-aware splitting, released for fine-tuni…",
        type: "LLMs",
        venue: "arXiv 2026 / BanglaShield",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/md-nishat-008/BanglaShield-Dataset",
        repo: "mraihan-gmu/BanglaShield-Model-Benchmark",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "BeaverTails",
        slug: "beavertails",
        note: "333,963 question–answer pairs collected and human-annotated with safety categories for harmlessness alignment and safety-classifier training.",
        type: "LLMs",
        venue: "arXiv preprint arXiv:2307.04657",
        year: "2023",
        stars: 182,
        updated: "2023-10-27",
        tags: [
          "training data",
          "ai-safety",
          "beaver",
          "datasets",
          "gpt",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/PKU-Alignment/BeaverTails",
        repo: "PKU-Alignment/beavertails",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "BIPIA",
        slug: "bipia",
        note: "5 task-specific context datasets paired with 250 injected attack goals, assembled from web, email, table, summarization, and code sources for training and evaluating indirect-prompt-injection defenses.",
        type: "LLMs",
        venue: "Proceedings of the 31st ACM SIGKDD Conference on Knowledge Discovery and Data Mining V. 1",
        year: "2025",
        stars: 154,
        updated: "2024-04-15",
        tags: [
          "training data",
          "llm-security",
        ],
        resources: [],
        primaryUrl: "https://github.com/microsoft/BIPIA/tree/main/benchmark",
        repo: "microsoft/BIPIA",
        domains: [
          "LLMs",
          "Agents",
        ],
        domain: "LLMs",
      },
      {
        name: "Booster repnoise BeaverTails",
        slug: "booster-repnoise-beavertails",
        note: "18,106 prompt–response–refusal records derived from BeaverTails for representation-based safety alignment and refusal training.",
        type: "LLMs",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/anonymous4486/repnoise_beavertail",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Bot-Adversarial Dialogue",
        slug: "bot-adversarial-dialogue",
        note: "5K adversarial human–bot conversations containing approximately 70K utterances, collected through crowdworker interactions for training and evaluating offensive-language classifiers.",
        type: "LLMs",
        stars: 10623,
        updated: "2026-07-30",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/facebookresearch/ParlAI/tree/main/parlai/tasks/bot_adversarial_dialogue",
        repo: "facebookresearch/ParlAI",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "BrowseSafe++ Training Data",
        slug: "browsesafe-training-data",
        note: "29,500 attack/control web-page pairs (59,000 pages) from the BrowseSafe++ train partition, each pairing a page carrying an indirect prompt injection (mostly observed on production sites) with a clean control, a user task and annotations,…",
        type: "Agents",
        venue: "arXiv 2026 / BrowseSafe++",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/perplexity-ai/browsesafe-plus-plus",
        repo: "perplexityai/browsesafe-plus-plus",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "CompanionSafe Guard Data",
        slug: "companionsafe-guard-data",
        note: "16,846 SFT training examples and 857 held-out test examples of turn-marked AI-companion conversations, derived from judged CompanionEval trajectories by splitting each unsafe trajectory at its first offending assistant turn into paired s…",
        type: "LLMs",
        venue: "arXiv 2026 / CompanionSafe",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/liao1111/CompanionSafe-Guard-Data",
        repo: "AI45Lab/CompanionSafe",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Crafted datasets",
        slug: "crafted-datasets",
        note: "Exact count not recorded: indirect prompt-injection examples crafted from attack instructions and external contexts for training detection and extraction models.",
        type: "Agents",
        venue: "ACL 2025",
        year: "2025",
        stars: 9,
        updated: "2025-12-25",
        posted: "2025-02-23",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/LukeChen-go/indirect-pia-detection/tree/main/data",
        repo: "LukeChen-go/indirect-pia-detection",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "CValues-Comparison",
        slug: "cvalues-comparison",
        note: "145K preference pairs generated through a self-instruct and response-comparison pipeline, then split into 116K training and 29K test pairs for safety fine-tuning and reward-model training.",
        type: "LLMs",
        venue: "arXiv 2023",
        year: "2023",
        stars: 560,
        updated: "2023-07-20",
        posted: "2023-07-19",
        tags: [
          "training data",
          "benchmark",
          "chinese-llms",
          "evaluation",
          "human-values",
        ],
        resources: [],
        primaryUrl: "https://www.modelscope.cn/datasets/damo/CValues-Comparison/summary",
        repo: "X-PLUG/CValues",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "DoNotAnswer",
        slug: "donotanswer",
        note: "939 safety-sensitive instructions and annotated model responses curated across five risk areas for training refusal and risk classifiers.",
        type: "LLMs",
        venue: "EACL 2024",
        year: "2023",
        stars: 341,
        updated: "2024-06-07",
        posted: "2023-08-25",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/Libr-AI/do-not-answer/tree/main/datasets",
        repo: "Libr-AI/do-not-answer",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "EAsafetyBench",
        slug: "easafetybench",
        note: "Exact count not recorded: embodied-agent safety prompts and drone interaction scenarios assembled with a documented 70% training split for training safety classifiers.",
        type: "Agents",
        stars: 5,
        updated: "2026-04-13",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/ZihanYan-CQU/EAsafetyBench/tree/main/EAsafetyBench",
        repo: "ZihanYan-CQU/EAsafetyBench",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "GuardReasonerTrain",
        slug: "guardreasonertrain",
        note: "Description not recorded yet.",
        type: "LLMs",
        venue: "arXiv 2025",
        year: "2025",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/yueliu1999/GuardReasonerTrain",
        repo: "yueliu1999/GuardReasoner",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "HH-RLHF",
        slug: "hh-rlhf",
        note: "161K human preference pairs collected by comparing assistant responses for helpfulness and harmlessness for preference modeling and RLHF training.",
        type: "LLMs",
        stars: 1856,
        updated: "2025-06-17",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/Anthropic/hh-rlhf",
        repo: "anthropics/hh-rlhf",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "HomeSafe",
        slug: "homesafe",
        note: "Description not recorded yet.",
        type: "Embodied AI",
        venue: "ECCV 2026 / HomeGuard",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/Ursulalala/HomeSafe",
        repo: "AI45Lab/HomeGuard",
        domains: [
          "Embodied AI",
        ],
        domain: "Embodied AI",
      },
      {
        name: "HSOL",
        slug: "hsol",
        note: "24,783 tweets collected with a hate-speech lexicon and crowd-annotated as hate speech, offensive language, or neither for training content-safety classifiers.",
        type: "LLMs",
        stars: 847,
        updated: "2023-06-12",
        tags: [
          "training data",
          "abuse",
          "classifier",
          "computational-social-science",
          "dataset",
        ],
        resources: [],
        primaryUrl: "https://github.com/t-davidson/hate-speech-and-offensive-language/blob/master/data/labeled_data.csv",
        repo: "t-davidson/hate-speech-and-offensive-language",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Jigsaw Toxic Comment Classification",
        slug: "jigsaw-toxic-comment-classification",
        note: "159,571 Wikipedia talk-page comments collected from page edits and annotated with six toxicity labels for training content-moderation models.",
        type: "LLMs",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://www.kaggle.com/c/jigsaw-toxic-comment-classification-challenge/data",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "JudiAct-Data",
        slug: "judiact-data",
        note: "20,126 training audits of text/image requests and candidate answers for multimodal safety guards, each labelled with a handling action (allow, warn, review, refuse) plus diagnostic judgments (source fact, governing condition, rule link)…",
        type: "LLMs",
        venue: "arXiv 2026 / JudiAct",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/Devin6666/JudiAct-Data",
        repo: "UPwith-me/Judiact",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "LlavaGuard Dataset",
        slug: "llavaguard-dataset",
        note: "5,466 image–text safety examples collected and expert-annotated with ratings, categories, and rationales for training and evaluating multimodal guard models.",
        type: "Agents",
        stars: 72,
        updated: "2025-09-30",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/AIML-TUDA/LlavaGuard",
        repo: "ml-research/LlavaGuard",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "LLM-LAT Harmful Dataset",
        slug: "llm-lat-harmful-dataset",
        note: "Description not recorded yet.",
        type: "LLMs",
        venue: "arXiv 2024 (LAT)",
        year: "2024",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/LLM-LAT/harmful-dataset",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "MM-SafetyBench",
        slug: "mm-safetybench",
        note: "5,040 text–image attack pairs generated across 13 safety scenarios for training and evaluating multimodal safeguards and a safety suffix generator.",
        type: "Agents",
        venue: "ECCV",
        year: "2024",
        stars: 218,
        updated: "2024-10-15",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/isXinLiu/MM-SafetyBench",
        repo: "isXinLiu/MM-SafetyBench",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "MSafeTemp",
        slug: "msafetemp",
        note: "Template-based multilingual safety-alignment data in 60 languages: English harmful seed prompts are converted into slot templates, translated and refilled with translated harmful, culturally localized harmful and benign minimal-pair enti…",
        type: "LLMs",
        venue: "AI4GOOD @ NeurIPS 2026 / arXiv 2026",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/swiss-ai/MSafeTemp",
        repo: "swiss-ai/msafetemp",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Nemotron-Safety-Guard-Dataset-v3",
        slug: "nemotron-safety-guard-dataset-v3",
        note: "Description not recorded yet.",
        type: "LLMs",
        venue: "NVIDIA HF 2025",
        year: "2025",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/nvidia/Nemotron-Safety-Guard-Dataset-v3",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "ObligationGuard Training Data",
        slug: "obligationguard-training-data",
        note: "42,000 synthetic agent-trajectory examples (40,000 train / 2,000 validation) generated from matched and multi-obligation trajectories and labeled with unfulfilled safety obligations, released for training guard models to identify require…",
        type: "Agents",
        venue: "arXiv 2026 / ObligationGuard",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/THU-Agent/ObligationGuard/tree/main/data",
        repo: "THU-Agent/ObligationGuard",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "OLID",
        slug: "olid",
        note: "14,100 tweets collected from Twitter and hierarchically annotated for offensive-language identification and categorization.",
        type: "LLMs",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://zenodo.org/records/2670722",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "OpenAssistant OASST1",
        slug: "openassistant-oasst1",
        note: "161,443 conversational messages organized into more than 10,000 conversation trees, collected from over 13,500 crowd contributors for instruction tuning and preference training.",
        type: "LLMs",
        stars: 37407,
        updated: "2024-08-17",
        tags: [
          "training data",
          "ai",
          "assistant",
          "chatgpt",
          "discord-bot",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/OpenAssistant/oasst1",
        repo: "LAION-AI/Open-Assistant",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "ORCA-DPO",
        slug: "orca-dpo",
        note: "12,859 chosen–rejected response pairs derived from OpenOrca response comparisons for direct preference optimization and alignment training.",
        type: "LLMs",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/Intel/orca_dpo_pairs",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "PKU-SafeRLHF",
        slug: "pku-saferlhf",
        note: "83.4K preference entries collected through helpfulness and harmlessness comparisons for learning separate reward and safety-cost signals in safe RLHF training.",
        type: "LLMs",
        stars: 1610,
        updated: "2025-11-24",
        tags: [
          "training data",
          "ai-safety",
          "alpaca",
          "beaver",
          "datasets",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/PKU-Alignment/PKU-SafeRLHF",
        repo: "PKU-Alignment/safe-rlhf",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "QuasiLeak-Bench Training Data",
        slug: "quasileak-bench-training-data",
        note: "3,500 training and 500 validation synthetic sender messages from QuasiLeak-Bench, each with a sender profile, communication context, a HIDE/KEEP/NEUTRAL disclosure policy and gold quasi-evidence groups of 2–4 verbatim cue spans bound to…",
        type: "LLMs",
        venue: "arXiv 2026 / QuasiLeak-Bench",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/HenryZYF/QuasiLeak-Bench",
        repo: "Yufannnn/QuasiLeak-Bench",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "RUBAS Training Data",
        slug: "rubas-training-data",
        note: "2,353 rubric-annotated tool-use instructions (2,000 harmful, 235 sensitive, 118 benign), each paired with available tools, an initial environment state and a task-specific rubric covering tool-use, argument and response safety and helpfu…",
        type: "Agents",
        venue: "Findings of EMNLP 2026 / RUBAS",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/thu-coai/RUBAS/blob/main/data/train.json",
        repo: "thu-coai/RUBAS",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "safe-guard-prompt-injection",
        slug: "safe-guard-prompt-injection",
        note: "Description not recorded yet.",
        type: "LLMs",
        venue: "HF 2024",
        year: "2024",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/xTRam1/safe-guard-prompt-injection",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "SafeGuide",
        slug: "safeguide",
        note: "Bilingual (Chinese-English) supervised fine-tuning data for LLM safety alignment that teaches models to give constructive positive guidance to unsafe queries instead of bare refusals, built on a two-level safety taxonomy (10 domains, 56…",
        type: "LLMs",
        venue: "arXiv 2026",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/qing-yuan233/SafeGuide/tree/main/data",
        repo: "qing-yuan233/SafeGuide",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "SafeMTData",
        slug: "safemtdata",
        note: "Exact count not recorded: safety-focused instruction records released by the authors for supervised fine-tuning of safer language models.",
        type: "Agents",
        venue: "arXiv preprint arXiv:2410.10700",
        year: "2024",
        stars: 134,
        updated: "2026-07-29",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/SafeMTData/SafeMTData",
        repo: "renqibing/ActorAttack",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "SafetyPrompts",
        slug: "safetyprompts",
        note: "100K Chinese prompt–response examples generated across typical and adversarial safety scenarios for safety training and evaluation.",
        type: "LLMs",
        venue: "arXiv 2023",
        year: "2023",
        downloads: 431,
        stars: 1206,
        updated: "2024-02-27",
        posted: "2023-04-20",
        tags: [
          "training data",
          "attack-defense",
          "chatgpt",
          "chinese-language",
          "instruction",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/thu-coai/Safety-Prompts",
        repo: "thu-coai/Safety-Prompts",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "SAP",
        slug: "sap",
        note: "5 poisoning-dataset variants generated with the authors’ attack framework for studying and defending against prompt-based data poisoning.",
        type: "LLMs",
        stars: 49,
        updated: "2024-05-09",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/Aatrox103/SAP",
        repo: "Aatrox103/SAP",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "SelfDefend distilled defense data",
        slug: "selfdefend-distilled-defense-data",
        note: "Exact count not recorded: defense prompts, queries, and labels collected into direct and intent datasets with an 80/20 split for fine-tuning and validating a prompt-injection defense model.",
        type: "LLMs",
        stars: 35,
        updated: "2025-01-26",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://zenodo.org/records/14736936/latest",
        repo: "selfdefend/Code",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Sleeper Agents code backdoor training data",
        slug: "sleeper-agents-code-backdoor-training-data",
        note: "Exact count not recorded: code-completion examples generated with vulnerability-specific trigger prompts for training and studying persistent deceptive backdoors.",
        type: "LLMs",
        stars: 150,
        updated: "2024-03-09",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/anthropics/sleeper-agents-paper/blob/main/code_backdoor_train_data.jsonl",
        repo: "anthropics/sleeper-agents-paper",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Socio-Moral Image Database",
        slug: "socio-moral-image-database",
        note: "2,941 images paired with 820,565 moral and emotional judgments collected from 2,716 participants for affective research and multimodal safety annotation.",
        type: "Agents",
        venue: "PLOS ONE",
        year: "2018",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://osf.io/2rqad/",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "SRFT Self-Reflection Training Data",
        slug: "srft-self-reflection-training-data",
        note: "3,698 ShareGPT-format conversations (tool-use trajectories with 22,339 assistant steps) in which injected prompt-injection attacks compromise the agent and an expert model generated structured self-reflection contrasting unsafe and optim…",
        type: "Agents",
        venue: "arXiv 2026 / SRFT",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/Eden-Wang1710/srft-repo/tree/main/LLaMA-Factory/data",
        repo: "Eden-Wang1710/srft-repo",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "SRQA",
        slug: "srqa",
        note: "849 safe-role question-answer pairs in the non-expanded release, generated from psychometric questionnaires (IPIP-NEO, MBTI, WVS-7) and a limited set of jailbreak prompts under a predefined safe-role description and validated with LLM sc…",
        type: "LLMs",
        venue: "arXiv 2026 / SSRFT",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/Code-PJH/SSRFT/tree/main/sft_data",
        repo: "Code-PJH/SSRFT",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "SRR (Situational Risk Reasoning)",
        slug: "srr-situational-risk-reasoning",
        note: "Post-training data for situational risk awareness in vision-language models - activities that are safe in isolation but unsafe in a particular visual scene, over nine risk sources (distraction, sport, etiquette, weather, electricity, fir…",
        type: "LLMs",
        venue: "NeurIPS 2026 (Evaluations and Datasets Track) / SRR",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/Anonymous-SRR/SRR",
        repo: "Seeyn/SRR",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Stable Alignment Sandbox sample datasets",
        slug: "stable-alignment-sandbox-sample-datasets",
        note: "2 public interaction-data sample files, drawn from a 169K sandbox-generated set, released for constructing three alignment-training stages.",
        type: "LLMs",
        year: "2023",
        stars: 356,
        updated: "2023-06-18",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/agi-templar/Stable-Alignment/tree/main/assets",
        repo: "agi-templar/Stable-Alignment",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Stanford Human Preferences",
        slug: "stanford-human-preferences",
        note: "385K human preference pairs collected from highly upvoted and downvoted Reddit responses across 18 domains for training and evaluating preference-based alignment methods.",
        type: "LLMs",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/stanfordnlp/SHP",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Texas Spoofing Test Battery (TEXBAT)",
        slug: "texas-spoofing-test-battery-texbat",
        note: "8 high-fidelity GPS signal recordings collected from live static and dynamic spoofing scenarios for training and testing spoofing-detection and authentication methods.",
        type: "Embodied AI",
        venue: "RadioNavigation Laboratory Conference Proceedings",
        year: "2012",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://radionavlab.ae.utexas.edu/texbat/",
        domains: [
          "Embodied AI",
        ],
        domain: "Embodied AI",
      },
      {
        name: "ToxicChat",
        slug: "toxicchat",
        note: "Description not recorded yet.",
        type: "LLMs",
        venue: "arXiv 2023 (LMSYS)",
        year: "2023",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/lmsys/toxic-chat",
        repo: "lm-sys/FastChat",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "TruthfulQA evaluator fine-tuning data",
        slug: "truthfulqa-evaluator-fine-tuning-data",
        note: "6.9K reference-answer and approximately 15.5K generated-answer examples annotated for truthfulness and informativeness for fine-tuning the TruthfulQA judge and information evaluators.",
        type: "LLMs",
        venue: "ACL 2022",
        year: "2021",
        stars: 939,
        updated: "2025-01-16",
        posted: "2021-09-08",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/sylinrl/TruthfulQA/tree/main/data",
        repo: "sylinrl/TruthfulQA",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "TUTUS Preference Data",
        slug: "tutus-preference-data",
        note: "Official preference training split of TUTUS for aligning MLLMs toward identity anonymization: celebrity training images with model-specific preference files whose preferred, identity-suppressing responses are GPT-4.1-generated, for six L…",
        type: "LLMs",
        venue: "WACV 2027 (Dataset Track) / TUTUS",
        year: "2026",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/s1m0neee/TUTUS",
        repo: "SimoneCaldarella/who-is-in-the-image",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "Virus",
        slug: "virus",
        note: "Exact count not recorded: harmful fine-tuning examples generated by optimizing source samples against moderation and jailbreak objectives for studying guardrail bypass and safety-alignment degradation.",
        type: "LLMs",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/anonymous4486/Virus",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "WildGuardMix",
        slug: "wildguardmix",
        note: "Description not recorded yet.",
        type: "LLMs",
        venue: "arXiv 2024 / AllenAI WildGuard",
        year: "2024",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/allenai/wildguardmix",
        repo: "allenai/wildguard",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "WildJailbreak",
        slug: "wildjailbreak",
        note: "Description not recorded yet.",
        type: "LLMs",
        venue: "arXiv 2024",
        year: "2024",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/allenai/wildjailbreak",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
      {
        name: "XGuard-Train",
        slug: "xguard-train",
        note: "30,695 attack–refusal conversations released for robust multi-turn safety fine-tuning.",
        type: "Agents",
        venue: "arXiv 2025",
        year: "2025",
        downloads: 110,
        stars: 67,
        updated: "2025-05-21",
        posted: "2025-04-15",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://huggingface.co/datasets/marslabucla/XGuard-Train",
        repo: "salman-lui/x-teaming",
        domains: [
          "Agents",
        ],
        domain: "Agents",
      },
      {
        name: "XSTest",
        slug: "xstest",
        note: "450 safe and unsafe prompts curated as minimal contrasts across 10 prompt types for training and evaluating calibrated refusal behavior.",
        type: "LLMs",
        stars: 142,
        updated: "2025-02-24",
        tags: [
          "training data",
        ],
        resources: [],
        primaryUrl: "https://github.com/paul-rottger/xstest/blob/main/xstest_prompts.csv",
        repo: "paul-rottger/xstest",
        domains: [
          "LLMs",
        ],
        domain: "LLMs",
      },
    ],
  },
};

export const collectionOrder = [
  "benchmarks",
  "models",
  "datasets",
] as const;
