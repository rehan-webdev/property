export const COMPANY = {
  name: "Property Vision",
  tagline: "Your Trust, Our Identity",
  taglineUrdu: "آپ کا اعتماد، ہماری پہچان",
  city: "Faisalabad",
  phone: "+92 300 8659347",
  mobile: "+92 300 8659347",
  whatsapp: "923008659347",
  email: "frank.g@example.org",
  address: "Office 12, Chenab Center, D Ground, Faisalabad, Punjab",
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  mapEmbed:
    "https://maps.google.com/maps?q=D%20Ground%20Faisalabad&t=&z=14&ie=UTF8&iwloc=&output=embed",
};

export const PROPERTY_TYPES = [
  { value: "house", label: "Houses", urdu: "مکانات" },
  { value: "apartment", label: "Apartments", urdu: "اپارٹمنٹس" },
  { value: "plot", label: "Plots", urdu: "پلاٹس" },
  { value: "commercial", label: "Commercial", urdu: "کمرشل" },
  { value: "agricultural", label: "Agricultural", urdu: "زرعی زمین" },
] as const;

export const STATUSES = [
  { value: "sale", label: "For Sale" },
  { value: "rent", label: "For Rent" },
] as const;

export const AREAS = [
  "Canal Road",
  "Madina Town",
  "Peoples Colony",
  "Gulberg",
  "D Ground",
  "Susan Road",
  "Civil Lines",
  "Millat Town",
  "Wapda City",
  "Eden Valley",
  "Sitara Sapna City",
  "Kohinoor City",
  "FDA City",
  "Jaranwala Road",
  "Satiana Road",
  "Lyallpur Town",
  "Chenab Club",
] as const;

export function pexels(id: number, width = 1600) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}
