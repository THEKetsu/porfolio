'use client';
import React from 'react';
import Timeline from '../components/Timeline/Timeline';
import PageTransition from '../components/PageTransition/PageTransition';
import { useLanguage } from '../../contexts/LanguageContext';

export default function CareerClient() {
    const { t } = useLanguage();

    return (
        <PageTransition>
            <section>
                <span className="eyebrow">{t('career.eyebrow')}</span>
                <h1 className="section-title">{t('career.title')}</h1>
                <p className="section-lead">{t('career.lead')}</p>
                <Timeline />
            </section>
        </PageTransition>
    );
}
