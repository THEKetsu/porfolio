'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Timeline.module.css';
import { useLanguage } from '../../../contexts/LanguageContext';

interface TimelineEvent {
    dateKey: string;
    titleKey: string;
    companyKey: string;
    descriptionKey: string;
    logo: string;
    current?: boolean;
}

const prefix = process.env.NODE_ENV === 'production' ? '/porfolio' : '';

const timelineEvents: TimelineEvent[] = [
    {
        dateKey: 'timeline.cdi.date',
        titleKey: 'timeline.cdi.title',
        companyKey: 'timeline.cdi.company',
        descriptionKey: 'timeline.cdi.description',
        logo: `${prefix}/thales.svg`,
        current: true,
    },
    {
        dateKey: 'timeline.po.date',
        titleKey: 'timeline.po.title',
        companyKey: 'timeline.po.company',
        descriptionKey: 'timeline.po.description',
        logo: `${prefix}/thales.svg`
    },
    {
        dateKey: 'timeline.apprenti.date',
        titleKey: 'timeline.apprenti.title',
        companyKey: 'timeline.apprenti.company',
        descriptionKey: 'timeline.apprenti.description',
        logo: `${prefix}/thales.svg`
    },
    {
        dateKey: 'timeline.stage.date',
        titleKey: 'timeline.stage.title',
        companyKey: 'timeline.stage.company',
        descriptionKey: 'timeline.stage.description',
        logo: `${prefix}/thales.svg`
    },
];

/** Splits "Sentence. Sentence. Technologies: A, B" into bullet points + tech tags. */
function parseDescription(text: string) {
    const [body, tech = ''] = text.split(/Technologies\s*:/i);
    const points = body
        .split(/\.\s+/)
        .map((p) => p.trim().replace(/\.$/, ''))
        .filter(Boolean);
    const technologies = tech
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean);
    return { points, technologies };
}

export default function Timeline() {
    const { t } = useLanguage();

    return (
        <ol className={styles.timeline}>
            {timelineEvents.map((event, index) => {
                const { points, technologies } = parseDescription(t(event.descriptionKey));
                return (
                    <motion.li
                        key={event.titleKey}
                        className={styles.item}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className={styles.meta}>
                            <span className={styles.date}>{t(event.dateKey)}</span>
                            {event.current && <span className={styles.badge}>{t('career.current')}</span>}
                        </div>

                        <span className={`${styles.dot} ${event.current ? styles.dotCurrent : ''}`} aria-hidden />

                        <article className={`card ${styles.card}`}>
                            <header className={styles.header}>
                                <div className={styles.logo}>
                                    <Image src={event.logo} alt="" width={40} height={40} />
                                </div>
                                <div>
                                    <h3 className={styles.title}>{t(event.titleKey)}</h3>
                                    <p className={styles.company}>{t(event.companyKey)}</p>
                                </div>
                            </header>
                            <ul className={styles.points}>
                                {points.map((p) => (
                                    <li key={p}>{p}</li>
                                ))}
                            </ul>
                            {technologies.length > 0 && (
                                <div className={styles.tags}>
                                    {technologies.map((tech) => (
                                        <span key={tech} className="tag">{tech}</span>
                                    ))}
                                </div>
                            )}
                        </article>
                    </motion.li>
                );
            })}
        </ol>
    );
}
