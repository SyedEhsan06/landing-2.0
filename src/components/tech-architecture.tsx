"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  Cpu,
  Layout,
  Rocket,
  Server,
  Shield,
} from "lucide-react";
import { useState } from "react";

interface LayerNode {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  accent: string;
  technologies: { name: string; role: string; highlight: string }[];
  architectureDetails: {
    throughput: string;
    latency: string;
    security: string;
    description: string;
  };
}

const ARCHITECTURE_LAYERS: LayerNode[] = [
  {
    id: "frontend",
    title: "01. Modern Client Layer",
    subtitle: "High-Performance Edge Interfaces",
    icon: Layout,
    accent: "#3467C6",
    technologies: [
      {
        name: "Next.js 15+",
        role: "App Router & Server Components",
        highlight: "Sub-100ms LCP",
      },
      {
        name: "React 19",
        role: "Concurrent & Server Actions",
        highlight: "Zero Layout Shift",
      },
      {
        name: "Tailwind CSS v4",
        role: "Engineered Design System",
        highlight: "Zero Runtime Overhead",
      },
      {
        name: "Three.js & Canvas",
        role: "Hardware Accelerated 3D",
        highlight: "60 FPS Motion",
      },
    ],
    architectureDetails: {
      throughput: "10,000 req/sec",
      latency: "< 45ms Edge TTL",
      security: "Strict Content-Security-Policy & CSRF Protection",
      description:
        "Client architecture engineered for instant paint, fluid animations, and server-side edge rendering optimized for Lighthouse 95+ performance score.",
    },
  },
  {
    id: "backend",
    title: "02. Core Service Engine",
    subtitle: "Resilient Distributed Microservices",
    icon: Server,
    accent: "#F06565",
    technologies: [
      {
        name: "Node.js & Go",
        role: "High-Concurrency API Gateway",
        highlight: "Parallel Event Loops",
      },
      {
        name: "PostgreSQL",
        role: "ACID Relational Storage",
        highlight: "Multi-Region Replicas",
      },
      {
        name: "Redis Enterprise",
        role: "In-Memory Caching & Queues",
        highlight: "< 1ms Read Operations",
      },
      {
        name: "GraphQL & REST",
        role: "Type-Safe Client Contracts",
        highlight: "Generated SDKs",
      },
    ],
    architectureDetails: {
      throughput: "50,000 ops/sec",
      latency: "1.2ms Cache Hit",
      security: "OAuth2, JWT Key Rotation & TLS 1.3 Encryption",
      description:
        "Robust backend infrastructure built to withstand massive traffic spikes, transactional integrity, and automated failovers across multi-cloud regions.",
    },
  },
  {
    id: "cloud",
    title: "03. Cloud & Edge Infrastructure",
    subtitle: "Global CDN & Zero-Downtime Orchestration",
    icon: Cloud,
    accent: "#3467C6",
    technologies: [
      {
        name: "AWS & Vercel Edge",
        role: "Global Edge Network",
        highlight: "300+ Edge Locations",
      },
      {
        name: "Docker & Kubernetes",
        role: "Containerized Microservices",
        highlight: "Auto-Scaling Pods",
      },
      {
        name: "Terraform",
        role: "Infrastructure as Code (IaC)",
        highlight: "Reproducible Stacks",
      },
    ],
    architectureDetails: {
      throughput: "99.99% Uptime",
      latency: "Global Routing",
      security: "DDoS Mitigation, WAF Protection & VPC Peering",
      description:
        "Cloud architecture configured with automated blue-green deployments, container auto-scaling, and active multi-zone database replication.",
    },
  },
  {
    id: "ai",
    title: "04. AI & Intelligence Layer",
    subtitle: "Vector Search & Custom LLM Orchestration",
    icon: BrainCircuit,
    accent: "#F06565",
    technologies: [
      {
        name: "OpenAI & Gemini API",
        role: "Multimodal LLM Reasoning",
        highlight: "Structured JSON Output",
      },
      {
        name: "Qdrant / Pinecone",
        role: "High-Speed Vector Embeddings",
        highlight: "Semantic Search",
      },
      {
        name: "LangChain / LlamaIndex",
        role: "Contextual RAG Pipelines",
        highlight: "Custom Memory",
      },
    ],
    architectureDetails: {
      throughput: "Automated Workflows",
      latency: "Streamed Tokens",
      security: "Private Vector Isolation & Zero Data Retention",
      description:
        "AI applications that go beyond simple chat interfaces to integrate semantic intelligence, automated document parsing, and real-time decision engines.",
    },
  },
  {
    id: "deployment",
    title: "05. Deployment & Observability",
    subtitle: "CI/CD & Realtime Telemetry",
    icon: Rocket,
    accent: "#3467C6",
    technologies: [
      {
        name: "GitHub Actions",
        role: "Automated Testing & Build Pipelines",
        highlight: "Instant Deployment",
      },
      {
        name: "OpenTelemetry & Sentry",
        role: "Distributed Tracing & Error Logs",
        highlight: "Zero Silent Crashes",
      },
      {
        name: "Datadog / Grafana",
        role: "Live Metrics & Performance Alerting",
        highlight: "24/7 Monitoring",
      },
    ],
    architectureDetails: {
      throughput: "Continuous Delivery",
      latency: "Realtime Tracing",
      security: "Automated Dependency Vulnerability Scans",
      description:
        "Complete devops observability stack guaranteeing every code change is battle-tested, benchmarked, and monitored in production.",
    },
  },
];

