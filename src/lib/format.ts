import type { Property } from "@/db/schema";

export function formatPKR(amount: number) {
  if (amount >= 10_000_000) {
    const crore = amount / 10_000_000;
    const value = Number.isInteger(crore) ? crore.toFixed(0) : crore.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
    return `PKR ${value} Crore`;
  }
  if (amount >= 100_000) {
    const lakh = amount / 100_000;
    const value = Number.isInteger(lakh) ? lakh.toFixed(0) : lakh.toFixed(1).replace(/\.0$/, "");
    return `PKR ${value} Lakh`;
  }
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function formatPrice(property: Pick<Property, "price" | "status">) {
  const formatted = formatPKR(property.price);
  return property.status === "rent" ? `${formatted} / month` : formatted;
}

export function typeLabel(type: string) {
  const map: Record<string, string> = {
    house: "House",
    apartment: "Apartment",
    plot: "Plot",
    commercial: "Commercial",
    agricultural: "Agricultural Land",
  };
  return map[type] ?? type;
}

export function statusLabel(status: string) {
  if (status === "sale") return "For Sale";
  if (status === "rent") return "For Rent";
  if (status === "sold") return "Sold";
  return status;
}
