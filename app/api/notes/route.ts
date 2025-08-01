import { NextResponse } from 'next/server';
import { createCar } from '../../../lib/redis';

export async function POST(request: Request) {
  const body = await request.json();
  const id = await createCar(body);
  return NextResponse.json({ id });
}
