import { Client, Schema, Repository } from 'redis-om';

const client = new Client();

async function connect() {
    try {
        if (!client.isOpen()) {
            if (!process.env.REDIS_URL) {
                throw new Error('REDIS_URL environment variable is not set');
            }
            await client.open(process.env.REDIS_URL);
            console.log('Connected to Redis');
        }
    } catch (err) {
        console.error('Failed to connect to Redis:', err);
        throw err;
    }
}

const schema = new Schema(
    'Note',
    {
        name: { type: 'text' },
        link: { type: 'text' },
    },
    {
        dataStructure: 'JSON',
    }
);

interface Note {
    name: string;
    link: string;
}

export async function createNote(data: Note) {
    await connect();
    const repository = new Repository(schema, client);
    try {
        const id = await repository.save(data);
        console.log('Saved note with ID:', id);
        return id;
    } catch (err) {
        console.error('Failed to save note:', err);
        throw err;
    }
}

export async function getNote(id: string) {
    await connect();
    const repository = new Repository(schema, client);
    try {
        const note = await repository.fetch(id);
        console.log('Fetched note:', note);
        return note;
    } catch (err) {
        console.error('Failed to fetch note:', err);
        throw err;
    }
}

export async function createIndex() {
    await connect();
    const repository = new Repository(schema, client);
    try {
        await repository.createIndex();
        console.log('Index created successfully');
    } catch (err: any) {
        if (err.message.includes('Index already exists')) {
            console.log('Index already exists, skipping creation');
        } else {
            console.error('Failed to create index:', err);
            throw err;
        }
    }
}

export async function searchNotes(q: string) {
    if (!q || typeof q !== 'string' || q.trim() === '') {
        console.warn('Empty or invalid search query, returning empty results');
        return [];
    }

    await connect();
    const repository = new Repository(schema, client);
    try {
        await repository.createIndex();
    } catch (e: any) {
        if (!e.message.includes('Index already exists')) {
            console.error('Failed to create index:', e);
        }
    }

    console.log('Searching for:', q);

    try {
        const rawResults = await repository.search()
            .where('name').matches(`*${q.trim()}*`)
            .or('link').matches(`*${q.trim()}*`)
            .returnAll();
        const notes = rawResults.map(({ entityId, name, link }) => ({ id: entityId, name, link }));
        console.log('Search results:', notes);
        return notes;
    } catch (err: any) {
        console.error('Search error:', err);
        if (err.message.includes('Unknown Index name') || err.message.includes('no such index')) {
            console.log('Creating index due to missing index...');
            await repository.createIndex();
            const rawResults = await repository.search()
                .where('name').matches(`*${q.trim()}*`)
                .or('link').matches(`*${q.trim()}*`)
                .returnAll();
            const notes = rawResults.map(({ entityId, name, link }) => ({ id: entityId, name, link }));
            console.log('Search results after index creation:', notes);
            return notes;
        }
        if (err.message.includes("field of type 'string'")) {
            console.log('Dropping and recreating index due to schema mismatch...');
            try {
                await repository.dropIndex();
                console.log('Dropped existing index');
            } catch (e) {
                console.error('Failed to drop index:', e);
            }
            await repository.createIndex();
            console.log('Recreated index');
            const rawResults = await repository.search()
                .where('name').matches(`*${q.trim()}*`)
                .or('link').matches(`*${q.trim()}*`)
                .returnAll();
            const notes = rawResults.map(({ entityId, name, link }) => ({ id: entityId, name, link }));
            console.log('Search results after index recreation:', notes);
            return notes;
        }
        throw err;
    }
}