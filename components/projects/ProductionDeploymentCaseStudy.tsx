"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { CaseStudyBlock } from "@/components/projects/CaseStudyBlock";
import { TechnologyStackSection } from "@/components/projects/TechnologyStackSection";
import { ContentSection } from "@/components/ui/ContentSection";
import { Badge } from "@/components/ui/Badge";

type Props = { project: Project };

const sections = [
  ["overview", "Overview"],
  ["problem", "Operational challenges"],
  ["architecture", "Architecture and deployment flow"],
  ["technology-stack", "Technology stack"],
  ["implementation", "Engineering decisions and implementation"],
  ["infrastructure-diagram", "Architecture diagram"],
  ["security", "Security controls and boundaries"],
  ["monitoring", "Testing and operational evidence"],
  ["backup-disaster-recovery", "Failure handling and recovery"],
  ["challenges", "Engineering challenges"],
  ["lessons-learned", "Lessons learned"],
  ["future-improvements", "Limitations and next steps"],
] as const;

export function ProductionDeploymentCaseStudy({ project }: Props) {
  const { caseStudy } = project;
  return (
    <>
      <header className="border-b border-border bg-card pt-24 pb-12 lg:pt-28 lg:pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link href="/projects" className="text-sm font-medium text-text-secondary hover:text-primary">← All projects</Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-primary">Production engineering · Case study 01</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-secondary">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{project.technologies.map((tech) => <Badge key={tech} variant="primary">{tech}</Badge>)}</div>
          <p className="mt-6 text-sm text-text-secondary">Implementation described: v1.5.0 · Evidence cutoff: 11 December 2026</p>
        </div>
      </header>
      <ContentSection containerClassName="max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block"><nav className="sticky top-24 rounded-xl border border-border bg-card p-4" aria-label="Case study sections">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">On this page</p>
            <ul className="space-y-1">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="block rounded-md px-2 py-1.5 text-sm text-text-secondary hover:bg-white/5 hover:text-primary">{label}</a></li>)}</ul>
          </nav></aside>
          <article className="min-w-0 space-y-12">
            <CaseStudyBlock id="overview" title="Overview" items={caseStudy.overview} />
            <CaseStudyBlock id="problem" title="Operational challenges" items={caseStudy.problem} />
            <CaseStudyBlock id="architecture" title="Architecture and deployment flow" items={caseStudy.architecture} />
            <TechnologyStackSection groups={caseStudy.technologyStack} />
            <CaseStudyBlock id="implementation" title="Engineering decisions and implementation" items={caseStudy.implementation} />
            <section id="infrastructure-diagram" className="scroll-mt-28">
              <h2 className="text-2xl font-bold tracking-tight text-text-primary">Architecture diagram</h2>
              <figure className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-[16/9] w-full"><Image src={caseStudy.infrastructureDiagram.src} alt={caseStudy.infrastructureDiagram.alt} fill className="object-contain p-3" sizes="(max-width: 1024px) 100vw, 896px" /></div>
                {caseStudy.infrastructureDiagram.caption && <figcaption className="border-t border-border px-5 py-4 text-sm text-text-secondary">{caseStudy.infrastructureDiagram.caption}</figcaption>}
              </figure>
            </section>
            <CaseStudyBlock id="security" title="Security controls and boundaries" items={caseStudy.security} />
            <CaseStudyBlock id="monitoring" title="Testing and operational evidence" items={caseStudy.monitoring} />
            <CaseStudyBlock id="backup-disaster-recovery" title="Failure handling and recovery" items={caseStudy.backupAndDisasterRecovery} />
            <CaseStudyBlock id="challenges" title="Engineering challenges" items={caseStudy.challenges} />
            <CaseStudyBlock id="lessons-learned" title="Lessons learned" items={caseStudy.lessonsLearned} />
            <CaseStudyBlock id="future-improvements" title="Limitations and next steps" items={caseStudy.futureImprovements} />
            {caseStudy.validationNote && <aside className="rounded-xl border border-border bg-card p-5"><h2 className="text-base font-semibold text-text-primary">Validation boundary</h2><p className="mt-2 text-sm leading-relaxed text-text-secondary">{caseStudy.validationNote}</p></aside>}
          </article>
        </div>
      </ContentSection>
    </>
  );
}
