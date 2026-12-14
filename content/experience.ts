/* Professional experience — Jeshiko J (DevOps Engineer & AWS Cloud Engineer) */

export type Role = {
  company: string;
  role: string;
  type: "Internship" | "Full-time" | "Hackathon" | "Freelance";
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  outcome: string;
  skills: string[];
  color: string;
  fg: "light" | "dark";
  logo?: {
    src: string;
    variant: "tile" | "plate";
    aspect: number;
    placement?: "right" | "below";
  };
  fr?: { role?: string; summary?: string; outcome?: string; achievements?: string[] };
};

export const ROLES: Role[] = [
  {
    company: "NoviTech R&D Pvt. Ltd.",
    role: "Web Development Intern",
    type: "Internship",
    location: "Tamil Nadu, India",
    period: "Jun 2023 – Jul 2023",
    summary:
      "Built 5+ responsive web applications with HTML5 and CSS3, adhering strictly to WCAG web accessibility standards.",
    achievements: [
      "Built 5+ responsive web applications with HTML5 and CSS3, following WCAG accessibility standards",
    ],
    outcome: "5+ WCAG-compliant responsive web applications delivered",
    skills: ["HTML5", "CSS3", "WCAG Accessibility", "Responsive Design"],
    color: "#0072E3",
    fg: "light",
    fr: {
      role: "Stagiaire Développement Web",
      summary:
        "Développement de 5+ applications web réactives en HTML5 et CSS3, conformes aux normes d'accessibilité WCAG.",
      outcome: "5+ applications web réactives conformes WCAG livrées",
      achievements: [
        "Création de 5+ applications web réactives avec HTML5 et CSS3 selon les standards WCAG",
      ],
    },
  },
  {
    company: "Crescent Infotech",
    role: "Artificial Intelligence Intern",
    type: "Internship",
    location: "Chennai, Tamil Nadu",
    period: "Aug 2024 – Sep 2024",
    summary:
      "Deployed an application to AWS EC2 from requirements to production, designed database schemas and CRUD operations, and secured the cloud environment.",
    achievements: [
      "Deployed an application to AWS EC2 from requirements to production; designed database schemas and CRUD operations",
      "Set up IAM roles, security groups and VPC network segmentation to secure the cloud environment",
    ],
    outcome: "Production AWS EC2 deployment with VPC & IAM isolation",
    skills: ["AWS EC2", "IAM Roles", "Security Groups", "VPC Segmentation", "Database Schemas", "CRUD"],
    color: "#FF9900",
    fg: "dark",
    fr: {
      role: "Stagiaire Intelligence Artificielle",
      summary:
        "Déploiement d'une application sur AWS EC2 des exigences à la production, conception de schémas de base de données et sécurisation cloud.",
      outcome: "Déploiement AWS EC2 en production avec isolation VPC & IAM",
      achievements: [
        "Déploiement complet d'une application sur AWS EC2, schémas de bases de données et opérations CRUD",
        "Configuration des rôles IAM, groupes de sécurité et segmentation réseau VPC",
      ],
    },
  },
  {
    company: "Schoenen Dis LLP",
    role: "DevOps Cloud Intern",
    type: "Internship",
    location: "India",
    period: "May 2026 – Present",
    summary:
      "Deploying and managing production applications on AWS EC2 using GitHub, Jenkins CI/CD, and Docker with webhook-triggered pipelines and least-privilege cloud security.",
    achievements: [
      "Deploy and manage applications on AWS EC2 using GitHub, Jenkins CI/CD and Docker",
      "Build automated pipelines for build, test, containerize and deploy with GitHub webhook triggers",
      "Configure AWS IAM, VPC, security groups and Linux servers following least-privilege practices",
      "Troubleshoot deployment, networking and container issues to keep applications running reliably",
    ],
    outcome: "Automated AWS EC2 CI/CD delivery & least-privilege security",
    skills: ["AWS EC2", "Jenkins CI/CD", "Docker", "GitHub Webhooks", "IAM & VPC", "Security Groups", "Linux"],
    color: "#141414",
    fg: "light",
    fr: {
      role: "Stagiaire Cloud DevOps",
      summary:
        "Déploiement et gestion d'applications sur AWS EC2 via GitHub, Jenkins CI/CD et Docker avec pipelines déclenchés par webhooks et sécurité moindre privilège.",
      outcome: "Livraison CI/CD automatisée sur AWS EC2 & sécurité moindre privilège",
      achievements: [
        "Déploiement et gestion d'applications sur AWS EC2 avec GitHub, Jenkins CI/CD et Docker",
        "Création de pipelines automatisés (build, test, conteneurisation, déploiement) par webhooks GitHub",
        "Configuration d'AWS IAM, VPC, groupes de sécurité et serveurs Linux selon le moindre privilège",
        "Diagnostic et résolution des incidents de déploiement, réseau et conteneurs",
      ],
    },
  },
];
