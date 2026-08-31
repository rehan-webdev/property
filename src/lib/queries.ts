import type { Filter } from "mongodb";
import { getCollections, stripMongoId } from "@/db";
import type { Agent, BlogPost, Neighborhood, Property, Testimonial } from "@/db/schema";
import { ensureSeeded, getMemoryStore } from "@/db/seed";

export type PropertyFilters = {
  q?: string;
  type?: string;
  status?: string;
  neighborhood?: string;
  minPrice?: string;
  maxPrice?: string;
  beds?: string;
};

function toNumber(value?: string) {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
}

function clean(value?: string) {
  return value?.trim();
}

function searchText(property: Property) {
  return `${property.title} ${property.titleUrdu} ${property.neighborhood} ${property.address} ${property.type} ${property.status}`.toLowerCase();
}

function matchesProperty(property: Property, filters: PropertyFilters) {
  const q = clean(filters.q)?.toLowerCase();
  const minPrice = toNumber(filters.minPrice);
  const maxPrice = toNumber(filters.maxPrice);
  const beds = toNumber(filters.beds);

  if (filters.type && filters.type !== "all" && property.type !== filters.type) return false;
  if (filters.status && filters.status !== "all" && property.status !== filters.status) return false;
  if (filters.neighborhood && filters.neighborhood !== "all" && property.neighborhood !== filters.neighborhood) return false;
  if (minPrice !== null && property.price < minPrice) return false;
  if (maxPrice !== null && property.price > maxPrice) return false;
  if (beds !== null && (property.bedrooms === null || property.bedrooms < beds)) return false;
  if (q && !searchText(property).includes(q)) return false;
  return true;
}

function sortProperties(listings: Property[]) {
  return [...listings].sort((a, b) => {
    if (a.featured !== b.featured) return Number(b.featured) - Number(a.featured);
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

function buildMongoFilter(filters: PropertyFilters) {
  const query: Filter<Property> = {};
  const q = clean(filters.q);
  const minPrice = toNumber(filters.minPrice);
  const maxPrice = toNumber(filters.maxPrice);
  const beds = toNumber(filters.beds);

  if (filters.type && filters.type !== "all") query.type = filters.type as Property["type"];
  if (filters.status && filters.status !== "all") query.status = filters.status as Property["status"];
  if (filters.neighborhood && filters.neighborhood !== "all") query.neighborhood = filters.neighborhood;
  if (minPrice !== null || maxPrice !== null) {
    query.price = {
      ...(minPrice !== null ? { $gte: minPrice } : {}),
      ...(maxPrice !== null ? { $lte: maxPrice } : {}),
    };
  }
  if (beds !== null) query.bedrooms = { $gte: beds };
  if (q) {
    query.$or = [
      { title: { $regex: q, $options: "i" } },
      { titleUrdu: { $regex: q, $options: "i" } },
      { neighborhood: { $regex: q, $options: "i" } },
      { address: { $regex: q, $options: "i" } },
      { type: { $regex: q, $options: "i" } },
    ];
  }
  return query;
}

export async function getFeaturedProperties(): Promise<Property[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.properties.find({ featured: true }).sort({ price: -1 }).toArray();
    return docs.map((doc) => stripMongoId<Property>(doc));
  }
  return [...getMemoryStore().properties].filter((property) => property.featured).sort((a, b) => b.price - a.price);
}

export async function getProperties(filters: PropertyFilters = {}): Promise<Property[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.properties.find(buildMongoFilter(filters)).sort({ featured: -1, createdAt: -1 }).toArray();
    return docs.map((doc) => stripMongoId<Property>(doc));
  }
  return sortProperties(getMemoryStore().properties.filter((property) => matchesProperty(property, filters)));
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const doc = await collections.properties.findOne({ slug });
    return doc ? stripMongoId<Property>(doc) : null;
  }
  return getMemoryStore().properties.find((property) => property.slug === slug) ?? null;
}

export async function getSimilarProperties(property: Property): Promise<Property[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.properties.find({ type: property.type, id: { $ne: property.id } }).limit(3).toArray();
    return docs.map((doc) => stripMongoId<Property>(doc));
  }
  return getMemoryStore().properties.filter((item) => item.type === property.type && item.id !== property.id).slice(0, 3);
}

export async function getAgents(): Promise<Agent[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.agents.find({}).sort({ experienceYears: -1 }).toArray();
    return docs.map((doc) => stripMongoId<Agent>(doc));
  }
  return [...getMemoryStore().agents].sort((a, b) => b.experienceYears - a.experienceYears);
}

export async function getAgentById(id: number): Promise<Agent | null> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const doc = await collections.agents.findOne({ id });
    return doc ? stripMongoId<Agent>(doc) : null;
  }
  return getMemoryStore().agents.find((agent) => agent.id === id) ?? null;
}

export async function getAgentListings(agentId: number): Promise<Property[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.properties.find({ agentId }).sort({ featured: -1, price: -1 }).toArray();
    return docs.map((doc) => stripMongoId<Property>(doc));
  }
  return getMemoryStore().properties.filter((property) => property.agentId === agentId);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.testimonials.find({}).toArray();
    return docs.map((doc) => stripMongoId<Testimonial>(doc));
  }
  return getMemoryStore().testimonials;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.blogPosts.find({}).sort({ publishedAt: -1 }).toArray();
    return docs.map((doc) => stripMongoId<BlogPost>(doc));
  }
  return [...getMemoryStore().blogPosts].sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const doc = await collections.blogPosts.findOne({ slug });
    return doc ? stripMongoId<BlogPost>(doc) : null;
  }
  return getMemoryStore().blogPosts.find((post) => post.slug === slug) ?? null;
}

export async function getNeighborhoods(): Promise<Neighborhood[]> {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const docs = await collections.neighborhoods.find({}).sort({ id: 1 }).toArray();
    return docs.map((doc) => stripMongoId<Neighborhood>(doc));
  }
  return getMemoryStore().neighborhoods;
}

export async function getStats() {
  await ensureSeeded();
  const collections = await getCollections();
  if (collections) {
    const [listings, agents] = await Promise.all([
      collections.properties.countDocuments(),
      collections.agents.countDocuments(),
    ]);
    return { listings, agents, years: 12, clients: 1800 };
  }
  const store = getMemoryStore();
  return {
    listings: store.properties.length,
    agents: store.agents.length,
    years: 12,
    clients: 1800,
  };
}
