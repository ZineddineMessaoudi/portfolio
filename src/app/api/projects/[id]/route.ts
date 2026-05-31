import { type NextRequest, NextResponse } from 'next/server';
import { getProjectById } from '@/services/projectService';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const project = await getProjectById(id).catch(() => null);
  if (!project) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(
    { project },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } },
  );
}
