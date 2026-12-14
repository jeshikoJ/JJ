/* THE JOURNEY — Jeshiko J's career & academic timeline */

export type Chapter = {
  id: string;
  year: string;
  title: string;
  place: string;
  story: string;
  bridge: string;
  fr?: { title?: string; place?: string; story?: string; bridge?: string };
};

export const CHAPTERS: Chapter[] = [
  {
    id: "foundations",
    year: "2021 – May 2025",
    title: "B.E. Computer Science & Engineering",
    place: "Bethlahem Institute of Engineering · Kanyakumari, Tamil Nadu",
    story:
      "Graduated in May 2025 with a B.E. in Computer Science & Engineering from Bethlahem Institute of Engineering. Built strong foundations across Cloud Computing, Linux Administration, Database Systems, and Software Engineering.",
    bridge: "Core systems coursework paved the way for web engineering and cloud infrastructure.",
    fr: {
      title: "B.E. Informatique & Génie Logiciel",
      place: "Bethlahem Institute of Engineering · Kanyakumari, Tamil Nadu",
      story:
        "Diplômé en mai 2025 d'un B.E. en Computer Science & Engineering à Bethlahem Institute of Engineering. Solides bases en Cloud Computing, Administration Linux, Bases de Données et Génie Logiciel.",
      bridge: "Ces fondamentaux ont préparé la voie au développement web et à l'architecture cloud.",
    },
  },
  {
    id: "web-internship",
    year: "Jun 2023 – Jul 2023",
    title: "Web Development Intern",
    place: "NoviTech R&D Pvt. Ltd.",
    story:
      "Built 5+ responsive web applications with HTML5 and CSS3 during an internship at NoviTech R&D Pvt. Ltd., following WCAG accessibility standards and clean responsive layouts.",
    bridge: "Shipping production web apps led directly into cloud hosting and backend deployment.",
    fr: {
      title: "Stagiaire Développement Web",
      place: "NoviTech R&D Pvt. Ltd.",
      story:
        "Développement de 5+ applications web réactives en HTML5 et CSS3 chez NoviTech R&D Pvt. Ltd., dans le respect des normes d'accessibilité WCAG.",
      bridge: "La livraison d'applications web a naturellement mené au déploiement cloud.",
    },
  },
  {
    id: "ai-cloud",
    year: "Aug 2024 – Sep 2024",
    title: "Artificial Intelligence Intern",
    place: "Crescent Infotech",
    story:
      "Deployed an application to AWS EC2 from requirements to production, designed database schemas and CRUD operations, and configured IAM roles, security groups, and VPC network segmentation to secure the cloud environment.",
    bridge: "Hands-on AWS EC2, IAM, and VPC engineering locked in DevOps & Cloud as my core path.",
    fr: {
      title: "Stagiaire Intelligence Artificielle & Cloud",
      place: "Crescent Infotech",
      story:
        "Déploiement d'une application sur AWS EC2 des exigences à la production, conception de schémas de bases de données et opérations CRUD, et sécurisation via rôles IAM, groupes de sécurité et segmentation VPC.",
      bridge: "Cette expérience AWS a confirmé le DevOps et le Cloud comme spécialités principales.",
    },
  },
  {
    id: "production-systems",
    year: "2025 – 2026",
    title: "Multi-Cloud Hosting & Automation Systems",
    place: "AWS EC2 & Azure Linux Production",
    story:
      "Built and operate Bot Fleet (~14 Selenium bots under PM2 on Azure Linux VM with UFW/NSG IP allow-listing, Let's Encrypt HTTPS, and noVNC remote viewer) alongside NexaCore, a Dockerized cPanel-style hosting panel behind Apache reverse proxy with Jenkins auto-deploy.",
    bridge: "Real production hosting, firewall hardening, and observability in daily operation.",
    fr: {
      title: "Systèmes d'Hébergement & Automatisation Multi-Cloud",
      place: "Production AWS EC2 & Azure Linux",
      story:
        "Conception et exploitation de Bot Fleet (~14 bots Selenium sous PM2 sur VM Linux Azure avec UFW/NSG, Let's Encrypt HTTPS et noVNC) et de NexaCore, un panel Dockerisé derrière Apache avec déploiement Jenkins.",
      bridge: "Exploitation quotidienne en production, sécurité réseau et observabilité.",
    },
  },
  {
    id: "devops-intern",
    year: "May 2026 – Present",
    title: "DevOps Cloud Intern",
    place: "Schoenen Dis LLP",
    story:
      "Deploying and managing applications on AWS EC2 using GitHub, Jenkins CI/CD, and Docker. Building automated build, test, containerize, and deploy pipelines triggered by GitHub webhooks while enforcing least-privilege AWS IAM, VPC, security groups, and Linux server reliability.",
    bridge: "Bringing CI/CD automation, container parity, and cloud security to production teams.",
    fr: {
      title: "Stagiaire Cloud DevOps",
      place: "Schoenen Dis LLP",
      story:
        "Déploiement et gestion d'applications sur AWS EC2 avec GitHub, Jenkins CI/CD et Docker. Pipelines automatisés déclenchés par webhooks GitHub et configuration AWS IAM, VPC et serveurs Linux selon le principe du moindre privilège.",
      bridge: "Fiabilité opérationnelle, conteneurisation et sécurité cloud en production.",
    },
  },
];
