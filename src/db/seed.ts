import type { Collection, OptionalUnlessRequiredId } from "mongodb";
import { getCollections } from "@/db";
import type { Agent, BlogPost, Contact, Inquiry, Neighborhood, NewsletterSubscriber, Property, Testimonial } from "./schema";
import { seedAgents, seedBlogPosts, seedNeighborhoods, seedProperties, seedTestimonials } from "./seed-data";

type MemoryStore = {
  agents: Agent[];
  properties: Property[];
  inquiries: Inquiry[];
  contacts: Contact[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
  neighborhoods: Neighborhood[];
  newsletter: NewsletterSubscriber[];
};

const memoryStore: MemoryStore = {
  agents: [...seedAgents],
  properties: [...seedProperties],
  inquiries: [],
  contacts: [],
  testimonials: [...seedTestimonials],
  blogPosts: [...seedBlogPosts],
  neighborhoods: [...seedNeighborhoods],
  newsletter: [],
};

let seeding: Promise<void> | null = null;

export function getMemoryStore() {
  return memoryStore;
}

export function createMemoryId(collection: keyof Pick<MemoryStore, "contacts" | "inquiries" | "newsletter">) {
  const maxId = memoryStore[collection].reduce((max, item) => Math.max(max, item.id), 0);
  return maxId + 1;
}

export function ensureSeeded() {
  if (!seeding) {
    seeding = seedInternal().catch((error) => {
      seeding = null;
      throw error;
    });
  }
  return seeding;
}

async function insertIfEmpty<T extends { id: number }>(collection: Collection<T>, docs: T[]) {
  const count = await collection.countDocuments();
  if (count === 0 && docs.length > 0) {
    await collection.insertMany(docs as OptionalUnlessRequiredId<T>[]);
  }
}

async function seedInternal() {
  const collections = await getCollections();
  if (!collections) return;

  await Promise.all([
    collections.agents.createIndex({ id: 1 }, { unique: true }),
    collections.properties.createIndex({ id: 1 }, { unique: true }),
    collections.properties.createIndex({ slug: 1 }, { unique: true }),
    collections.properties.createIndex({ type: 1, status: 1, neighborhood: 1, price: 1 }),
    collections.blogPosts.createIndex({ id: 1 }, { unique: true }),
    collections.blogPosts.createIndex({ slug: 1 }, { unique: true }),
    collections.neighborhoods.createIndex({ id: 1 }, { unique: true }),
    collections.testimonials.createIndex({ id: 1 }, { unique: true }),
    collections.newsletter.createIndex({ email: 1 }, { unique: true }),
  ]);

  await Promise.all([
    insertIfEmpty(collections.agents, seedAgents),
    insertIfEmpty(collections.properties, seedProperties),
    insertIfEmpty(collections.testimonials, seedTestimonials),
    insertIfEmpty(collections.blogPosts, seedBlogPosts),
    insertIfEmpty(collections.neighborhoods, seedNeighborhoods),
  ]);
}
