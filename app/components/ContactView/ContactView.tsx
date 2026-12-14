'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiMapPin, FiArrowUpRight, FiSend } from 'react-icons/fi';
import styles from './Contact.module.css';
import PageTransition from '../PageTransition/PageTransition';
import { useLanguage } from '../../../contexts/LanguageContext';

const EMAIL = 'bender.quent@outlook.fr';

export default function ContactView() {
    const { t } = useLanguage();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio — ${name}`);
        const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    };

    const channels = [
        { icon: <FiMail />, label: t('contact.email'), value: EMAIL, href: `mailto:${EMAIL}` },
        { icon: <FiLinkedin />, label: t('contact.linkedin'), value: 'quentin-bender', href: 'https://www.linkedin.com/in/quentin-bender-8252241b8', external: true },
        { icon: <FiGithub />, label: 'GitHub', value: 'quentinbender', href: 'https://github.com/quentinbender', external: true },
    ];

    return (
        <PageTransition>
            <section className={styles.wrapper}>
                <div className={styles.intro}>
                    <span className="eyebrow">{t('contact.eyebrow')}</span>
                    <h1 className="section-title">{t('contact.title')}</h1>
                    <p className={styles.lead}>{t('contact.lead')}</p>

                    <div className={styles.channels}>
                        {channels.map((c, i) => (
                            <motion.a
                                key={c.label}
                                href={c.href}
                                className={`card ${styles.channel}`}
                                target={c.external ? '_blank' : undefined}
                                rel={c.external ? 'noopener noreferrer' : undefined}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                            >
                                <span className={styles.channelIcon}>{c.icon}</span>
                                <span className={styles.channelText}>
                                    <span className={styles.channelLabel}>{c.label}</span>
                                    <span className={styles.channelValue}>{c.value}</span>
                                </span>
                                <FiArrowUpRight className={styles.channelArrow} />
                            </motion.a>
                        ))}
                        <div className={styles.location}>
                            <FiMapPin />
                            <span>{t('contact.locationValue')}</span>
                        </div>
                    </div>
                </div>

                <motion.form
                    onSubmit={handleSubmit}
                    className={`card ${styles.form}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    <h2 className={styles.formTitle}>{t('contact.form.title')}</h2>

                    <label className={styles.field}>
                        <span>{t('contact.form.name')}</span>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
                    </label>

                    <label className={styles.field}>
                        <span>{t('contact.form.email')}</span>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
                    </label>

                    <label className={styles.field}>
                        <span>{t('contact.form.message')}</span>
                        <textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
                    </label>

                    <button type="submit" className={`btn-primary ${styles.submit}`}>
                        <FiSend /> {t('contact.form.submit')}
                    </button>
                    <p className={styles.hint}>{t('contact.form.hint')}</p>
                </motion.form>
            </section>
        </PageTransition>
    );
}
