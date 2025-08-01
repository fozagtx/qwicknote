import { Client, Schema, Repository } from 'redis-om';

const client = new Client();

async function connect() {
    if (!client.isOpen()) {
        await client.open(process.env.REDIS_URL);
    }
}

const schema = new Schema(
  'Car',
  {
    make: { type: 'string' },
    model: { type: 'string' },
    image: { type: 'string' },
    description: { type: 'string' },
  },
  {
    dataStructure: 'JSON',
  }
);

export async function createCar(data: any) {
  await connect();

  const repository = new Repository(schema, client);

  const id = await repository.save(data);
  return id;
}

export async function getCar(id: string) {
  await connect();

  const repository = new Repository(schema, client);
  return repository.fetch(id);
}

export async function createIndex() {
    await connect();

    const repository = new Repository(schema, client);
    await repository.createIndex();
}

export async function searchCars(q: string) {
    await connect();

    const repository = new Repository(schema, client);

    const cars = await repository.search()
        .where('make').equals(q)
        .or('model').equals(q)
        .or('description').matches(q)
        .returnAll();

    return cars;
}