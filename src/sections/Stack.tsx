import { lazy, Suspense } from "react";

const BackendAtom = lazy(() => import("@/components/atom/BackendAtom").then((m) => ({ default: m.BackendAtom })));

const STACK = [
    { group: "core", glyph: "{ }", items: ["Python", "FastAPI", "REST APIs", "GraphQL", "System Design", "Distributed Systems", "Multi-Tenant Architecture"] },
    { group: "data", glyph: "▤", items: ["PostgreSQL", "SQLAlchemy", "Alembic", "Redis", "MongoDB"] },
    { group: "auth & payments", glyph: "◈", items: ["JWT", "OAuth2", "RBAC", "Google/Apple Sign-In", "Stripe", "Webhooks", "App Store Server Notifications", "Google Maps APIs"] },
    { group: "infra", glyph: "▣", items: ["AWS EC2", "Amazon S3", "Docker", "Docker Compose", "Celery", "SSE", "Nginx", "Git", "GitHub", "Bitbucket"] },
    { group: "applied AI & tooling", glyph: "AI", items: ["C#", ".NET", "Avalonia", "SQLite", "Ollama", "RAG", "Embeddings", "FAISS", "sqlite-vec"] },
];

export const Stack = ()=>{
    return(
        <section id="stack" className="relative py-24 md:py-32 border-t border-border bg-card/40">
            <div className="container mx-auto px-6">
                <div className="animate-fade-in max-w-xl">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                        Stack
                    </h2>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                        Tools from my production work and research projects — picked for what they solve, not for how they
                        look on a CV. Applied AI and developer tooling reflect project experience.
                    </p>
                </div>

                <div className="mt-12 grid gap-16 lg:grid-cols-2 items-start">
                    <div className="grid grid-cols-2 gap-x-8 gap-y-10 animate-fade-in animation-delay-100">
                        {STACK.map((s) => (
                            <div key={s.group} className="group border-l border-border pl-4 transition-colors hover:border-white/20">
                                <div className="mb-3 flex items-center gap-2">
                                    <span className="flex size-6 items-center justify-center border border-border font-mono text-xs text-foreground transition-colors group-hover:border-white/20">
                                        {s.glyph}
                                    </span>
                                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                        {s.group}
                                    </span>
                                </div>
                                <ul className="space-y-1.5 text-sm sm:text-base">
                                    {s.items.map((i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <span className="text-muted-foreground">·</span>
                                            {i}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="animate-fade-in animation-delay-200">
                        <Suspense
                            fallback={
                                <div className="glass h-[360px] sm:h-[440px] lg:h-[560px] animate-pulse" />
                            }
                        >
                            <BackendAtom />
                        </Suspense>
                    </div>
                </div>
            </div>
        </section>
    );
}
