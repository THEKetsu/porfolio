'use client';
import React from 'react';
import NavProject from '../components/NavProject/NavProject';
import PageTransition from '../components/PageTransition/PageTransition';
import { useLanguage } from '../../contexts/LanguageContext';

export default function ProjectsClient() {
    const { t } = useLanguage();

    return (
        <PageTransition>
            <section>
                <span className="eyebrow">{t('projects.eyebrow')}</span>
                <h1 className="section-title">{t('projects.title')}</h1>
                <p className="section-lead">{t('projects.lead')}</p>
                <NavProject />
            </section>
        </PageTransition>
    );
}
