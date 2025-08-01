import { NextResponse } from 'next/server';
import { createIndex } from '../../../lib/redis';

export async function GET(request: Request) {
  await createIndex();
  return NextResponse.json({ message: 'Index created successfully' });
}
