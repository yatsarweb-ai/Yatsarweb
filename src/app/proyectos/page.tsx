import type { Metadata } from 'next';
import ProjectsPage from '@/components/projects-page';

export const metadata: Metadata = {
  title: 'Proyectos | YATSAR',
  description:
    'Conocé los proyectos de YATSAR. Diseño y desarrollo de experiencias digitales con identidad propia.',
};

export default function Page() {
  return <ProjectsPage />;
}
