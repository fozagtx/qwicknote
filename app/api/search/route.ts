import { NextResponse } from 'next/server';
import { searchNotes } from '@/lib/redis';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const q = searchParams.get('q') || '';
        if (!q) {
            return NextResponse.json({ notes: [], message: 'No query provided' }, { status: 200 });
        }
        const notes = await searchNotes(q);
        return NextResponse.json({ notes });
    } catch (err: any) {
        console.error('GET /api/search error:', err);
        return NextResponse.json(
            { error: 'Search failed', details: err.message },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { query } = body;
        if (!query || typeof query !== 'string') {
            return NextResponse.json(
                { error: 'Invalid or missing query in request body' },
                { status: 400 }
            );
        }
        const notes = await searchNotes(query);
        return NextResponse.json({ hits: notes });
    } catch (err: any) {
        console.error('POST /api/search error:', err);
        return NextResponse.json(
            { error: 'Search failed', details: err.message },
            { status: 500 }
        );
    }
}