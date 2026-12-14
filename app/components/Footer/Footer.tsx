'use client';
import React from 'react';
import { FiMail, FiLinkedin, FiGithub, FiArrowUp } from 'react-icons/fi';
import styles from './Footer.module.css';
import { useLanguage } from '../../../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { href: 'mailto:bender.quent@outlook.fr', label: 'Email', icon: <FiMail /> },
    { href: 'https://www.linkedin.com/in/quentin-bender-8252241b8', label: 'LinkedIn', icon: <FiLinkedin />, external: true },
    { href: 'https://github.com/quentinbender', label: 'GitHub', icon: <FiGithub />, external: true },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copyright}>
          © {currentYear} Quentin Bender <span className={styles.sep}>·</span> {t('footer.availability')}
        </p>

        <div className={styles.actions}>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={styles.iconLink}
              aria-label={l.label}
              title={l.label}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
            >
              {l.icon}
            </a>
          ))}
          <span className={styles.divider} aria-hidden />
          <button
            onClick={scrollToTop}
            className={styles.iconLink}
            aria-label={t('footer.backToTop') || 'Back to top'}
            title={t('footer.backToTop') || 'Back to top'}
          >
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
