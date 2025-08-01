import { NextResponse } from 'next/server';
import { createNote } from '@/lib/redis';

export async function POST(request: Request) {
  const body = await request.json();
  const id = await createNote(body);
  return NextResponse.json({ id });
}
