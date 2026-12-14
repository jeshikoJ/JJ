"use client";

import Link from "next/link";
import { PERSON } from "@/lib/site";
import { PROJECTS } from "@/content/projects";
import { ROLES } from "@/content/experience";
import { CERTS } from "@/content/certifications";
import { useLang, L } from "@/lib/i18n";
import LanguageToggle from "@/components/layout/LanguageToggle";
import styles from "./resume.module.css";

const SKILL_GROUPS = [
  {
    label: "Cloud (AWS / Azure)",
    items:
      "Amazon Web Services (AWS): EC2, S3, VPC, IAM, Lambda, RDS, ECS, EKS, CloudFormation, CloudWatch, Security Groups, Load Balancer, Azure Linux VMs, Azure NSG",
  },
  {
    label: "CI/CD & Version Control",
    items:
      "Continuous Integration / Continuous Delivery (CI/CD), Jenkins, Jenkinsfile, GitHub Actions, GitHub, Git, GitHub Webhooks, Deployment Automation",
  },
  {
    label: "Containers & IaC",
    items:
      "Containerization, Docker, Docker Compose, Kubernetes, Infrastructure as Code (IaC), Terraform, CloudFormation, Ansible",
  },
  {
    label: "Monitoring & Automation",
    items:
      "Prometheus, Grafana, AWS CloudWatch, PM2, Logging, Observability, Automation, Troubleshooting",
  },
  {
    label: "Servers & Security",
    items:
      "Linux (Ubuntu) administration, Apache/Nginx reverse proxy, SSL/TLS, Let's Encrypt / HTTPS, UFW firewall, IP allow-listing, RBAC, Cloud Security, Xvfb / noVNC",
  },
  {
    label: "Programming",
    items: "Python, Node.js, Bash/Shell, YAML, HTML, CSS; Django, Flask, MongoDB",
  },
];

export default function ResumeView() {
  const { t, lang } = useLang();

  return (
    <main className={styles.page}>
      <div className={`${styles.bar} ${styles.noPrint}`}>
        <Link href="/" className={styles.back}>
          {t("resume.back")}
        </Link>
        <div className={styles.barRight}>
          <button
            type="button"
            onClick={() => window.print()}
            className={styles.printBtn}
          >
            {t("resume.print")}
          </button>
          <LanguageToggle />
        </div>
      </div>

      <article className={styles.sheet}>
        <header className={styles.head}>
          <h1 className={styles.name}>{PERSON.name}</h1>
          <p className={styles.role}>{PERSON.jobTitle}</p>
          <p className={styles.loc}>{t("resume.locationLine")}</p>
          <p className={styles.links}>
            <a href={`tel:${PERSON.phone}`}>{PERSON.phone}</a>
            <span>·</span>
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            <span>·</span>
            <a href={PERSON.sameAs[0]} target="_blank" rel="noreferrer">
              linkedin.com/in/jeshiko-j
            </a>
            <span>·</span>
            <a href={PERSON.sameAs[1]} target="_blank" rel="noreferrer">
              github.com/jeshikoJ
            </a>
            <span>·</span>
            <a href={PERSON.sameAs[2]} target="_blank" rel="noreferrer">
              jeshikoj.github.io/JJ
            </a>
          </p>
        </header>

        <section className={styles.sec}>
          <h2>{t("resume.summaryTitle")}</h2>
          <p className={styles.summary}>{t("resume.summaryBody")}</p>
        </section>

        <section className={styles.sec}>
          <h2>{t("resume.skillsTitle")}</h2>
          <dl className={styles.skills}>
            {SKILL_GROUPS.map((g) => (
              <div key={g.label} className={styles.skillRow}>
                <dt>{g.label}:</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.sec}>
          <h2>{t("resume.expTitle")}</h2>
          <div className={styles.entries}>
            {ROLES.map((r) => (
              <div key={r.company} className={styles.entry}>
                <div className={styles.entryTop}>
                  <strong>
                    {L(lang, r, "role")}, {r.company}
                  </strong>
                  <span>{r.period}</span>
                </div>
                <ul>
                  {(lang === "fr" && r.fr?.achievements
                    ? r.fr.achievements
                    : r.achievements
                  ).map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.sec}>
          <h2>{t("resume.projTitle")}</h2>
          <div className={styles.entries}>
            {PROJECTS.map((p) => (
              <div key={p.slug} className={styles.entry}>
                <div className={styles.entryTop}>
                  <strong>
                    <Link href={`/work/${p.slug}`} className={styles.projLink}>
                      {L(lang, p, "title")}
                    </Link>{" "}
                    <span className={styles.projTags}>
                      | {(p.fr && lang === "fr" ? p.fr.tags ?? p.tags : p.tags).join(", ")}
                    </span>
                  </strong>
                  <span>{p.year}</span>
                </div>
                <p className={styles.projLine}>{L(lang, p, "oneLiner")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.sec}>
          <h2>{t("resume.eduTitle")}</h2>
          <div className={styles.entryTop}>
            <strong>
              B.E. in Computer Science &amp; Engineering, Bethlahem Institute of Engineering
            </strong>
            <span>Graduated May 2025</span>
          </div>
          <p className={styles.coursework}>
            Coursework: Cloud Computing, Linux Administration, Database Systems, Software Engineering
          </p>
        </section>

        <section className={styles.sec}>
          <h2>{t("resume.certTitle")}</h2>
          <p className={styles.certLine}>
            {CERTS.map((c) => `${L(lang, c, "title")} – ${c.issuer}${c.credentialId?.includes("%") ? ` (${c.credentialId})` : ""}`).join(" | ")}
          </p>
        </section>
      </article>
    </main>
  );
}
