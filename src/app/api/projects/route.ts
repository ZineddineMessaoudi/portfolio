import { type NextRequest, NextResponse } from 'next/server';
import { getProjects } from '@/services/projectService';

export async function GET(request: NextRequest) {
  const q = new URL(request.url).searchParams.get('q') ?? undefined;
  try {
    const data = await getProjects('fr', q);
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch (err) {
    console.error('GET /api/projects:', err);
    return NextResponse.json({ projects: [], error: 'Strapi unreachable' }, { status: 502 });
  }
}
