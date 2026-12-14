"use client";

/*
 * Centralised EN/FR store for every user-facing string on the site.
 * Updated for Jeshiko J (DevOps Engineer & Cloud Architect).
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "fr";

type Entry = { en: string; fr: string };

export const DICT: Record<string, Entry> = {
  /* ---------------- nav ---------------- */
  "nav.home": { en: "Home", fr: "Accueil" },
  "nav.about": { en: "About", fr: "À propos" },
  "nav.work": { en: "Work", fr: "Projets" },
  "nav.resume": { en: "Resume", fr: "CV" },
  "nav.contact": { en: "Contact", fr: "Contact" },
  "nav.menu": { en: "Open menu", fr: "Ouvrir le menu" },
  "nav.close": { en: "Close menu", fr: "Fermer le menu" },

  /* ---------------- intro ---------------- */
  "intro.scroll": { en: "Scroll to enter", fr: "Faites défiler pour entrer" },

  /* ---------------- hero ---------------- */
  "hero.kicker": {
    en: "DevOps Engineer | AWS Cloud Engineer",
    fr: "Ingénieur DevOps | Ingénieur Cloud AWS",
  },
  "hero.h1a": { en: "Infrastructure that scales", fr: "Une infrastructure qui évolue" },
  "hero.h1aEm": { en: "automatically.", fr: "automatiquement." },
  "hero.h1b": { en: "Pipelines that", fr: "Des pipelines qui ne" },
  "hero.h1bEm": { en: "never fail.", fr: "faillissent jamais." },
  "hero.sub": {
    en: "1 year of hands-on experience in cloud deployment, CI/CD automation, and containerization across AWS and Azure Linux servers — using GitHub, Jenkins, Docker, Kubernetes, Terraform, Ansible, and PM2.",
    fr: "1 an d'expérience pratique en déploiement cloud, automatisation CI/CD et conteneurisation sur serveurs Linux AWS et Azure — avec GitHub, Jenkins, Docker, Kubernetes, Terraform, Ansible et PM2.",
  },
  "hero.cta1": { en: "View My Projects", fr: "Voir mes projets" },
  "hero.cta2": { en: "See My Journey", fr: "Voir mon parcours" },
  "hero.ctaResume": { en: "Resume", fr: "CV" },
  "hero.availability": {
    en: "Open to DevOps & AWS Cloud roles · Chennai · Bangalore · Coimbatore · UAE",
    fr: "Disponible DevOps & Cloud AWS · Chennai · Bangalore · Coimbatore · EAU",
  },
  "hero.scroll": { en: "Scroll to Explore", fr: "Faites défiler" },
  "stat.projects": { en: "Cloud & DevOps Projects", fr: "Projets Cloud & DevOps" },
  "stat.years": { en: "B.E. Graduate Year", fr: "Année de Diplôme" },
  "stat.countries": { en: "Verified Certifications", fr: "Certifications Vérifiées" },
  "stat.satisfaction": { en: "Faster Jenkins Deploys", fr: "Déploiements Plus Rapides" },

  /* ---------------- about ---------------- */
  "about.eyebrow": { en: "About Me", fr: "À propos" },
  "about.h2a": { en: "Reliability is how I design —", fr: "La fiabilité guide ma conception —" },
  "about.h2b": { en: "automation is how I", fr: "l'automatisation me permet de" },
  "about.h2Em": { en: "scale", fr: "passer à l'échelle" },
  "about.h2c": { en: "it.", fr: "." },
  "about.m1": {
    en: "Deployment time cut via Jenkins Master-Slave & Ansible automation",
    fr: "Temps de déploiement réduit via l'automatisation Jenkins & Ansible",
  },
  "about.m2": {
    en: "Selenium bots hosted & monitored under PM2 on Azure Linux VM",
    fr: "Bots Selenium hébergés et supervisés sous PM2 sur VM Linux Azure",
  },
  "about.m3": {
    en: "Responsive web apps & cloud deployments delivered across stacks",
    fr: "Applications web réactives & projets cloud déployés en production",
  },
  "about.m4": {
    en: "Hands-on experience in AWS, Azure Linux, CI/CD & containers",
    fr: "Expérience pratique sur AWS, Azure Linux, CI/CD & conteneurs",
  },
  "about.b1Title": { en: "Computer Science Foundations", fr: "Fondations en Informatique" },
  "about.b1Text": {
    en: "B.E. in Computer Science & Engineering from Bethlahem Institute of Engineering (Graduated May 2025). Coursework in Cloud Computing, Linux Administration, Database Systems, and Software Engineering.",
    fr: "Diplôme B.E. en Computer Science à Bethlahem Institute of Engineering (mai 2025). Cours en Cloud Computing, Administration Linux, Bases de Données et Génie Logiciel.",
  },
  "about.b2Title": { en: "Web Standards & Cloud Security", fr: "Standards Web & Sécurité Cloud" },
  "about.b2Text": {
    en: "Built 5+ WCAG-compliant responsive web apps at NoviTech R&D, then deployed applications to AWS EC2 at Crescent Infotech with IAM roles, security groups, and VPC network segmentation.",
    fr: "Développement de 5+ applications web WCAG chez NoviTech R&D, puis déploiement sur AWS EC2 chez Crescent Infotech avec rôles IAM, groupes de sécurité et segmentation VPC.",
  },
  "about.b3Title": { en: "DevOps Cloud Engineering", fr: "Ingénierie Cloud & DevOps" },
  "about.b3Text": {
    en: "DevOps Cloud Intern at Schoenen Dis LLP (May 2026 – Present): deploying apps on AWS EC2 with GitHub, Jenkins CI/CD, Docker, GitHub webhook triggers, and least-privilege IAM & VPC hardening.",
    fr: "Stagiaire Cloud DevOps chez Schoenen Dis LLP (mai 2026 – présent) : déploiement sur AWS EC2 avec GitHub, Jenkins CI/CD, Docker, webhooks GitHub et sécurité IAM/VPC moindre privilège.",
  },
  "about.b4Title": { en: "Production Hosting & Observability", fr: "Hébergement & Observabilité" },
  "about.b4Text": {
    en: "Built and operate Bot Fleet (PM2 + Azure Linux + UFW/NSG + noVNC) and NexaCore (Dockerized cPanel-style hosting panel behind Apache reverse proxy & Let's Encrypt HTTPS) with Prometheus, Grafana & CloudWatch.",
    fr: "Conception et exploitation de Bot Fleet (PM2 + Azure Linux + UFW/NSG + noVNC) et NexaCore (panel Dockerisé derrière Apache & Let's Encrypt HTTPS) avec Prometheus, Grafana et CloudWatch.",
  },
  "about.philoTitle": { en: "Engineering Core Principles", fr: "Principes d'Ingénierie" },
  "about.p1": { en: "GitHub webhook & Jenkins CI/CD automation", fr: "Automatisation CI/CD par webhooks & Jenkins" },
  "about.p2": { en: "Infrastructure as Code (Terraform, CloudFormation & Ansible)", fr: "Infrastructure as Code (Terraform & Ansible)" },
  "about.p3": { en: "Least-privilege IAM, VPC, Azure NSG & UFW hardening", fr: "Sécurité moindre privilège IAM, VPC, NSG & UFW" },
  "about.p4": { en: "Docker containerization & Kubernetes orchestration", fr: "Conteneurisation Docker & orchestration Kubernetes" },
  "about.p5": { en: "PM2 persistence, Prometheus, Grafana & CloudWatch", fr: "Persistance PM2, Prometheus, Grafana & CloudWatch" },
  "about.edu": {
    en: "B.E. in Computer Science & Engineering · Bethlahem Institute of Engineering · Graduated May 2025 · Cloud Computing · Linux Administration · Database Systems · Software Engineering",
    fr: "B.E. en Computer Science & Engineering · Bethlahem Institute of Engineering · Diplômé Mai 2025 · Cloud Computing · Administration Linux · Bases de Données · Génie Logiciel",
  },
  "about.cta": { en: "Explore My Projects", fr: "Découvrir mes projets" },

  /* ---------------- journey ---------------- */
  "journey.eyebrow": { en: "My Journey", fr: "Mon parcours" },
  "journey.enter": { en: "Scroll to travel", fr: "Faites défiler pour avancer" },
  "journey.chapter": { en: "Chapter", fr: "Chapitre" },
  "journey.lede": {
    en: "From Computer Science fundamentals to AWS & Azure infrastructure, production hosting systems, and automated CI/CD pipelines.",
    fr: "Des fondamentaux informatiques à l'infrastructure AWS & Azure, l'hébergement en production et les pipelines CI/CD automatisés.",
  },

  /* ---------------- design stack ---------------- */
  "stack.eyebrow": { en: "Toolkit & Stack", fr: "Outils & Stack" },
  "stack.h2": { en: "My Cloud & DevOps", fr: "Ma Stack Cloud &" },
  "stack.h2Em": { en: "Stack.", fr: "DevOps." },
  "stack.lede": {
    en: "The AWS, Azure, CI/CD, containerization, observability, security, and programming tools I use to deploy and scale reliable systems.",
    fr: "Les outils AWS, Azure, CI/CD, conteneurisation, observabilité, sécurité et programmation utilisés pour déployer et fiabiliser des systèmes.",
  },
  "stack.count": { en: "technologies", fr: "technologies" },
  "stack.disciplines": { en: "categories", fr: "catégories" },

  /* ---------------- work ---------------- */
  "work.eyebrow": { en: "Featured Infrastructure Projects", fr: "Projets Cloud Sélectionnés" },
  "work.h2a": { en: "Cloud architecture &", fr: "Architecture cloud &" },
  "work.h2b": { en: "automated", fr: "pipelines" },
  "work.h2Em": { en: "pipelines.", fr: "automatisés." },
  "work.lede": {
    en: "PM2 automation dashboards, Dockerized hosting panels, Jenkins master-slave pipelines, and multi-tier AWS VPC infrastructure.",
    fr: "Tableaux de bord PM2, panels d'hébergement Docker, pipelines Jenkins master-slave et infrastructures AWS VPC multi-tiers.",
  },
  "work.open": { en: "Open project details", fr: "Voir les détails du projet" },
  "work.hint": { en: "SCROLL TO BROWSE", fr: "FAITES DÉFILER" },

  /* ---------------- experience ---------------- */
  "exp.eyebrow": { en: "Experience", fr: "Expérience" },
  "exp.h2": { en: "Where I engineered", fr: "Là où j'ai développé mes" },
  "exp.h2Em": { en: "systems.", fr: "compétences." },
  "exp.worked": { en: "Key Responsibilities", fr: "Responsabilités clés" },
  "exp.impact": { en: "Impact & Outcome", fr: "Impact & Résultats" },
  "exp.tools": { en: "Technologies Used", fr: "Technologies utilisées" },
  "exp.hint": { en: "SCROLL · CLICK TO JUMP", fr: "DÉFILER · CLIQUER POUR NAVIGUER" },
  "type.Internship": { en: "Internship", fr: "Stage" },
  "type.Full-time": { en: "Full-time", fr: "Temps plein" },
  "type.Hackathon": { en: "Hackathon", fr: "Hackathon" },
  "type.Freelance": { en: "Freelance", fr: "Freelance" },

  /* ---------------- credentials ---------------- */
  "cert.introLabel": { en: "Certifications", fr: "Certifications" },
  "cert.introTitle1": { en: "VERIFIED", fr: "TITRES" },
  "cert.introTitle2": { en: "CREDENTIALS", fr: "VÉRIFIÉS" },
  "cert.introBody": {
    en: "Certifications across DevOps Fundamentals, Python Full Stack Programming, Artificial Intelligence, Data Science, and Web Development.",
    fr: "Certifications en DevOps, Python Full Stack, Intelligence Artificielle, Data Science et Développement Web.",
  },
  "cert.introNote": {
    en: "Five certifications · IBM Developer Network / SLA Institute, E-Max Education, Crescent Infotech, VEI Technologies & NoviTech R&D.",
    fr: "Cinq certifications · IBM Developer Network / SLA Institute, E-Max Education, Crescent Infotech, VEI Technologies & NoviTech R&D.",
  },
  "cert.eyebrow": { en: "Credentials", fr: "Titres & certifications" },
  "cert.h2": { en: "Certifications", fr: "Certifications" },
  "cert.lede": {
    en: "Official certifications and technical credentials earned throughout my engineering journey.",
    fr: "Certifications officielles et titres techniques obtenus au cours de mon parcours d'ingénieur.",
  },
  "cert.certified": { en: "Certified", fr: "Certifié" },
  "cert.brandRole": { en: "DevOps & AWS Cloud Engineer", fr: "Ingénieur DevOps & Cloud AWS" },
  "cert.issuerTBC": { en: "Issuer", fr: "Organisme" },
  "cert.certification": { en: "Certification", fr: "Certification" },
  "cert.verified": { en: "✓ Verified", fr: "✓ Vérifié" },
  "cert.onRequest": { en: "Credential verified", fr: "Justificatif vérifié" },
  "cert.issuedBy": { en: "Issued by", fr: "Délivré par" },
  "cert.year": { en: "Year", fr: "Année" },
  "cert.id": { en: "Credential ID", fr: "N° de justificatif" },
  "cert.tbc": { en: "Verified", fr: "Vérifié" },
  "cert.skills": { en: "Skills", fr: "Compétences" },
  "cert.verify": { en: "Verified Credential ✓", fr: "Justificatif Vérifié ✓" },
  "cert.foot": { en: "Credentials", fr: "Titres" },

  /* ---------------- gallery ---------------- */
  "gallery.eyebrow": { en: "Engineering & Life", fr: "Ingénierie & Vie" },
  "gallery.h2a": { en: "Moments behind", fr: "Moments derrière" },
  "gallery.h2Em": { en: "the terminal", fr: "le terminal" },
  "gallery.lede": {
    en: "Capturing moments from hackathons, cloud labs, team collaborations, and engineering milestones.",
    fr: "Instants capturés lors de hackathons, labs cloud et étapes d'ingénierie.",
  },
  "gallery.alt": {
    en: "A moment behind the terminal",
    fr: "Un moment derrière le terminal",
  },
  "gallery.frames": { en: "Frames", fr: "Images" },
  "gallery.hint": { en: "Scroll to view gallery", fr: "Faites défiler pour voir la galerie" },

  /* ---------------- connect ---------------- */
  "connect.eyebrow": { en: "Let’s Connect", fr: "Restons en contact" },
  "connect.h2a": { en: "Let’s build scalable", fr: "Construisons des systèmes" },
  "connect.h2Em": { en: "systems.", fr: "scalables." },
  "connect.lede": {
    en: "Based in Kanyakumari, Tamil Nadu (open to relocate: Chennai, Bangalore, Coimbatore, UAE). Seeking entry-level DevOps Engineer or AWS Cloud Engineer opportunities.",
    fr: "Basé à Kanyakumari, Tamil Nadu (mobile : Chennai, Bangalore, Coimbatore, Émirats Arabes Unis). Disponible pour des postes d'Ingénieur DevOps ou Cloud AWS.",
  },
  "connect.cta": { en: "Send an Email", fr: "Envoyer un e-mail" },
  "connect.relocate": {
    en: "Kanyakumari, TN · Open to relocate: Chennai, Bangalore, Coimbatore, UAE",
    fr: "Kanyakumari, TN · Mobile : Chennai, Bangalore, Coimbatore, EAU",
  },
  "connect.gmail": { en: "Open in Gmail ↗", fr: "Ouvrir dans Gmail ↗" },
  "connect.copyEmail": { en: "Copy Email", fr: "Copier l'e-mail" },
  "connect.copied": { en: "Copied! ✓", fr: "Copié ! ✓" },
  "connect.resume": { en: "View / Print Resume ↗", fr: "Voir / Imprimer le CV ↗" },
  "connect.formTitle": { en: "Send a Quick Message", fr: "Envoyer un message rapide" },
  "connect.namePh": { en: "Your Name", fr: "Votre nom" },
  "connect.emailPh": { en: "Your Email", fr: "Votre e-mail" },
  "connect.msgPh": { en: "Your Message or Role Details...", fr: "Votre message ou offre de poste..." },
  "connect.send": { en: "Send Message →", fr: "Envoyer →" },
  "connect.sentHint": {
    en: "Email draft triggered — if your mail client didn't open, use Gmail or copy directly:",
    fr: "Brouillon lancé — si votre messagerie ne s'est pas ouverte, utilisez Gmail ou copiez :",
  },
  "connect.copyMsg": { en: "Copy Message", fr: "Copier le message" },
  "connect.msgCopied": { en: "Message Copied! ✓", fr: "Message copié ! ✓" },
  "connect.credit": { en: "Designed & Built for Jeshiko J by", fr: "Conçu & développé pour Jeshiko J par" },
  "connect.top": { en: "Back to top ↑", fr: "Haut de page ↑" },

  /* ---------------- resume (/resume) ---------------- */
  "resume.back": { en: "← Back to portfolio", fr: "← Retour au portfolio" },
  "resume.print": { en: "Print / Save PDF", fr: "Imprimer / PDF" },
  "resume.locationLine": {
    en: "Kanyakumari, Tamil Nadu | Open to relocate: Chennai, Bangalore, Coimbatore, UAE",
    fr: "Kanyakumari, Tamil Nadu | Mobile : Chennai, Bangalore, Coimbatore, EAU",
  },
  "resume.summaryTitle": { en: "Summary", fr: "Profil" },
  "resume.summaryBody": {
    en: "DevOps and AWS Cloud Engineer with 1 year of hands-on experience in cloud deployment, CI/CD automation and containerization using GitHub, Jenkins, Docker and AWS. Built CI/CD pipelines, Dockerized applications, secured AWS EC2 infrastructure (IAM, VPC), and run PM2-managed services on Azure and AWS Linux servers. Skilled in Terraform, Ansible, Kubernetes, Linux, Python, monitoring and troubleshooting. B.E. Computer Science graduate (2025) seeking an entry-level DevOps or Cloud Engineer role.",
    fr: "Ingénieur DevOps & Cloud AWS avec 1 an d'expérience pratique en déploiement cloud, automatisation CI/CD et conteneurisation avec GitHub, Jenkins, Docker et AWS. Conception de pipelines CI/CD, conteneurisation Docker, sécurisation d'infrastructure AWS EC2 (IAM, VPC) et exploitation de services PM2 sur serveurs Linux Azure et AWS. Compétent en Terraform, Ansible, Kubernetes, Linux et Python.",
  },
  "resume.skillsTitle": { en: "Technical Skills", fr: "Compétences Techniques" },
  "resume.expTitle": { en: "Experience", fr: "Expérience" },
  "resume.projTitle": { en: "Projects", fr: "Projets" },
  "resume.eduTitle": { en: "Education", fr: "Formation" },
  "resume.certTitle": { en: "Certifications", fr: "Certifications" },

  /* ---------------- case study (/work/[slug]) ---------------- */
  "case.back": { en: "← Back to projects", fr: "← Retour aux projets" },
  "case.kicker": { en: "Project Architecture", fr: "Architecture du Projet" },
  "case.role": { en: "Role", fr: "Rôle" },
  "case.timeline": { en: "Timeline", fr: "Période" },
  "case.focus": { en: "Focus", fr: "Focus" },
  "case.site": { en: "Live product", fr: "Produit en ligne" },
  "case.repo": { en: "GitHub Repository", fr: "Dépôt GitHub" },
  "case.cover": { en: "COVER", fr: "VISUEL" },
  "case.context": { en: "Context", fr: "Contexte" },
  "case.problem": { en: "The Challenge", fr: "Le défi" },
  "case.process": { en: "Engineering Process", fr: "Démarche d'Ingénierie" },
  "case.decisions": { en: "Architectural Decisions", fr: "Décisions d'Architecture" },
  "case.outcome": { en: "Results & Impact", fr: "Résultats & Impact" },
  "case.reflection": { en: "Key Takeaways", fr: "Ce que j’en retire" },
  "case.all": { en: "← All projects", fr: "← Tous les projets" },
  "case.next": { en: "Next project", fr: "Projet suivant" },

  /* ---------------- lab (/tunnel) ---------------- */
  "lab.back": { en: "← PORTFOLIO", fr: "← PORTFOLIO" },
  "lab.hint": {
    en: "LAB · TUNNEL TYPE — SCROLL TO TRAVEL · MOVE THE MOUSE",
    fr: "LAB · TUNNEL TYPE — FAITES DÉFILER POUR AVANCER · BOUGEZ LA SOURIS",
  },

  /* ---------------- 404 ---------------- */
  "nf.label": { en: "404 — NOT FOUND", fr: "404 — PAGE INTROUVABLE" },
  "nf.h1": { en: "This page went", fr: "Cette page a quitté" },
  "nf.h1Em": { en: "off the grid.", fr: "les radars." },
  "nf.cta": { en: "Back to the portfolio →", fr: "Retour au portfolio →" },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (k) => DICT[k]?.en ?? k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("lang") as Lang | null;
    if (saved === "en" || saved === "fr") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("lang", l);
    } catch {
      /* private mode */
    }
    document.documentElement.lang = l;
  };

  const t = (k: string) => DICT[k]?.[lang] ?? DICT[k]?.en ?? k;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);

export function L<T extends { fr?: Record<string, unknown> }>(
  lang: Lang,
  item: T,
  field: keyof T & string
): string {
  if (lang === "fr" && item.fr && typeof item.fr[field] === "string") {
    return item.fr[field] as string;
  }
  return item[field] as unknown as string;
}
