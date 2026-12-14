import React from 'react';
import ProjectsClient from './ProjectsClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Mes Projets",
  description: "Découvrez mes projets en développement web, cybersécurité, automatisation avec N8n et solutions IA. Portfolio de réalisations techniques.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Mes Projets - Quentin BENDER",
    description: "Découvrez mes projets en développement web, cybersécurité, automatisation avec N8n et solutions IA.",
    url: "https://quentinbender.github.io/porfolio/projects",
    type: "website",
  },
};

export default function Project() {
    return <ProjectsClient />;
}
