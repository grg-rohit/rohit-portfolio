import { SectionLabel } from "@/components/SectionLabel";
import { ProjectRow } from "@/components/ProjectRow";
import { ProjectCard } from "@/components/ProjectCard";

const workProjects = [
    {
        index: "01",
        name: "PicknCare",
        role: "Healthcare Booking",
        badge: "Production Project",
        period: "May 2025 — Present",
        link: "https://pickncare.com",
        image: `${import.meta.env.BASE_URL}pickncare.png`,
        highlights: [
            "Owned core backend architecture and delivered 25+ REST APIs, PostgreSQL schemas, ORM models and migrations; secured access with JWT/OAuth2, RBAC and Google/Apple Sign-In.",
            "Engineered caregiver matching with bounding-box prefiltering, radius checks and Google Maps route-distance validation.",
            "Integrated Stripe subscriptions and booking payments with webhook verification, Apple subscription verification and App Store Server Notifications.",
            "Integrated Turn.ai background verification and restricted document access; implemented Celery/Redis jobs and SSE booking and notification updates.",
        ],
        stack: ["FastAPI", "PostgreSQL", "Stripe", "Turn.ai"],
    },
    {
        index: "02",
        name: "REOS",
        link: "https://reosone.com",
        role: "Real Estate CRM",
        badge: "Client Project",
        period: "April 2026 — Present",
        image: `${import.meta.env.BASE_URL}reosone.png`,
        highlights: [
            "Built REST/GraphQL APIs and database migrations for agency-isolated multi-tenant CRM workflows.",
            "Fixed listing/deal lifecycle and agent assignment defects and built a reusable SSE notification layer.",
            "Integrated Resend using agency-provided API keys for per-agency transactional email.",
        ],
        stack: ["FastAPI", "PostgreSQL", "GraphQL", "Resend"],
    },
    {
        index: "03",
        name: "Rovers Nepal",
        role: "Travel Booking",
        badge: "Client Project",
        period: "Oct 2025 — Jan 2026",
        highlights: [
            "Developed backend modules for trek/hotel entries, booking management and inquiries.",
            "Secured admin and booking endpoints with JWT/OAuth2, RBAC and rate limiting.",
            "Built 25+ REST APIs with Celery and SSE asynchronous booking and notification updates.",
        ],
        stack: ["FastAPI", "PostgreSQL", "JWT", "Celery"],
    },
];

const personalProjects = [
    {
        index: "01",
        name: "CodeAnalyzer",
        role: "Repository Analysis & Retrieval Evaluation",
        badge: "Research Project",
        period: "June 2026 — Present",
        link: "https://github.com/grg-rohit/codeanalyzer-retrieval-lab",
        githubLink: "https://github.com/grg-rohit/codeanalyzer-retrieval-lab",
        highlights: [
            "Built a C#/.NET Avalonia desktop research tool comparing five repository QA configurations: Graphify graph retrieval, fixed-width and symbol-anchored vector retrieval, no-index agentic exploration and graph-seeded hybrid retrieval.",
            "Designed a shared retrieval interface and experiment runner with a common final-answer model and prompt per run, interchangeable FAISS/sqlite-vec backends and SQLite persistence for results and human scores.",
            "Implemented index caching, resumable partial indexing, model lifecycle management and bounded agent exploration with repository-wide escalation for hybrid retrieval.",
            "Built JSON benchmarks, Markdown exports, graph visualization and source/tool logs to evaluate source coverage, context volume and retrieval-stage latency.",
        ],
        stack: ["C#", ".NET", "Avalonia", "SQLite", "Ollama", "FAISS", "sqlite-vec", "RAG"],
    },
    {
        index: "02",
        name: "HLS Streaming & AI Video Enhancement Platform",
        role: "Distributed Video Processing",
        badge: "Deployed Project",
        period: "July 2026 — Present",
        link: "https://rohitgrg.com.np",
        githubLink: "https://github.com/grg-rohit/nginx-hls-streaming-server",
        highlights: [
            "Built and deployed adaptive 240p-4K HLS video-on-demand with browser uploads, private Amazon S3 storage, FFmpeg transcoding and hls.js playback.",
            "Combined AWS EC2 CPU transcoding with a remote local NVIDIA GPU for FrameLift/PyTorch upscaling, avoiding a dedicated cloud GPU instance.",
            "Implemented authenticated worker APIs, capability-based routing, job leases, heartbeats and stale-job recovery; published videos remain playable when the GPU worker is offline.",
            "Deployed Docker Compose services on AWS EC2 behind Nginx with Certbot HTTPS, access controls and upload limits.",
            "Built a Performance Lab with controlled A/B and ABBA benchmarks for encoding time, output size, SSIM, GPU/VRAM usage and synchronized quality previews.",
        ],
        stack: ["AWS EC2", "Amazon S3", "FFmpeg", "PyTorch", "Docker Compose", "Nginx", "HLS"],
    },
];

export const Projects = ()=>{
    return(
        <section id="projects" className="relative py-24 md:py-32 border-t border-border">
            <div className="container mx-auto px-6">
                <SectionLabel label="selected work" meta={`00${workProjects.length + personalProjects.length} entries`} />

                {/* Professional work: detailed table, then a visual gallery below */}
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-2 animate-fade-in">
                    Professional Work — Binaryburst Solution
                </h3>
                <div className="border-t border-border">
                    {workProjects.map((p) => (
                        <ProjectRow key={p.name} {...p} />
                    ))}
                </div>

                <div className="mt-10">
                    <ProjectCard {...workProjects[0]} category={workProjects[0].role} featured />
                </div>
                <div className="mt-6 grid sm:grid-cols-2 gap-6">
                    {workProjects.slice(1).map((p) => (
                        <ProjectCard key={p.name} {...p} category={p.role} />
                    ))}
                </div>

                {/* Personal projects: detailed table, then gallery below */}
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-2 mt-20 animate-fade-in">
                    Engineering &amp; Research Projects
                </h3>
                <div className="border-t border-border">
                    {personalProjects.map((p) => (
                        <ProjectRow key={p.name} {...p} />
                    ))}
                </div>

                <div className="mt-10 grid sm:grid-cols-2 gap-6">
                    {personalProjects.map((p) => (
                        <ProjectCard key={p.name} {...p} category={p.role} />
                    ))}
                </div>
            </div>
        </section>
    );
}
