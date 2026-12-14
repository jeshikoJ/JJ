/* Credentials — professional certification records for Jeshiko J */

export type Cert = {
  no: string;
  issuer: string | null;
  logo?: { src: string; aspect: number };
  title: string;
  year: string | null;
  credentialId: string | null;
  credentialUrl?: string;
  verified: boolean;
  skills: string[];
  metric?: { value: string; label: string };
  fr?: { title?: string; skills?: string[]; metricLabel?: string };
};

export const CERTS: Cert[] = [
  {
    no: "1.1",
    issuer: "IBM Developer Network / SLA Institute",
    title: "DevOps Fundamentals",
    year: "2024",
    credentialId: "Course CD0115EN",
    verified: true,
    skills: [
      "CI/CD Pipeline Automation",
      "Containerization & Docker",
      "Infrastructure Automation & SRE",
    ],
    metric: { value: "CD0115EN", label: "IBM Course ID" },
    fr: {
      title: "Fondamentaux DevOps",
      skills: [
        "Automation de Pipeline CI/CD",
        "Conteneurisation & Docker",
        "Automation d'Infrastructure & SRE",
      ],
      metricLabel: "Code de cours IBM",
    },
  },
  {
    no: "1.2",
    issuer: "E-Max Education",
    title: "Python Full Stack Programming",
    year: "2024",
    credentialId: "Grade A+ (86%)",
    verified: true,
    skills: [
      "Django & Flask Web Frameworks",
      "Database Architecture & CRUD",
      "Python Full Stack Engineering",
    ],
    metric: { value: "86%", label: "Grade A+ Score" },
    fr: {
      title: "Programmation Python Full Stack",
      skills: [
        "Frameworks Web Django & Flask",
        "Architecture de Bases de Données & CRUD",
        "Ingénierie Python Full Stack",
      ],
      metricLabel: "Note obtenue A+",
    },
  },
  {
    no: "1.3",
    issuer: "Crescent Infotech",
    title: "Artificial Intelligence Training",
    year: "2024",
    credentialId: "AI-CRESCENT-2024",
    verified: true,
    skills: [
      "AWS EC2 Production Deployment",
      "IAM Roles, Security Groups & VPC",
      "Database Design & SDLC",
    ],
    metric: { value: "AWS EC2", label: "Cloud Deployment" },
    fr: {
      title: "Formation en Intelligence Artificielle",
      skills: [
        "Déploiement Production AWS EC2",
        "Rôles IAM, Security Groups & VPC",
        "Conception de BD & SDLC",
      ],
      metricLabel: "Déploiement Cloud",
    },
  },
  {
    no: "1.4",
    issuer: "VEI Technologies",
    title: "Data Science using Python",
    year: "2023",
    credentialId: "VEI-DS-2023",
    verified: true,
    skills: [
      "Data Analysis & Visualization",
      "NumPy, Pandas & Python Analytics",
      "Statistical Data Modeling",
    ],
    metric: { value: "Python", label: "Analytics Stack" },
    fr: {
      title: "Data Science avec Python",
      skills: [
        "Analyse & Visualisation de Données",
        "NumPy, Pandas & Analytics Python",
        "Modélisation Statistique",
      ],
      metricLabel: "Stack Analytics",
    },
  },
  {
    no: "1.5",
    issuer: "NoviTech R&D",
    title: "Web Development Internship",
    year: "2023",
    credentialId: "NOVITECH-WD-2023",
    verified: true,
    skills: [
      "HTML5 & CSS3 Engineering",
      "WCAG Web Accessibility Standards",
      "Responsive Cross-Device Layouts",
    ],
    metric: { value: "5+ Apps", label: "Shipped Projects" },
    fr: {
      title: "Stage en Développement Web",
      skills: [
        "Ingénierie HTML5 & CSS3",
        "Normes d'Accessibilité Web WCAG",
        "Interfaces Réactives Multi-Écrans",
      ],
      metricLabel: "Projets Déployés",
    },
  },
];
