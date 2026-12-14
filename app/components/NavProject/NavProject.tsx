'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiShield } from 'react-icons/fi';
import styles from './NavProject.module.css';
import { useLanguage } from '../../../contexts/LanguageContext';

interface Project {
    id: number;
    title: string;
    descriptionKey: string;
    image?: string;
    technologies: string[];
}

const prefix = process.env.NODE_ENV === 'production' ? '/porfolio' : '';

const projects: Project[] = [
    {
        id: 1,
        title: 'Strategy RCT',
        descriptionKey: 'projects.rct.description',
        image: `${prefix}/rct.svg`,
        technologies: ['React', 'TypeScript']
    },
    {
        id: 2,
        title: 'BIFROST',
        descriptionKey: 'projects.bifrost.description',
        technologies: ['React', 'TypeScript']
    },
    {
        id: 3,
        title: 'SEAOPS',
        descriptionKey: 'projects.seaops.description',
        image: `${prefix}/marine.svg`,
        technologies: ['React', 'TypeScript']
    },
];

const NavProject = () => {
    const { t } = useLanguage();

    return (
        <div className={styles.grid}>
            {projects.map((project, index) => (
                <motion.article
                    key={project.id}
                    className={`card ${styles.card}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className={styles.media}>
                        {project.image ? (
                            <Image
                                src={project.image}
                                alt={project.title}
                                width={456}
                                height={962}
                                className={styles.image}
                            />
                        ) : (
                            <div className={styles.cover} aria-hidden>
                                <FiShield />
                            </div>
                        )}
                        <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <div className={styles.body}>
                        <h3 className={styles.title}>{project.title}</h3>
                        <p className={styles.description}>{t(project.descriptionKey)}</p>
                        <div className={styles.tags}>
                            {project.technologies.map((tech) => (
                                <span key={tech} className="tag">{tech}</span>
                            ))}
                        </div>
                    </div>
                </motion.article>
            ))}
        </div>
    );
};

export default NavProject;