export function TechArchitecture() {
  const [selectedLayer, setSelectedLayer] = useState<LayerNode>(
    ARCHITECTURE_LAYERS[0],
  );

  return (
    <section
      id="architecture"
      className="py-24 sm:py-32 px-4 sm:px-6 relative z-10 bg-[#09090B]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#3467C6]">
            <Cpu className="w-3.5 h-3.5 text-[#F06565]" />
            <span>ENGINEERING ARCHITECTURE</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-white">
            Not Logo Clouds. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#3467C6] to-[#F06565]">
              Real Production Architecture.
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            We build modular, scalable systems designed to handle million-user
            scale, low latency, and mission-critical business reliability.
          </p>
        </div>

        {/* Architecture Node Flow Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Stack Pipeline Stage Selectors */}
          <div className="lg:col-span-6 space-y-3">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const Icon = layer.icon;
              const isSelected = selectedLayer.id === layer.id;
              return (
                <div key={layer.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setSelectedLayer(layer)}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border flex items-center justify-between group ${
                      isSelected
                        ? "bg-white/[0.06] border-[#3467C6] shadow-xl shadow-[#3467C6]/10 scale-[1.01]"
                        : "bg-white/[0.02] border-white/10 hover:bg-white/[0.04] text-zinc-400 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-xl border ${
                          isSelected
                            ? "bg-[#3467C6]/20 border-[#3467C6] text-white"
                            : "bg-white/[0.04] border-white/10 text-zinc-400"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono text-[#3467C6] mb-0.5">
                          {layer.title}
                        </div>
                        <div className="text-base font-bold text-white tracking-tight">
                          {layer.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
                        {layer.technologies.length} TECH MODULES
                      </span>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          isSelected
                            ? "bg-[#F06565] animate-ping"
                            : "bg-zinc-700"
                        }`}
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column: Interactive Layer Detail Inspector */}
          <div className="lg:col-span-6 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLayer.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6"
              >
                {/* Layer Header */}
                <div className="flex justify-between items-start pb-4 border-b border-white/10">
                  <div>
                    <div className="text-xs font-mono text-[#F06565]">
                      LAYER INSPECTOR
                    </div>
                    <h3 className="text-2xl font-bold text-white mt-1">
                      {selectedLayer.subtitle}
                    </h3>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#3467C6]/10 border border-[#3467C6]/30 text-xs font-mono text-[#3467C6]">
                    PRODUCTION READY
                  </div>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  {selectedLayer.architectureDetails.description}
                </p>

                {/* Performance Metrics Cards */}
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-[10px] text-zinc-500">
                      THROUGHPUT RATE
                    </div>
                    <div className="text-base font-bold text-white mt-1">
                      {selectedLayer.architectureDetails.throughput}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-[10px] text-zinc-500">
                      LATENCY BENCHMARK
                    </div>
                    <div className="text-base font-bold text-emerald-400 mt-1">
                      {selectedLayer.architectureDetails.latency}
                    </div>
                  </div>
                </div>

                {/* Component Technologies List */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono text-zinc-400">
                    STACK COMPONENTS
                  </div>
                  <div className="space-y-2">
                    {selectedLayer.technologies.map((tech) => (
                      <div
                        key={tech.name}
                        className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex justify-between items-center text-xs"
                      >
                        <div>
                          <div className="font-bold text-white">
                            {tech.name}
                          </div>
                          <div className="text-[11px] text-zinc-400 font-light">
                            {tech.role}
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md bg-[#3467C6]/10 border border-[#3467C6]/20 text-[#3467C6] font-mono text-[10px]">
                          {tech.highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security Guarantee Pill */}
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-zinc-400 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{selectedLayer.architectureDetails.security}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
