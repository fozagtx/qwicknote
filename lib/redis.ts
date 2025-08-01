import { Client, Schema, Repository } from 'redis-om';

const client = new Client();

async function connect() {
    if (!client.isOpen()) {
        await client.open(process.env.REDIS_URL);
    }
}

const schema = new Schema(
  'Note',
  {
    title: { type: 'string' },
    type: { type: 'string' },
    link: { type: 'string' },
    image: { type: 'string' },
  },
  {
    dataStructure: 'JSON',
  }
);

export async function createNote(data: any) {
  await connect();

  const repository = new Repository(schema, client);

  const id = await repository.save(data);
  return id;
}

export async function getNote(id: string) {
  await connect();

  const repository = new Repository(schema, client);
  return repository.fetch(id);
}

export async function createIndex() {
    await connect();

    const repository = new Repository(schema, client);
    await repository.createIndex();
}

export async function searchNotes(q: string) {
    await connect();

    const repository = new Repository(schema, client);

    try {
        const notes = await repository.search()
            .where('title').equals(q)
            .or('type').equals(q)
            .or('link').matches(q)
            .returnAll();
        return notes;
    } catch (err: any) {
        // If the index does not exist (or is outdated), recreate it and retry once
        if (err?.message?.includes('Unknown Index name') || err?.message?.includes('no such index')) {
            await repository.createIndex();
            const notes = await repository.search()
                .where('title').equals(q)
                .or('type').equals(q)
                .or('link').matches(q)
                .returnAll();
            return notes;
        }
        throw err;
    }
}