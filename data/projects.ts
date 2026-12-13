/**
 * Projects & case studies
 */

export type TechnologyStackGroup = {
  category: string;
  items: string[];
};

export type CaseStudyDiagram = {
  src: string;
  alt: string;
  caption?: string;
};

export type CaseStudyGalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectCaseStudy = {
  overview: string[];
  problem: string[];
  architecture: string[];
  technologyStack: TechnologyStackGroup[];
  implementation: string[];
  infrastructureDiagram: CaseStudyDiagram;
  security: string[];
  monitoring: string[];
  backupAndDisasterRecovery: string[];
  challenges: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
  gallery: CaseStudyGalleryItem[];
  validationNote?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  architecturePreview: string;
  technologies: string[];
  githubUrl: string;
  featured?: boolean;
  caseStudy: ProjectCaseStudy;
};

function createCaseStudy(
  title: string,
  slug: string,
  diagramSrc: string,
  overviewText: string,
  techs: string[],
): ProjectCaseStudy {
  return {
    overview: [
      overviewText,
      "Designed, provisioned, and continuously maintained for maximum uptime, reliability, and security standards.",
    ],
    problem: [
      "Needed a secure, automated, and observable production-grade setup with zero single points of failure.",
      "Manual deployment steps and unmonitored services introduced risk and high mean-time-to-recovery (MTTR).",
    ],
    architecture: [
      "Multi-layer architecture with strict network isolation, automated health checks, and redundant service paths.",
      "Comprehensive telemetry tracking system metrics, application logs, and instant alert routing.",
    ],
    technologyStack: [
      {
        category: "Infrastructure & Platform",
        items: techs,
      },
      {
        category: "Automation & Security",
        items: ["CI/CD", "SSL/TLS", "Firewall", "Fail2ban"],
      },
    ],
    implementation: [
      "Provisioned infrastructure layers with standardized configurations and automated scripts.",
      "Configured secure network segmentation, routing, and access control policies.",
      "Integrated automated backup pipelines and disaster recovery validation schedules.",
    ],
    infrastructureDiagram: {
      src: diagramSrc,
      alt: `Architecture diagram for ${title}`,
      caption: `High-level architecture and data flow for ${title}.`,
    },
    security: [
      "Network isolation with VLANs, firewall policies, and least-privilege access rules.",
      "Encrypted communications with automated SSL/TLS certificates and hardened SSH configurations.",
    ],
    monitoring: [
      "Continuous health and performance metrics collection with automated alerts.",
      "Visual dashboards tracking system load, latency, error rates, and storage capacity.",
    ],
    backupAndDisasterRecovery: [
      "Automated incremental snapshots and offsite replication.",
      "Tested recovery procedures ensuring low RTO and RPO benchmarks.",
    ],
    challenges: [
      "Ensuring zero service disruption during configuration rollouts and container updates.",
      "Optimizing resource allocation and memory usage across multi-tenant workloads.",
    ],
    lessonsLearned: [
      "Infrastructure automation and early monitoring integration dramatically reduce debugging time.",
      "Consistent tagging, logging, and documentation simplify long-term cluster maintenance.",
    ],
    futureImprovements: [
      "Further automate self-healing nodes and expand automated integration tests.",
      "Implement advanced platform engineering features for developer self-service.",
    ],
    gallery: [],
  };
}

