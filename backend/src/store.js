import { MongoClient } from 'mongodb';


const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const MONGO_DB_NAME = process.env.MONGO_DB_NAME || 'talrn';

let client;
let db;
let developersCollection;

async function connect() {
  if (developersCollection) return;
  client = new MongoClient(MONGO_URI, { maxPoolSize: 10 });
  await client.connect();
  db = client.db(MONGO_DB_NAME);
  developersCollection = db.collection('developers');
  await developersCollection.createIndex({ name: 1 });
}

export async function loadDevelopers({ role, tech } = {}) {
  await connect();
  const filter = {};

  if (role) {
    filter.role = role.toLowerCase();
  }

  if (tech) {
    // match any techStack item containing the provided term (case-insensitive)
    filter.techStack = { $elemMatch: { $regex: tech, $options: 'i' } };
  }

  const docs = await developersCollection.find(filter).sort({ createdAt: -1 }).toArray();
  return docs.map((doc) => ({
    id: doc._id.toString(),
    name: doc.name,
    role: doc.role,
    experience: doc.experience,
    techStack: doc.techStack,
    createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : doc.createdAt
  }));
}

export async function saveDeveloper(payload) {
  await connect();

  const techStack = Array.isArray(payload.techStack)
    ? payload.techStack
    : String(payload.techStack)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const doc = {
    name: String(payload.name).trim(),
    role: String(payload.role).trim(),
    experience: Number(payload.experience),
    techStack,
    createdAt: new Date()
  };

  const result = await developersCollection.insertOne(doc);

  return {
    id: result.insertedId.toString(),
    name: doc.name,
    role: doc.role,
    experience: doc.experience,
    techStack: doc.techStack,
    createdAt: doc.createdAt.toISOString()
  };
}

export async function developerExistsByName(name) {
  await connect();
  const doc = await developersCollection.findOne({ name: { $regex: `^${name}$`, $options: 'i' } });
  return !!doc;
}
