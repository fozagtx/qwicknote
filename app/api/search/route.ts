import { NextResponse } from 'next/server';
import { searchCars } from '../../lib/redis';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const cars = await searchCars(q);
  return NextResponse.json({ cars });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { query } = body;
  const cars = await searchCars(query);
  return NextResponse.json({ hits: cars });
}
