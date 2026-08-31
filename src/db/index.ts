import { MongoClient, type Collection, type Db } from "mongodb";
import type {
  Agent,
  BlogPost,
  Contact,
  Inquiry,
  Neighborhood,
  NewsletterSubscriber,
  Property,
  Testimonial,
} from "./schema";

const uri = process.env.MONGODB_URI || (process.env.DATABASE_URL?.startsWith("mongodb") ? process.env.DATABASE_URL : "");
const dbName = process.env.MONGODB_DB || "property_vision";
const timeoutMs = Number(process.env.MONGODB_TIMEOUT_MS || 800);

const globalForMongo = globalThis as typeof globalThis & {
  __propertyVisionMongoClientPromise?: Promise<MongoClient>;
  __propertyVisionMongoUnavailableReason?: string;
};

function getClientPromise() {
  if (!uri) return null;
  if (!globalForMongo.__propertyVisionMongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: timeoutMs,
      connectTimeoutMS: timeoutMs,
    });
    globalForMongo.__propertyVisionMongoClientPromise = client.connect();
  }
  return globalForMongo.__propertyVisionMongoClientPromise;
}

export async function getMongoDb(): Promise<Db | null> {
  if (!uri) {
    globalForMongo.__propertyVisionMongoUnavailableReason = "MONGODB_URI is not configured; using seeded in-memory fallback.";
    return null;
  }

  if (globalForMongo.__propertyVisionMongoUnavailableReason) {
    return null;
  }

  try {
    const clientPromise = getClientPromise();
    if (!clientPromise) return null;
    const client = await clientPromise;
    const database = client.db(dbName);
    await database.command({ ping: 1 });
    return database;
  } catch (error) {
    globalForMongo.__propertyVisionMongoUnavailableReason =
      error instanceof Error ? error.message : "MongoDB connection failed; using fallback data.";
    return null;
  }
}

export type MongoCollections = {
  agents: Collection<Agent>;
  properties: Collection<Property>;
  inquiries: Collection<Inquiry>;
  contacts: Collection<Contact>;
  testimonials: Collection<Testimonial>;
  blogPosts: Collection<BlogPost>;
  neighborhoods: Collection<Neighborhood>;
  newsletter: Collection<NewsletterSubscriber>;
};

export async function getCollections(): Promise<MongoCollections | null> {
  const database = await getMongoDb();
  if (!database) return null;

  return {
    agents: database.collection<Agent>("agents"),
    properties: database.collection<Property>("properties"),
    inquiries: database.collection<Inquiry>("inquiries"),
    contacts: database.collection<Contact>("contacts"),
    testimonials: database.collection<Testimonial>("testimonials"),
    blogPosts: database.collection<BlogPost>("blogPosts"),
    neighborhoods: database.collection<Neighborhood>("neighborhoods"),
    newsletter: database.collection<NewsletterSubscriber>("newsletter"),
  };
}

export function stripMongoId<T>(doc: T & { _id?: unknown }): T {
  const { _id: _ignored, ...rest } = doc;
  return rest as T;
}

export async function getMongoHealth() {
  const connected = Boolean(await getMongoDb());
  return {
    connected,
    database: "mongodb",
    databaseName: dbName,
    mode: connected ? "mongodb" : "seeded-fallback",
    reason: globalForMongo.__propertyVisionMongoUnavailableReason ?? null,
  };
}