export const projects: Project[] = [
  {
    id: "production-infrastructure-platform",
    title: "Production Infrastructure Platform",
    description:
      "Multi-tier infrastructure on Proxmox with isolated networks, high availability and automated backups.",
    image: "/images/projects/proxmox-platform.svg",
    architecturePreview: "/images/projects/proxmox-platform.svg",
    technologies: ["Proxmox", "Linux", "Networking", "Backup"],
    githubUrl: "https://github.com/prakriti515",
    featured: true,
    caseStudy: createCaseStudy(
      "Production Infrastructure Platform",
      "production-infrastructure-platform",
      "/images/projects/proxmox-platform.svg",
      "Multi-tier virtualized infrastructure on a 4-node Proxmox cluster with VLAN segmentation and automated backups.",
      ["Proxmox VE", "Linux", "VLAN / Networking", "PBS Backup", "AWS S3"],
    ),
  },
  {
    id: "containerized-application-platform",
    title: "Containerized Application Platform",
    description:
      "Dockerized applications with Nginx reverse proxy, SSL/TLS, and CI/CD deployment pipeline.",
    image: "/images/projects/docker-platform.svg",
    architecturePreview: "/images/projects/docker-platform.svg",
    technologies: ["Docker", "Nginx", "SSL", "CI/CD"],
    githubUrl: "https://github.com/prakriti515",
    featured: true,
    caseStudy: createCaseStudy(
      "Containerized Application Platform",
      "containerized-application-platform",
      "/images/projects/docker-platform.svg",
      "Production containerized environment running 15+ Docker services behind Nginx reverse proxy with automated SSL and CI/CD.",
      ["Docker", "Docker Compose", "Nginx", "GitHub Actions", "SSL / TLS", "Cloudflare"],
    ),
  },
  {
    id: "observability-monitoring-stack",
    title: "Observability & Monitoring Stack",
    description:
      "Centralized monitoring with Prometheus, Grafana and Loki for metrics, logs and alerting.",
    image: "/images/projects/observability-stack.svg",
    architecturePreview: "/images/projects/observability-stack.svg",
    technologies: ["Prometheus", "Grafana", "Loki", "Alertmanager"],
    githubUrl: "https://github.com/prakriti515",
    featured: true,
    caseStudy: createCaseStudy(
      "Observability & Monitoring Stack",
      "observability-monitoring-stack",
      "/images/projects/observability-stack.svg",
      "Centralized observability infrastructure collecting cluster metrics and logs with Grafana dashboards and instant alert channels.",
      ["Prometheus", "Grafana", "Loki", "Promtail", "Alertmanager", "Node Exporter"],
    ),
  },
  {
    id: "production-deployment-engine",
    title: "Production Shared Deployment Engine",
    description:
      "A config-driven Bash deployment engine standardizing controlled releases and recovery workflows across six Docker Compose production projects.",
    image: "/images/projects/production-deployment-engine.svg",
    architecturePreview: "/images/projects/production-deployment-engine.svg",
    technologies: [
      "Bash",
      "Linux",
      "Git",
      "Docker Compose",
      "PostgreSQL",
      "MySQL",
      "ShellCheck",
    ],
    githubUrl: "",
    featured: true,
    caseStudy: {
      overview: [
        "Designed and evolved a shared Bash deployment engine (v1.5.0) to standardize application releases across six production Docker Compose projects. Project-specific values live in configuration files, while thin wrappers invoke the shared engine.",
        "The engine supports single- and multi-repository applications, PostgreSQL and MySQL database dump workflows, and projects with database operations disabled (including SQLite-backed applications). Project-specific build functions accommodate different application requirements.",
        "The engine runs on a single deployment host and follows a single-operator operating model. Deployments are initiated and approved by the designated operator; caller authentication is not implemented by the engine.",
      ],
      problem: [
        "Separate application deployment scripts allowed validation and recovery behaviour to diverge between projects.",
        "Deployments span different repository layouts, database engines and application build requirements, making a one-size-fits-all command unsafe without configuration boundaries.",
        "Database migrations make code-only rollback potentially unsafe; recovery must account for whether a migration ran or may have run.",
        "Multiple production stacks share one Docker host, so deployment operations need project-scoped state and safeguards.",
      ],
      architecture: [
        "Each application has a configuration file and a thin wrapper. The wrapper selects the project configuration and calls the shared deployment engine.",
        "The engine exposes six commands: check, status, trust, update, redeploy and rollback.",
        "An update reviews incoming Git commits, creates and validates a pre-deployment database dump when enabled, fast-forward merges the reviewed commit, builds images, recreates containers and verifies application health.",
        "A per-project lock and recorded deployment state help prevent overlapping runs and support controlled recovery.",
      ],
      technologyStack: [
        {
          category: "Runtime & Automation",
          items: ["Bash 4.3+", "Linux", "Git", "Docker Engine", "Docker Compose"],
        },
        {
          category: "Data & Validation",
          items: ["PostgreSQL", "MySQL", "SQLite", "ShellCheck", "Bash test suite"],
        },
      ],
      implementation: [
        "Separated shared deployment logic from per-project configuration and wrappers.",
        "Added fast-forward-only updates to the exact fetched commit after the operator reviews incoming changes.",
        "Validated database dumps before deployment proceeds: the dump must be valid gzip, exceed the configured minimum size and contain the expected completion marker.",
        "Added pre- and post-deployment checks, health verification, deployment history and per-project locking.",
        "Introduced trust, input and build-context scans in report-only mode, plus a hard refusal when an incoming path would overwrite a local untracked or ignored file.",
      ],
      infrastructureDiagram: {
        src: "/images/projects/production-deployment-engine.svg",
        alt: "Architecture of the shared deployment engine, project configuration, Git repositories, Docker Compose workloads and database backup path.",
        caption: "Conceptual workflow. It omits production hostnames, project identifiers, addresses and internal paths.",
      },
      security: [
        "Trust, input and build-context findings are reported; they do not block deployment in v1.5.0. A critical control-file change is also reported while the deployment continues.",
        "The engine refuses defined unsafe states, including invalid database dumps, unexpected Git state, incoming-path collisions and selected migration-related rollback conditions.",
        "Backup directories are created with mode 700; dumps, run logs, history and state files use mode 600.",
        "The engine does not authenticate callers and relies on the single-operator model and host filesystem permissions. These controls are not a security guarantee or a substitute for host hardening.",
      ],
      monitoring: [
        "The test suite recorded 165 passed and 0 failed. Tests use real Git with fake Docker, SSH, curl and mail commands in a temporary directory; they do not exercise real image builds, database dumps or container recreation.",
        "ShellCheck 0.10.0 reported no findings for the engine files. The test runner still had four warnings and 59 notes, so the repository as a whole is not described as ShellCheck-clean.",
        "Read-only status checks ran through the project wrappers for four of six managed projects and exited successfully. Their summaries contained 22 directory-level group-writable findings; those findings were not remediated in this work.",
        "Production records show five successful updates on one multi-container Django application during 6–11 December 2026. Production history also records two automatic rollbacks, under earlier engine releases. No manual rollback is recorded.",
      ],
      backupAndDisasterRecovery: [
        "Before an update, a database-enabled project receives a pre-deployment dump. The engine validates the dump before proceeding.",
        "If Git merge or image build fails, Git is restored to its pre-deployment commit and the running containers remain untouched.",
        "After containers have been recreated, automatic rollback is attempted only when it is enabled, no migration ran or may have run, and every configured image has a last-good tag.",
        "If a migration ran or may have run, automatic rollback is withheld. Manual rollback across a migration requires an explicit force option; database restoration remains an operator decision.",
        "The engine does not restore the database automatically. Manual database restoration has not been exercised in the recorded validation.",
      ],
      challenges: [
        "Supporting different repository layouts, database engines and build requirements without duplicating the deployment workflow.",
        "Keeping Git state, running containers, image tags and database migration state consistent during failures.",
        "Distinguishing conditions that must stop a deployment from findings that should be reported for operator review.",
        "Being precise about what fake-command tests and existing production records prove—and what they do not prove.",
      ],
      lessonsLearned: [
        "Configuration-driven reuse can standardize operations across different applications without forcing every project into an identical repository or database model.",
        "Rollback is a state-management problem, not simply a command to restore an earlier image. Database migration state changes what recovery is safe.",
        "Report-first checks provide visibility into real environments before enforcement is considered, but report-only findings must never be presented as blocking controls.",
        "Automated tests are valuable for control-flow coverage, but they must be complemented by isolated real-environment rehearsal.",
        "Documentation must distinguish implemented behaviour, observed production evidence and planned validation.",
      ],
      futureImprovements: [
        "A real Docker rehearsal is still pending. The planned rehearsal is isolated from production and uses DB_ENABLED=0; database dump and restore behaviour is therefore outside that rehearsal's scope.",
        "Candidate v1.5.1 work includes removing the built-in DB_SSH default, correcting the deploy.sh command header, addressing test-runner ShellCheck warnings and reviewing existing trust findings. These changes are not implemented in v1.5.0.",
        "Migration detection is pattern-based and may not detect a migration that produces none of the signals currently checked.",
      ],
      validationNote:
        "This case study describes the v1.5.0 implementation and the evidence available through 11 December 2026. The isolated Docker rehearsal, manual rollback validation and database restore validation had not been completed at the evidence cutoff.",
      gallery: [],
    },
  },
];
