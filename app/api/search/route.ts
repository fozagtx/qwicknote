import { NextResponse } from 'next/server';
import { searchNotes } from '@/lib/redis';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const notes = await searchNotes(q);
  return NextResponse.json({ notes });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { query } = body;
  const notes = await searchNotes(query);
  return NextResponse.json({ hits: notes });
}
