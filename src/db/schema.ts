export type PropertyType = "house" | "apartment" | "plot" | "commercial" | "agricultural";
export type PropertyStatus = "sale" | "rent" | "sold";

export type Agent = {
  id: number;
  name: string;
  title: string;
  phone: string;
  email: string;
  bio: string;
  imageUrl: string;
  languages: string;
  specialties: string;
  experienceYears: number;
};

export type Property = {
  id: number;
  slug: string;
  title: string;
  titleUrdu: string;
  description: string;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  bedrooms: number | null;
  bathrooms: number | null;
  parking: number | null;
  areaSqft: number;
  areaMarla: string;
  city: string;
  neighborhood: string;
  address: string;
  featured: boolean;
  yearBuilt: number | null;
  amenities: string[];
  imageUrl: string;
  gallery: string[];
  agentId: number | null;
  latitude: number | null;
  longitude: number | null;
  createdAt: Date;
};

export type Inquiry = {
  id: number;
  propertyId: number | null;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: Date;
};

export type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: Date;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  imageUrl: string;
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  publishedAt: Date;
};

export type Neighborhood = {
  id: number;
  name: string;
  nameUrdu: string;
  description: string;
  imageUrl: string;
  avgPrice: string;
};

export type NewsletterSubscriber = {
  id: number;
  email: string;
  createdAt: Date;
};
