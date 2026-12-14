"use client";

/*
 * LET'S CONNECT — multi-option email & contact section
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, EASE, prefersReducedMotion } from "@/lib/gsap";
import Button from "@/components/ui/Button";
import styles from "./Connect.module.css";
import { useLang } from "@/lib/i18n";
import { PERSON, assetUrl } from "@/lib/site";

/* Official brand marks */
const MARKS: Record<string, ReactNode> = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
    </svg>
  ),
};

const EMAIL_ADDRESS = PERSON.email;

const SOCIALS = [
  { name: "LinkedIn", mark: "linkedin", href: PERSON.sameAs[0] },
  { name: "GitHub", mark: "github", href: PERSON.sameAs[1] },
  { name: PERSON.phone, mark: "phone", href: `tel:${PERSON.phone}` },
  { name: "Direct Mail", glyph: "@", href: `mailto:${EMAIL_ADDRESS}?subject=Project%20Inquiry%20-%20Jeshiko%20J` },
] as const;

export default function Connect() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const [msgCopied, setMsgCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const formattedSubject = `Portfolio Message from ${name || "Visitor"}`;
  const formattedBody = `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`;

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(`To: ${EMAIL_ADDRESS}\nSubject: ${formattedSubject}\n\n${formattedBody}`);
    setMsgCopied(true);
    setTimeout(() => setMsgCopied(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(formattedBody)}`;
  };

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.head} > *`, {
        y: 36,
        autoAlpha: 0,
        duration: 0.9,
        ease: EASE.outExpo,
        stagger: 0.09,
        immediateRender: false,
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
      gsap.from(`.${styles.socials} > *`, {
        y: 26,
        autoAlpha: 0,
        duration: 0.8,
        ease: EASE.outExpo,
        stagger: 0.07,
        immediateRender: false,
        scrollTrigger: { trigger: `.${styles.socials}`, start: "top 88%" },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.connect} id="contact" ref={root}>
      <div className={styles.head}>
        <p className={styles.eyebrow}>
          <span>07</span> {t("connect.eyebrow")}
        </p>
        <h2 className={styles.h2}>
          {t("connect.h2a")}{" "}
          <em className={styles.serif}>{t("connect.h2Em")}</em>
        </h2>
        <p className={styles.lede}>{t("connect.lede")}</p>
        <p className={styles.relocatePill}>{t("connect.relocate")}</p>

        {/* Email & resume options row */}
        <div className={styles.ctaGroup}>
          <Button href={`mailto:${EMAIL_ADDRESS}?subject=Inquiry%20for%20Jeshiko%20J`} variant="primary" arrow>
            {t("connect.cta")}
          </Button>

          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=Inquiry%20for%20Jeshiko%20J`}
            target="_blank"
            rel="noreferrer"
            className={styles.webMailBtn}
          >
            {t("connect.gmail")}
          </a>

          <button type="button" onClick={handleCopyEmail} className={styles.copyBtn}>
            {copied ? t("connect.copied") : t("connect.copyEmail")}
          </button>

          <a href={assetUrl("/resume")} className={styles.webMailBtn}>
            {t("connect.resume")}
          </a>
        </div>
      </div>

      {/* Interactive Quick Message Form */}
      <form className={styles.contactForm} onSubmit={handleFormSubmit}>
        <h3 className={styles.formTitle}>{t("connect.formTitle")}</h3>
        <div className={styles.formGrid}>
          <input
            type="text"
            placeholder={t("connect.namePh")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={styles.input}
          />
          <input
            type="email"
            placeholder={t("connect.emailPh")}
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            required
            className={styles.input}
          />
        </div>
        <textarea
          placeholder={t("connect.msgPh")}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          className={styles.textarea}
        />
        <button type="submit" className={styles.sendBtn}>
          {t("connect.send")}
        </button>

        {submitted && (
          <div className={styles.formFallback} role="status">
            <span>{t("connect.sentHint")}</span>
            <div className={styles.fallbackActions}>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(formattedBody)}`}
                target="_blank"
                rel="noreferrer"
                className={styles.fallbackLink}
              >
                {t("connect.gmail")}
              </a>
              <button type="button" onClick={handleCopyMessage} className={styles.fallbackLink}>
                {msgCopied ? t("connect.msgCopied") : t("connect.copyMsg")}
              </button>
            </div>
          </div>
        )}
      </form>

      {/* social cards */}
      <div className={styles.socials}>
        {SOCIALS.map((s) => (
          <a
            key={s.name}
            href={s.href}
            className={styles.social}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noreferrer" : undefined}
          >
            <span className={styles.glyph}>
              {"mark" in s ? MARKS[s.mark] : s.glyph}
            </span>
            <span className={styles.roll}>
              <span>{s.name}</span>
              <span aria-hidden="true">{s.name}</span>
            </span>
            <span className={styles.arrow}>↗</span>
          </a>
        ))}
      </div>

      <footer className={styles.footer}>
        <span>
          {t("connect.credit")} <b>Jeshiko J</b>
        </span>
        <a href="#home" className={styles.top}>
          {t("connect.top")}
        </a>
        <span>© 2026 Jeshiko J. All rights reserved.</span>
      </footer>
    </section>
  );
}
