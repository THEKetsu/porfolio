'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiShield, FiCpu, FiActivity } from 'react-icons/fi';
import styles from './Home.module.css';
import PageTransition from './components/PageTransition/PageTransition';
import { useLanguage } from '../contexts/LanguageContext';

const STACK = ['Python', 'GitLab CI', 'Kubernetes', 'Docker', 'Azure', 'Ansible', 'Datadog', 'MQTT', 'Rust', 'RAG / LLM'];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Home() {
  const { t } = useLanguage();
  const yearsAtThales = Math.max(1, new Date().getFullYear() - 2023);

  const stats = [
    { value: `${yearsAtThales}+`, label: t('home.stats.years') },
    { value: '28', label: t('home.stats.sites') },
    { value: '4', label: t('home.stats.roles') },
  ];

  const expertise = [
    { icon: <FiShield />, title: t('home.expertise.devsecops.title'), text: t('home.expertise.devsecops.text') },
    { icon: <FiCpu />, title: t('home.expertise.ai.title'), text: t('home.expertise.ai.text') },
    { icon: <FiActivity />, title: t('home.expertise.obs.title'), text: t('home.expertise.obs.text') },
  ];

  return (
    <PageTransition>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <motion.span className={styles.status} variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <span className={styles.pulse} aria-hidden />
            {t('home.status')}
          </motion.span>

          <motion.h1 className={styles.name} variants={fadeUp} initial="hidden" animate="show" custom={1}>
            {t('home.name')}
            <span className={`${styles.role} gradient-text`}>{t('home.title')}</span>
          </motion.h1>

          <motion.p className={styles.headline} variants={fadeUp} initial="hidden" animate="show" custom={2}>
            {t('home.headline')} {t('home.description2')}
          </motion.p>

          <motion.div className={styles.ctas} variants={fadeUp} initial="hidden" animate="show" custom={3}>
            <Link href="/contact" className="btn-primary">
              {t('home.contact')} <FiArrowRight />
            </Link>
            <Link href="/career" className="btn-secondary">
              {t('home.career')}
            </Link>
          </motion.div>
        </div>

        <motion.div
          className={styles.terminal}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        >
          <div className={styles.terminalBar}>
            <span /><span /><span />
            <em>profile.yaml</em>
          </div>
          <pre className={styles.terminalBody}>
            <span className={styles.prompt}>$</span>{' cat profile.yaml\n'}
            <span className={styles.key}>name</span>{': Quentin Bender\n'}
            <span className={styles.key}>role</span>{': '}<span className={styles.str}>DevSecOps Engineer</span>{'\n'}
            <span className={styles.key}>company</span>{': Thales\n'}
            <span className={styles.key}>focus</span>{':\n'}
            {'  - ci/cd security\n'}
            {'  - ai tooling '}<span className={styles.comment}># RAG, assistants</span>{'\n'}
            {'  - observability\n'}
            <span className={styles.key}>stack</span>{': [python, gitlab-ci, k8s, azure, ansible]\n'}
            <span className={styles.key}>pipeline</span>{': '}<span className={styles.ok}>✔ passed</span>{'\n'}
            <span className={styles.prompt}>$</span>{' '}<span className={styles.cursor}>▍</span>
          </pre>
        </motion.div>
      </section>

      <motion.section
        className={styles.stats}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {stats.map((s, i) => (
          <motion.div key={s.label} className={styles.stat} variants={fadeUp} custom={i}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </motion.div>
        ))}
      </motion.section>

      <section className={styles.section}>
        <span className="eyebrow">{t('home.expertise.eyebrow')}</span>
        <h2 className="section-title">{t('home.expertise.title')}</h2>
        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {expertise.map((e, i) => (
            <motion.article key={e.title} className={`card ${styles.feature}`} variants={fadeUp} custom={i}>
              <span className={styles.featureIcon}>{e.icon}</span>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className={styles.stack}>
          <span className={styles.stackTitle}>{t('home.stack.title')}</span>
          <div className={styles.stackList}>
            {STACK.map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
