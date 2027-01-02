// Unit-testable core logic for the live 2026 Edge-AI & Google Gemma-4 Archive (https://renatasvc.com/2026-archive/)
// and live B2B Security, JSON-LD SEO & llms.txt Compliance Fix Generator (https://renatasvc.com/).

export const GEMMA4_BENCHMARKS = [
  {
    id: "gemma-4-26b-a4b-it-4bit",
    vendor: "Google AI (Open Weights)",
    params: "26B MoE (4B Active)",
    loadSec: 5.69,
    avgTokPerSec: 37.3,
    codingTokPerSec: 51.3,
    testsPassed: "4/4 (100%)",
    kvCache: "32K TurboQuant 4-bit",
    winner: true,
  },
  {
    id: "Qwen3.5-35B-A3B-4bit",
    vendor: "Alibaba Qwen",
    params: "35B MoE (3B Active)",
    loadSec: 6.42,
    avgTokPerSec: 41.4,
    codingTokPerSec: 46.8,
    testsPassed: "3/4 (75%)",
    kvCache: "32K TurboQuant 4-bit",
    winner: false,
  },
  {
    id: "Qwen3.5-27B-4bit",
    vendor: "Alibaba Qwen",
    params: "27B Dense",
    loadSec: 11.2,
    avgTokPerSec: 8.2,
    codingTokPerSec: 9.0,
    testsPassed: "4/4 (100%)",
    kvCache: "32K TurboQuant 4-bit",
    winner: false,
  },
];

export const ARCHIVE_2026_MILESTONES = [
  {
    month: "2026-Q1",
    category: "hardware",
    title: "3-Node Heterogeneous ARM64 Edge Cluster Assembly",
    summary: "Unified Raspberry Pi 5 (8GB), Raspberry Pi 4 (4GB), and NVIDIA Jetson Orin Nano (8GB GPU) into a single high-availability embedded-etcd K3s pool with kube-vip TLS failover.",
    metric: "3/3 ARM64 Nodes · <50W Total Power",
  },
  {
    month: "2026-Q2",
    category: "resilience",
    title: "Redis Vector Sentinel HA & AES-256 Router USB Vault",
    summary: "Eliminated single-node memory loss with 3-Sentinel quorum replication and automated nightly AES-256 encrypted backups onto a 2TB router-attached USB vault.",
    metric: "RPO < 24h · 0 Cloud Storage Fees",
  },
  {
    month: "2026-Q3",
    category: "gitops",
    title: "4-Layer EdgeX ArgoCD Declarative GitOps & Unified Cookie SSO",
    summary: "Structured 10 microservices into Core, Support, Device, and App GitOps layers behind a stateless 7-day HMAC-SHA256 unified reverse-proxy gateway.",
    metric: "10/10 ArgoCD Apps Synced & Healthy",
  },
  {
    month: "2026-Q4",
    category: "google-ai",
    title: "Google Gemma 4 26B-A4B Local Apple Silicon MLX Brain",
    summary: "Benchmarked and pinned Google's Gemma 4 26B-A4B (4-bit MLX, 32K TurboQuant KV cache) on a 24GB Mac Mini, achieving 51.3 tok/s coding speed and 4/4 tool-use accuracy with zero cloud API cost.",
    metric: "51.3 tok/s Coding · 100% Local Privacy",
  },
];

export function filterMilestones(list, category = "all", query = "") {
  const q = String(query || "").trim().toLowerCase();
  return list.filter((item) => {
    if (category && category !== "all" && item.category !== category) return false;
    if (!q) return true;
    return `${item.title} ${item.summary} ${item.metric}`.toLowerCase().includes(q);
  });
}

export function generateSecurityPack(domain, stack = "nginx") {
  const cleanDomain = String(domain || "example.com").replace(/^https?:\/\//i, "").replace(/\/.*$/, "").trim() || "example.com";
  const url = `https://${cleanDomain}/`;
  const configs = {
    nginx: [
      `# Nginx Hardened Security Headers for ${cleanDomain}`,
      `add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;`,
      `add_header Content-Security-Policy "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-ancestors 'self';" always;`,
      `add_header X-Content-Type-Options "nosniff" always;`,
      `add_header X-Frame-Options "SAMEORIGIN" always;`,
      `add_header Referrer-Policy "strict-origin-when-cross-origin" always;`,
      `add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;`,
    ].join("\n"),
    caddy: [
      `${cleanDomain} {`,
      `  header {`,
      `    Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"`,
      `    Content-Security-Policy "default-src 'self'; frame-ancestors 'self'"`,
      `    X-Content-Type-Options "nosniff"`,
      `    X-Frame-Options "SAMEORIGIN"`,
      `    Referrer-Policy "strict-origin-when-cross-origin"`,
      `    Permissions-Policy "camera=(), microphone=(), geolocation=()"`,
      `    -Server`,
      `  }`,
      `}`,
    ].join("\n"),
    nextjs: JSON.stringify(
      [
        {
          source: "/(.*)",
          headers: [
            { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "X-Frame-Options", value: "SAMEORIGIN" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ],
        },
      ],
      null,
      2
    ),
  };

  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: cleanDomain,
      url,
    },
    null,
    2
  );

  const llmsTxt = `# ${cleanDomain}\n\n> Official machine-readable index for AI search & developer agents.\n\n- Canonical URL: ${url}\n- Sitemap: ${url}sitemap.xml\n`;
  return {
    domain: cleanDomain,
    headerConfig: configs[stack] || configs.nginx,
    jsonLdTag: `<link rel="canonical" href="${url}" />\n<script type="application/ld+json">\n${jsonLd}\n</script>`,
    llmsTxt,
  };
}
