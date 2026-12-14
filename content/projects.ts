/* Featured projects — Jeshiko J (DevOps Engineer & AWS Cloud Engineer) */

export type Study = {
  role: string;
  timeline: string;
  context: string;
  problem: string;
  process: { title: string; body: string }[];
  decisions: { title: string; why: string }[];
  outcomes: string[];
  reflection: string;
  note?: string;
};

export type StudyFr = Partial<Study>;

export type Cover = {
  bg: string;
  ink: "light" | "dark";
  src?: string;
  aspect?: number;
  variant?: "brand" | "photo";
  focus?: string;
  mark?: string;
};

export type Project = {
  slug: string;
  title: string;
  tags: string[];
  year: string;
  oneLiner: string;
  contribution: string;
  coverLabel: string;
  cover?: Cover;
  site?: { url: string; label: string };
  repo?: string;
  award?: string;
  study: Study;
  fr?: {
    title?: string;
    oneLiner?: string;
    contribution?: string;
    tags?: string[];
    study?: StudyFr;
  };
};

export const PROJECTS: Project[] = [
  /* ─────────────── 1 · BOT FLEET ─────────────── */
  {
    slug: "bot-fleet",
    title: "Bot Fleet: Automation Hosting & Monitoring Dashboard",
    tags: ["Node.js", "PM2", "Selenium", "Azure", "UFW", "HTTPS"],
    year: "2026",
    oneLiner:
      "Deployed and managed ~14 Selenium (Node.js) bots under PM2 on an Azure Linux VM with a dependency-free monitoring dashboard, Azure NSG/UFW IP allow-listing, Let's Encrypt HTTPS, and a remote Xvfb/noVNC browser viewer.",
    contribution:
      "PM2 Fleet Orchestration, Dependency-Free Dashboard & Azure/UFW Security",
    coverLabel: "BOT FLEET MONITORING DASHBOARD",
    cover: {
      bg: "#08121E",
      ink: "light",
      src: "/images/projects/bot-fleet-cover.svg",
      variant: "photo",
    },
    repo: "https://github.com/jeshikoJ",
    study: {
      role: "DevOps & Systems Engineer",
      timeline: "2026",
      context:
        "Production automation workload running ~14 concurrent Selenium (Node.js) browser bots on an Azure Linux VM requiring continuous uptime, boot persistence, live telemetry, and secure remote inspection.",
      problem:
        "Managing more than a dozen long-running browser automation processes manually over SSH made restarts, stalled-process detection, log inspection, and visual debugging slow and error-prone.",
      process: [
        {
          title: "PM2 Fleet Hosting & Boot Persistence",
          body: "Deployed and managed ~14 Selenium (Node.js) bots under PM2 on an Azure Linux VM configured with auto-restart policies and systemd boot persistence.",
        },
        {
          title: "Dependency-Free Monitoring Dashboard",
          body: "Built a zero-dependency Node.js web dashboard featuring admin and read-only logins, bulk start/stop/restart actions, live CPU/memory metrics, real-time logs, and stalled-bot detection.",
        },
        {
          title: "Perimeter Hardening & Remote Viewer",
          body: "Secured access using Azure NSG and UFW IP allow-listing, Let's Encrypt HTTPS, signed session cookies, and login rate limiting, plus an integrated remote browser viewer using Xvfb, x11vnc, and noVNC.",
        },
      ],
      decisions: [
        {
          title: "Dependency-Free Node.js Control Plane",
          why: "Eliminated third-party framework bloat and supply-chain overhead so the monitoring UI stays lightweight alongside ~14 browser instances.",
        },
        {
          title: "Layered NSG + UFW + Rate-Limited Auth",
          why: "Combined cloud-level Azure NSG rules with host-level UFW IP allow-listing, HTTPS, and RBAC (admin vs. read-only) for defense in depth.",
        },
      ],
      outcomes: [
        "Reliably operates ~14 Selenium (Node.js) bots under PM2 with automatic crash recovery and boot persistence.",
        "Real-time CPU, memory, log streaming, bulk controls, and stalled-bot detection from one dashboard.",
        "Remote GUI browser debugging over HTTPS via Xvfb, x11vnc, and noVNC behind IP allow-listing.",
      ],
      reflection:
        "Building a lean, dependency-free control plane on top of PM2, UFW, and noVNC turned multi-bot Linux administration into an observable, single-pane workflow.",
    },
    fr: {
      title: "Bot Fleet : Hébergement & Supervision d'Automatisations",
      oneLiner:
        "Déploiement et gestion de ~14 bots Selenium (Node.js) sous PM2 sur VM Linux Azure avec tableau de bord sans dépendance, filtrage IP NSG/UFW, HTTPS Let's Encrypt et visionneuse noVNC.",
      contribution:
        "Orchestration PM2, Dashboard Temps Réel & Durcissement Azure/UFW",
      tags: ["Node.js", "PM2", "Selenium", "Azure", "UFW", "HTTPS"],
    },
  },

  /* ─────────────── 2 · NEXACORE ─────────────── */
  {
    slug: "nexacore-hosting-panel",
    title: "NexaCore: Web Hosting Control Panel",
    tags: ["Node.js", "Docker", "Jenkins", "AWS EC2", "Azure", "Apache", "Let's Encrypt"],
    year: "2026",
    oneLiner:
      "Deployed a cPanel-style hosting panel (domains, file manager, browser terminal, WordPress installer) on AWS EC2 and Azure Linux behind an Apache reverse proxy, containerized with Docker and auto-redeployed via Jenkins.",
    contribution:
      "Containerized Hosting Panel, Apache Reverse Proxy & Jenkins Auto-Deploy",
    coverLabel: "NEXACORE WEB HOSTING PANEL",
    cover: {
      bg: "#0B1320",
      ink: "light",
      src: "/images/projects/nexacore-cover.svg",
      variant: "photo",
    },
    repo: "https://github.com/jeshikoJ",
    study: {
      role: "DevOps & Cloud Engineer",
      timeline: "2026",
      context:
        "Self-hosted web hosting control panel built to administer domains, files, interactive browser terminal sessions, and one-click WordPress installations across AWS EC2 and Azure Linux environments.",
      problem:
        "Manual server administration and repetitive code deployments across multiple Linux VMs slowed down iterations and required consistent SSL termination and process isolation.",
      process: [
        {
          title: "cPanel-Style Feature Stack & Reverse Proxy",
          body: "Deployed the Node.js hosting panel—supporting domain routing, file management, browser terminal access, and WordPress provisioning—on AWS EC2 and Azure Linux behind an Apache reverse proxy.",
        },
        {
          title: "Docker Containerization & Jenkins CI/CD",
          body: "Packaged the application with Docker and authored a Jenkinsfile pipeline with GitHub polling to automatically rebuild images and redeploy on every commit.",
        },
        {
          title: "DNS & TLS Automation",
          body: "Configured DuckDNS dynamic DNS routing and Let's Encrypt SSL/TLS certificates for encrypted HTTPS access.",
        },
      ],
      decisions: [
        {
          title: "Apache Reverse Proxy + Let's Encrypt",
          why: "Centralized TLS termination, virtual host routing, and WebSocket proxying for the browser terminal behind a battle-tested web server.",
        },
        {
          title: "Docker + Jenkinsfile Auto-Rebuild",
          why: "Guaranteed identical runtime packaging across AWS EC2 and Azure Linux while removing manual deployment steps on every push.",
        },
      ],
      outcomes: [
        "Unified domain management, file manager, browser terminal, and WordPress installer behind one HTTPS control panel.",
        "Zero-touch rebuilds and redeployments on every commit via Jenkins pipeline (Jenkinsfile + GitHub polling).",
        "Portable Docker runtime verified across both AWS EC2 and Azure Linux servers.",
      ],
      reflection:
        "Combining Apache reverse proxying, DuckDNS + Let's Encrypt TLS, Docker, and Jenkins turns a custom Node.js admin platform into a repeatable multi-cloud service.",
    },
    fr: {
      title: "NexaCore : Panneau de Contrôle d'Hébergement Web",
      oneLiner:
        "Déploiement d'un panel style cPanel (domaines, gestionnaire de fichiers, terminal web, installateur WordPress) sur AWS EC2 et Azure Linux derrière Apache, conteneurisé avec Docker et redéployé via Jenkins.",
      contribution:
        "Panel Dockerisé, Reverse Proxy Apache & Pipeline Jenkins Automatisé",
      tags: ["Node.js", "Docker", "Jenkins", "AWS EC2", "Azure", "Apache", "Let's Encrypt"],
    },
  },

  /* ─────────────── 3 · AUTOMATED JENKINS CI/CD PIPELINE ─────────────── */
  {
    slug: "automated-jenkins-pipeline",
    title: "Automated Jenkins CI/CD Pipeline",
    tags: ["Jenkins", "Ansible", "Docker", "GitHub", "AWS EC2"],
    year: "2025",
    oneLiner:
      "Built a Jenkins master-slave pipeline (compile, test, containerize, deploy) triggered by GitHub webhooks; used Ansible and AWS EC2, cutting deployment time by 70%.",
    contribution:
      "Jenkins Master-Slave CI/CD, GitHub Webhooks & Ansible Automation",
    coverLabel: "AUTOMATED JENKINS CI/CD PIPELINE",
    cover: {
      bg: "#0F172A",
      ink: "light",
      src: "/images/projects/jenkins-cover.jpg",
      variant: "photo",
    },
    repo: "https://github.com/jeshikoJ",
    study: {
      role: "DevOps & Systems Engineer",
      timeline: "2025",
      context:
        "Continuous Integration and Continuous Delivery pipeline designed to automate build, test, Docker containerization, and AWS EC2 target provisioning from every GitHub commit.",
      problem:
        "Single-node manual build and deployment workflows slowed down release velocity and caused target server configuration inconsistencies.",
      process: [
        {
          title: "Jenkins Master-Slave Architecture",
          body: "Configured a Jenkins master controller distributing compile, test, and container build workloads across slave agent nodes on AWS EC2.",
        },
        {
          title: "GitHub Webhook Automation",
          body: "Connected GitHub webhooks to trigger automated compile, test, Docker containerize, and deploy stages immediately on repository updates.",
        },
        {
          title: "Ansible Provisioning on AWS EC2",
          body: "Automated target server setup, dependency installation, and container deployment across AWS EC2 instances using idempotent Ansible playbooks.",
        },
      ],
      decisions: [
        {
          title: "Master-Slave Build Distribution",
          why: "Isolated heavy build and Docker packaging jobs from the Jenkins controller for reliable parallel execution.",
        },
        {
          title: "Ansible Playbooks over Ad-Hoc Scripts",
          why: "Made target EC2 configuration repeatable, version-controlled, and idempotent across deployments.",
        },
      ],
      outcomes: [
        "Cut overall software deployment time by 70% using Jenkins webhooks and Ansible automation.",
        "Standardized end-to-end delivery across compile, test, Docker containerize, and AWS EC2 deploy stages.",
        "Eliminated manual SSH provisioning drift on target EC2 hosts.",
      ],
      reflection:
        "Pairing webhook-driven Jenkins master-slave pipelines with Ansible playbooks delivers fast, repeatable cloud releases.",
    },
    fr: {
      title: "Pipeline CI/CD Automatisé Jenkins Master-Slave",
      oneLiner:
        "Conception d'un pipeline Jenkins master-slave (compilation, tests, conteneurisation, déploiement) déclenché par webhooks GitHub avec Ansible et AWS EC2, réduisant le temps de déploiement de 70%.",
      contribution: "Pipeline Jenkins Master-Slave, Webhooks GitHub & Ansible",
      tags: ["Jenkins", "Ansible", "Docker", "GitHub", "AWS EC2"],
    },
  },

  /* ─────────────── 4 · FULL-STACK E-COMMERCE INFRASTRUCTURE ─────────────── */
  {
    slug: "fullstack-ecommerce-infrastructure",
    title: "Full-Stack E-Commerce Infrastructure",
    tags: ["Django", "Docker", "AWS EC2", "VPC", "IAM"],
    year: "2024",
    oneLiner:
      "Deployed a Dockerized Django store on AWS EC2 inside a multi-tier VPC with least-privilege IAM policies and segmented security groups.",
    contribution:
      "Dockerized Django Deployment & Multi-Tier AWS VPC Security",
    coverLabel: "AWS E-COMMERCE INFRASTRUCTURE",
    cover: {
      bg: "#1B263B",
      ink: "light",
      src: "/images/projects/ecommerce-cover.jpg",
      variant: "photo",
    },
    repo: "https://github.com/jeshikoJ",
    study: {
      role: "Cloud & DevOps Engineer",
      timeline: "2024",
      context:
        "Full-stack Django e-commerce application architected for isolated cloud networking, reproducible container runtime, and strict AWS identity access control.",
      problem:
        "Running stateful e-commerce workloads in flat, unsegmented networks with broad permissions exposes application and database tiers unnecessarily.",
      process: [
        {
          title: "Multi-Tier AWS VPC Design",
          body: "Architected a multi-tier VPC separating public ingress subnets from private EC2 application workloads and restricted security groups.",
        },
        {
          title: "Docker Containerization",
          body: "Packaged the Django web application in Docker containers for deterministic deployments onto AWS EC2 instances.",
        },
        {
          title: "Least-Privilege IAM Policies",
          body: "Configured scoped IAM roles and policies granting EC2 instances only the minimum permissions required for cloud operations.",
        },
      ],
      decisions: [
        {
          title: "Multi-Tier VPC Isolation",
          why: "Minimized attack surface by segregating public-facing routing from backend application and data layers.",
        },
        {
          title: "Containerized Django Runtime",
          why: "Ensured consistent Python/Django dependencies between local development and AWS EC2 production.",
        },
      ],
      outcomes: [
        "Deployed a production-ready Dockerized Django e-commerce store on AWS EC2.",
        "Enforced network isolation across tiers via multi-tier VPC subnets and security groups.",
        "Applied least-privilege IAM policies across cloud compute and storage access.",
      ],
      reflection:
        "Designing VPC segmentation and least-privilege IAM from day one keeps containerized cloud applications secure without slowing deployment.",
    },
    fr: {
      title: "Infrastructure E-Commerce Multi-Tiers AWS",
      oneLiner:
        "Déploiement d'une boutique Django Dockerisée sur AWS EC2 dans un VPC multi-tiers avec politiques IAM moindre privilège.",
      contribution: "Déploiement Django Dockerisé & Sécurité VPC Multi-Tiers",
      tags: ["Django", "Docker", "AWS EC2", "VPC", "IAM"],
    },
  },

  /* ─────────────── 5 · RESTAURANT ORDERING PLATFORM ─────────────── */
  {
    slug: "restaurant-ordering-platform",
    title: "Restaurant Ordering Platform",
    tags: ["GitHub Actions", "Docker", "Vercel"],
    year: "2024",
    oneLiner:
      "Set up GitHub Actions CI/CD for automated build and deployment to Vercel and packaged the application in Docker for portable runtime consistency.",
    contribution:
      "GitHub Actions CI/CD Automation & Docker Packaging",
    coverLabel: "RESTAURANT ORDERING PLATFORM",
    cover: {
      bg: "#0D1B2A",
      ink: "light",
      src: "/images/projects/restaurant-cover.jpg",
      variant: "photo",
    },
    site: {
      url: "https://admin-ten-eta-17.vercel.app/",
      label: "admin-ten-eta-17.vercel.app",
    },
    repo: "https://github.com/jeshikoJ",
    study: {
      role: "DevOps & Full-Stack Engineer",
      timeline: "2024",
      context:
        "Web-based restaurant ordering platform requiring fast, automated build-and-release workflows on every commit alongside portable Docker packaging.",
      problem:
        "Manual build and upload steps created deployment friction and risked discrepancies between local dev environments and live hosting.",
      process: [
        {
          title: "GitHub Actions CI/CD Workflow",
          body: "Configured GitHub Actions pipelines to automatically build, verify, and deploy updates to Vercel on every push.",
        },
        {
          title: "Docker Image Packaging",
          body: "Packaged the application in Docker so the runtime environment stays portable and reproducible across hosts.",
        },
      ],
      decisions: [
        {
          title: "GitHub Actions + Vercel Automated CD",
          why: "Connected repository pushes directly to automated builds and live previews with zero manual deploy steps.",
        },
        {
          title: "Container Packaging with Docker",
          why: "Standardized dependencies and runtime configuration for local testing and multi-target deployment.",
        },
      ],
      outcomes: [
        "Automated build and deployment workflow to Vercel via GitHub Actions.",
        "Packaged the application in Docker for consistent, portable deployments.",
        "Live production deployment accessible online.",
      ],
      reflection:
        "Pairing GitHub Actions CI/CD with Docker packaging keeps frontend/backend releases predictable and fast.",
    },
    fr: {
      title: "Plateforme de Commande de Restaurant",
      oneLiner:
        "Mise en place de pipelines CI/CD GitHub Actions pour le build et le déploiement automatisé sur Vercel avec packaging Docker.",
      contribution: "CI/CD GitHub Actions & Conteneurisation Docker",
      tags: ["GitHub Actions", "Docker", "Vercel"],
    },
  },
];
