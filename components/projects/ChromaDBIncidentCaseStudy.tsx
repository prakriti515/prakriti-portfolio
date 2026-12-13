import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { CaseStudyBlock } from "@/components/projects/CaseStudyBlock";
import { TechnologyStackSection } from "@/components/projects/TechnologyStackSection";
import { ContentSection } from "@/components/ui/ContentSection";
import { Badge } from "@/components/ui/Badge";

type Props = { project: Project };

const sections = [
  ["overview", "Incident overview"],
  ["problem", "Symptoms and impact"],
  ["architecture", "Production architecture"],
  ["technology-stack", "Technology stack"],
  ["investigation", "Technical investigation"],
  ["timeline", "Troubleshooting timeline"],
  ["findings", "Findings and contributing risks"],
  ["remediation", "Remediation and recovery"],
  ["validation", "Validation and outcome"],
  ["lessons-learned", "Engineering lessons"],
  ["limitations", "Limitations and next steps"],
] as const;

export function ChromaDBIncidentCaseStudy({ project }: Props) {
  return (
    <>
      <header className="border-b border-border bg-card pt-24 pb-12 lg:pt-28 lg:pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/projects"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
          >
            &larr; All projects
          </Link>

          <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-primary">
            Production engineering · Case study 02
          </p>

          <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-secondary">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="primary">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-7">
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
            >
              View incident documentation on GitHub
              <span aria-hidden="true">&nearr;</span>
            </Link>
          </div>
        </div>
      </header>

      <ContentSection containerClassName="max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav
              className="sticky top-24 rounded-xl border border-border bg-card p-4"
              aria-label="Case study sections"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                On this page
              </p>
              <ul className="space-y-1">
                {sections.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="block rounded-md px-2 py-1.5 text-sm text-text-secondary transition-colors hover:bg-white/5 hover:text-primary"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="min-w-0 space-y-12">
            <CaseStudyBlock
              id="overview"
              title="Incident overview"
              items={[
                "This case study documents the investigation and recovery of a production incident affecting calculation-related queries in the SmartHydro ChatNHS application.",
                "Ordinary chatbot questions continued working, while calculation-related requests repeatedly failed during document retrieval.",
                "The primary backend exception was a ChromaDB InternalError: Error executing plan: Internal error: Error finding id.",
                "The investigation covered the application retrieval pipeline, ChromaDB storage, embedding configuration and background processing architecture.",
              ]}
            />

            <CaseStudyBlock
              id="problem"
              title="Symptoms and impact"
              items={[
                "Calculation-related requests repeatedly failed, while ordinary non-calculation questions continued working.",
                "Some calculation responses displayed incorrect or incomplete mathematical rendering.",
                "A calculation response displayed annual gross energy generation of 419.2 GWh instead of the expected 420.48 GWh. The investigation did not establish that this numerical discrepancy and the retrieval failure had the same underlying cause.",
                "Follow-up calculation requests returned a generic application error.",
                "The incident affected calculation-related chatbot functionality rather than the entire chatbot service.",
              ]}
            />

            <CaseStudyBlock
              id="architecture"
              title="Production architecture"
              items={[
                "Django / Daphne handled incoming chatbot requests and passed them through the query-routing and retrieval pipeline.",
                "The Query Router and Query Rewriter prepared the retrieval strategy and metadata filters.",
                "Hybrid Search coordinated retrieval operations, while Dense Search performed vector similarity retrieval through ChromaDB.",
                "Celery processed documents asynchronously through document_processor.py and inserted chunks into the chatnhs_documents collection.",
                "The backend and Celery containers shared the same persistent Docker volume containing ChromaDB data.",
              ]}
            />

            <TechnologyStackSection
              groups={[
                {
                  category: "Application and processing",
                  items: ["Python", "Django", "Daphne", "Celery"],
                },
                {
                  category: "Vector retrieval and storage",
                  items: ["ChromaDB", "Vector Search", "Embeddings", "HNSW"],
                },
                {
                  category: "Infrastructure",
                  items: ["Linux", "Docker", "Docker Compose", "Persistent Volumes"],
                },
                {
                  category: "Incident investigation",
                  items: [
                    "Backend Log Analysis",
                    "Query Tracing",
                    "Backup Investigation",
                    "Production Troubleshooting",
                  ],
                },
              ]}
            />

            <CaseStudyBlock
              id="investigation"
              title="Technical investigation"
              items={[
                "Traced the failing request through retrieve_documents(), adaptive_search(), hybrid_search(), dense_search(), similarity_search_with_score() and Chroma Collection.query().",
                "Identified the calculation-related metadata filter contains_equation = True as part of the failing retrieval path.",
                "Identified 32 corrupted ChromaDB index entries. The precise mechanism that originally caused the corruption was not conclusively established.",
                "Investigated an August 31, 2026 backup containing 1,661 records. An unfiltered similarity search on the isolated restored collection returned three results.",
                "The exact filtered-query validation on the isolated backup was not successfully completed. Restoring the backup in production alone did not resolve the filtered retrieval failure.",
                "Examined shared ChromaDB storage access by Django/Daphne and Celery. Historical Celery worker concurrency was configured to two, but concurrent writes were not proven to be the original cause of index corruption.",
                "Identified a separate embedding initialization mismatch: the collection used 768-dimensional embeddings, while the default embedding configuration produced 384-dimensional vectors.",
              ]}
            />

            <CaseStudyBlock
              id="timeline"
              title="Troubleshooting timeline"
              items={[
                "Deployment regression: a recent code change was suspected, but reverting it did not resolve the ChromaDB exception.",
                "HNSW index quarantine: the retrieval error persisted.",
                "Backup restoration: restoring the August 31 backup alone did not resolve the filtered-query failure.",
                "Collection comparison: the isolated and production copies differed in their contains_equation = True records.",
                "Cache investigation: cache_semantic.py used Django/Redis caching rather than writing to the chatnhs_documents collection.",
                "Celery investigation: stopping Celery did not independently resolve the issue.",
                "Query locking: adding a process-local lock alone did not resolve the issue.",
                "Embedding inspection: a separate 384-versus-768 dimension configuration mismatch was identified.",
              ]}
            />

            <CaseStudyBlock
              id="findings"
              title="Findings and contributing risks"
              items={[
                "Confirmed finding: 32 corrupted ChromaDB index entries were identified during the investigation.",
                "The problematic calculation retrieval path used the contains_equation = True metadata filter.",
                "The exact mechanism responsible for the original index corruption remained undetermined.",
                "Backend and Celery shared a persistent ChromaDB volume, creating a shared-storage concurrency risk that warranted additional safeguards.",
                "The 384-versus-768 embedding mismatch was a separate configuration issue, not a proven cause of the original index corruption.",
                "The investigation distinguished observed failures, confirmed findings, possible contributing risks and remediation actions instead of treating every failed recovery attempt as proof of root cause.",
              ]}
            />

            <CaseStudyBlock
              id="remediation"
              title="Remediation and recovery"
              items={[
                "Disabled the equation metadata filter in query_router.py and query_rewriter.py for the affected calculation retrieval path. The revised path used an empty metadata filter: {}.",
                "Restored the ChromaDB collection from the August 31 backup. The restored collection contained 1,661 records.",
                "Reduced Celery worker concurrency from two to one to reduce concurrent background processing activity.",
                "Introduced a threading lock around vector similarity search operations in hybrid_search.py. This provides process-local synchronization only, not distributed locking across processes or containers.",
                "Corrected read-only vector store initialization in embeddings.py to use get_embeddings() instead of _build_vector_store(None), aligning initialization with the application's configured 768-dimensional embedding implementation.",
                "The metadata-filter workaround, backup restoration and additional safeguards formed part of the final recovery. The process-local lock and Celery concurrency reduction did not independently resolve the incident.",
              ]}
            />

            <CaseStudyBlock
              id="validation"
              title="Validation and outcome"
              items={[
                "Following remediation, calculation-related chatbot requests resumed working.",
                "Ordinary non-calculation functionality continued working.",
                "The application was reported to be operating properly after the remediation.",
                "The problematic equation metadata filter was no longer used in the affected retrieval path.",
                "The configured embedding implementation was used for read-only vector store initialization.",
                "The incident documentation does not claim a quantified uptime improvement, performance benchmark or measured long-term stability.",
              ]}
            />

            <CaseStudyBlock
              id="lessons-learned"
              title="Engineering lessons"
              items={[
                "Trace production failures across the complete request path, from application routing through retrieval and database operations.",
                "Separate confirmed findings from suspected causes. Identifying corrupted index entries does not establish how they became corrupted.",
                "A process-local lock is not distributed synchronization. Shared persistent storage requires careful consideration of access patterns across processes and containers.",
                "Backup restoration must be validated against the actual failing operation, not only by confirming that the database starts or returns unfiltered results.",
                "Embedding dimensions and model configuration must remain consistent across ingestion and retrieval paths.",
                "Validate recovery using the original user-facing functionality rather than relying only on container health or database availability.",
              ]}
            />

            <CaseStudyBlock
              id="limitations"
              title="Limitations and next steps"
              items={[
                "The 32 identified corrupted index entries were not repaired. The workaround bypassed the problematic metadata-filtered retrieval path.",
                "The original mechanism responsible for index corruption was not conclusively established.",
                "The process-local query lock does not coordinate access across separate processes or containers.",
                "The isolated backup's exact filtered-query validation was not successfully completed.",
                "The incident documentation does not provide quantified long-term stability measurements or performance benchmarks.",
                "Further work should investigate the original index corruption mechanism, evaluate safe distributed storage-access coordination, and validate filtered retrieval and embedding compatibility in an isolated environment.",
              ]}
            />

            <section
              id="architecture-diagram"
              className="scroll-mt-28"
            >
              <h2 className="text-2xl font-bold tracking-tight text-text-primary">
                Incident and recovery architecture
              </h2>
              <figure className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/projects/chromadb-incident-investigation.svg"
                    alt="SmartHydro production retrieval architecture, ChromaDB failure path, and recovery safeguards."
                    fill
                    className="object-contain p-3"
                    sizes="(max-width: 1024px) 100vw, 896px"
                  />
                </div>
                <figcaption className="border-t border-border px-5 py-4 text-sm text-text-secondary">
                  Conceptual incident diagram based on the documented production architecture and recovery flow. The original corruption mechanism was not conclusively established.
                </figcaption>
              </figure>
            </section>

            <aside className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-base font-semibold text-text-primary">
                Evidence and validation boundary
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                This case study is based on the SmartHydro production incident investigation documentation. It records the observed symptoms, investigation findings, recovery actions and reported outcome. It does not claim that the corrupted records were repaired or that concurrent writes were proven to be the original cause.
              </p>
              <Link
                href="https://github.com/prakriti515/smarthydro-production-incident"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-medium text-primary hover:underline"
              >
                Review original investigation and evidence &rarr;
              </Link>
            </aside>
          </article>
        </div>
      </ContentSection>
    </>
  );
}
