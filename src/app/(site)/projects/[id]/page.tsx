import type { Metadata } from 'next';
import { getProjectById } from '@/services/projectService';
import { ProjectDetail } from '@/components/ProjectDetail';

type Params = Promise<{ id: string }>;

// Le metadata reste serveur (pour le SEO du title/description).
// Le rendu du contenu lui passe par le client → ProjectDetail fetch via API
// et cache dans Zustand.
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectById(id).catch(() => null);
  if (!project) return {};
  return { title: project.title, description: project.excerpt };
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  return <ProjectDetail id={id} />;
}
