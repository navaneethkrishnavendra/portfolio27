import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, AlertCircle, Users, Building2, Award } from "lucide-react";
import {
  PROJECTS,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectGalleryClient } from "@/components/ProjectGalleryClient";
import { FacadeComparison } from "@/components/FacadeComparison";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.number} — ${project.title}`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} | VNK Architectural Portfolio`,
      description: project.subtitle,
      images: [{ url: project.heroImage }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const related = PROJECTS.filter(
    (p) => p.slug !== slug && (p.category === project.category || p.featured)
  ).slice(0, 3);

  const isPortraitCover =
    project.slug === "swasraya" ||
    project.slug === "students-activity-centre" ||
    project.slug === "aeronex-coworking";

  return (
    <div className="paper-grain min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-[72px]">
        {/* Breadcrumb / Back bar */}
        <div className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="arch-container py-3.5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[var(--fg-muted)] hover:text-[#FF5900] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Selected Work
            </Link>
            <span className="text-[#FF5900]">
              Project {project.number} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Cover Header */}
        <section className="arch-container pt-12 md:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="bg-[#FF5900] text-[#FAF8F4] px-2.5 py-1">{project.number}</span>
                <span className="border border-[var(--border-strong)] px-2.5 py-1">{project.category}</span>
                <span className="text-[var(--fg-muted)]">{project.attribution}</span>
              </div>
              <h1 className="font-condensed text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.92]">
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl text-[var(--fg-muted)] font-light max-w-2xl leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-[var(--border)] pt-5 lg:pt-0 lg:pl-6">
              {project.specs.map((s) => (
                <div key={s.label}>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                    {s.label}
                  </span>
                  <span className="block font-mono text-xs mt-1">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cinematic Hero Media */}
          <div className="mt-10 border border-[var(--border-strong)] bg-[#EFECE5] dark:bg-[#191919] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.heroImage}
              alt={project.heroAlt}
              className={`w-full block ${
                isPortraitCover || project.slug === "professional-drawings"
                  ? "max-h-[78vh] object-contain mx-auto p-4"
                  : "max-h-[72vh] object-cover"
              }`}
            />
          </div>
        </section>

        {/* Sticky Index + Narrative Body */}
        <section className="arch-container py-12 md:py-16 border-t border-[var(--border)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sticky Desktop Index */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 space-y-6 border-l border-[var(--border)] pl-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                  On This Sheet
                </p>
                <nav className="space-y-2.5 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <a href="#overview" className="block text-[var(--fg-muted)] hover:text-[#FF5900]">
                    01 — Overview
                  </a>
                  {project.comparison && (
                    <a href="#comparison" className="block text-[var(--fg-muted)] hover:text-[#FF5900]">
                      02 — Louver Study
                    </a>
                  )}
                  {project.materials && (
                    <a href="#materials" className="block text-[var(--fg-muted)] hover:text-[#FF5900]">
                      Materials
                    </a>
                  )}
                  <a href="#gallery" className="block text-[var(--fg-muted)] hover:text-[#FF5900]">
                    Plates ({project.images.length})
                  </a>
                  {project.slug === "professional-drawings" && (
                    <Link href="/drawings" className="block text-[#FF5900] hover:underline">
                      Open Drawing Lab →
                    </Link>
                  )}
                </nav>

                <div className="pt-5 border-t border-[var(--border)] space-y-1.5 font-mono text-[10px] text-[var(--fg-muted)]">
                  <span className="uppercase tracking-[0.16em] block">Source PDF Pages</span>
                  <span className="text-[var(--fg)]">
                    pp. {project.sourcePages.length > 4
                      ? `${project.sourcePages[0]}–${project.sourcePages[project.sourcePages.length - 1]}`
                      : project.sourcePages.join(", ")}
                  </span>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-9 space-y-16">
              {/* Overview */}
              <div id="overview" className="space-y-8 scroll-mt-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                      Design Intention
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--fg)]/90">
                      {project.intention}
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                      Documented Contribution
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--fg)]/90">
                      {project.contribution}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[var(--border)] pt-6">
                  <p className="text-base sm:text-lg leading-relaxed text-[var(--fg-muted)] max-w-3xl">
                    {project.description}
                  </p>
                </div>

                {/* Attribution Blocks */}
                {(project.team || project.faculty || project.precedentCredit || project.firmCredit) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {project.team && (
                      <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-2">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF5900]">
                          <Users className="w-3.5 h-3.5" />
                          Team Members
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                          {project.team.join(" · ")}
                        </p>
                      </div>
                    )}
                    {project.faculty && (
                      <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-2">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF5900]">
                          <Award className="w-3.5 h-3.5" />
                          Faculty / Mentor
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                          {project.faculty.join(" · ")}
                        </p>
                      </div>
                    )}
                    {project.precedentCredit && (
                      <div className="md:col-span-2 border border-[var(--border)] bg-[var(--bg-elevated)] p-5 flex items-start gap-3">
                        <AlertCircle className="w-4 h-4 text-[#FF5900] shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                          <strong className="text-[var(--fg)]">Precedent Credit:</strong> {project.precedentCredit}
                        </p>
                      </div>
                    )}
                    {project.firmCredit && (
                      <div className="md:col-span-2 border border-amber-500/40 bg-amber-500/10 p-5 flex items-start gap-3">
                        <Building2 className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed">
                          <strong>Office Attribution &amp; Release Review:</strong> {project.firmCredit}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {project.highlights.map((h, idx) => (
                    <div
                      key={h}
                      className="flex items-start gap-3 border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                    >
                      <span className="font-mono text-[10px] text-[#FF5900] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm leading-snug">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facade Comparison Slider */}
              {project.comparison && (
                <div id="comparison" className="space-y-4 scroll-mt-24 pt-6 border-t border-[var(--border)]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                    Interactive Design Comparison
                  </p>
                  <h2 className="font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-tight">
                    Angular vs. Slatted Louver Schemes
                  </h2>
                  <FacadeComparison {...project.comparison} />
                </div>
              )}

              {/* Material Palette */}
              {project.materials && (
                <div id="materials" className="space-y-5 scroll-mt-24 pt-6 border-t border-[var(--border)]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                    Material Palette
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {project.materials.map((m) => (
                      <div key={m.name} className="border border-[var(--border)] bg-[var(--bg-elevated)]">
                        <div className="h-16 w-full" style={{ backgroundColor: m.swatch }} />
                        <div className="p-3.5 space-y-1">
                          <p className="font-display text-xs font-semibold leading-tight">{m.name}</p>
                          <p className="font-mono text-[9px] text-[var(--fg-muted)]">{m.swatch}</p>
                          <p className="text-[11px] text-[var(--fg-muted)] leading-snug pt-0.5">{m.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Gallery Plates */}
              <div id="gallery" className="space-y-6 scroll-mt-24 pt-6 border-t border-[var(--border)]">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                      Original Renders &amp; Drawings
                    </p>
                    <h2 className="font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-tight mt-1">
                      Exhibition Plates
                    </h2>
                  </div>
                  <p className="font-mono text-[10px] text-[var(--fg-muted)] uppercase tracking-[0.14em]">
                    Click any plate for fullscreen zoom
                  </p>
                </div>

                <ProjectGalleryClient images={project.images} projectTitle={project.title} />
              </div>

              {/* Drawing Lab CTA for Professional Drawings */}
              {project.slug === "professional-drawings" && (
                <div className="blueprint-grid text-[#FAF8F4] p-8 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                      Full Vector CAD Inspection
                    </p>
                    <h3 className="font-condensed text-3xl font-bold uppercase mt-1">
                      Inspect All 25 Sheets in The Drawing Lab
                    </h3>
                  </div>
                  <Link
                    href="/drawings"
                    className="inline-flex items-center gap-2 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-xs uppercase tracking-[0.16em] px-5 py-3 shrink-0"
                  >
                    Launch Drawing Lab
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Projects */}
        <section className="py-16 border-t border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="arch-container">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5900] mb-6">
              Related Exhibition Works
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/projects/${r.slug}`}
                  className="group border border-[var(--border)] bg-[var(--bg)] hover:border-[#FF5900] transition-colors overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EFECE5] dark:bg-[#191919]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.heroImage}
                      alt={r.heroAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] text-[#FF5900]">
                      {r.number} · {r.category}
                    </p>
                    <h3 className="font-display text-lg font-medium mt-1 group-hover:text-[#FF5900] transition-colors">
                      {r.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Previous / Next Navigation */}
        {prev && next && (
          <nav
            aria-label="Adjacent projects"
            className="grid grid-cols-1 sm:grid-cols-2 border-t border-[var(--border-strong)]"
          >
            <Link
              href={`/projects/${prev.slug}`}
              className="group p-8 sm:p-12 border-b sm:border-b-0 sm:border-r border-[var(--border)] hover:bg-[#151515] hover:text-[#FAF8F4] transition-colors"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous Project
              </span>
              <p className="font-condensed text-2xl sm:text-4xl font-bold uppercase mt-2">
                {prev.number} — {prev.shortTitle}
              </p>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="group p-8 sm:p-12 sm:text-right hover:bg-[#151515] hover:text-[#FAF8F4] transition-colors"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900]">
                Next Project
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <p className="font-condensed text-2xl sm:text-4xl font-bold uppercase mt-2">
                {next.number} — {next.shortTitle}
              </p>
            </Link>
          </nav>
        )}
      </main>

      <Footer />
    </div>
  );
}
