export type CarCategory = "Luxury" | "Economy" | "SUV";

export type Car = {
  id: string;
  name: string;
  pricePerDay: number;
  topSpeed: string;
  seats: number;
  fuel: string;
  category: CarCategory;
  description: string;
  color: string;
  availability: string;
};

export const businessConfig = {
  name: "Veloce Rentals",
  currency: "USD",
  accent: "from-cyan-400 to-indigo-500",
};

export const cars: Car[] = [
  {
    id: "veloce-f8",
    name: "Veloce F8",
    pricePerDay: 620,
    topSpeed: "340 km/h",
    seats: 2,
    fuel: "Hybrid",
    category: "Luxury",
    description: "Track-inspired handling with handcrafted interior comfort.",
    color: "#38bdf8",
    availability: "Available today",
  },
  {
    id: "aether-s7",
    name: "Aether S7",
    pricePerDay: 420,
    topSpeed: "305 km/h",
    seats: 4,
    fuel: "Electric",
    category: "Luxury",
    description: "A high-performance electric sedan with futuristic cabin tech.",
    color: "#818cf8",
    availability: "Only 2 left",
  },
  {
    id: "terra-x9",
    name: "Terra X9",
    pricePerDay: 290,
    topSpeed: "240 km/h",
    seats: 7,
    fuel: "Diesel",
    category: "SUV",
    description: "Executive SUV power and practicality for family escapes.",
    color: "#22d3ee",
    availability: "Available this week",
  },
  {
    id: "nova-e3",
    name: "Nova E3",
    pricePerDay: 160,
    topSpeed: "210 km/h",
    seats: 5,
    fuel: "Electric",
    category: "Economy",
    description: "Efficient and elegant city driving with premium safety.",
    color: "#34d399",
    availability: "Available today",
  },
];

export const stats = [
  { label: "Years of Excellence", value: 12 },
  { label: "Happy Clients", value: 4800 },
  { label: "Premium Cars", value: 90 },
];

export const testimonials = [
  {
    name: "Amelia Stone",
    role: "Creative Director",
    text: "The entire rental journey felt cinematic. The car quality and support were exceptional.",
  },
  {
    name: "Noah Bennett",
    role: "Investor",
    text: "Booking took two minutes and the vehicle arrived spotless. Truly premium service.",
  },
  {
    name: "Sophia Kim",
    role: "Travel Consultant",
    text: "Their SUV fleet is impressive and the concierge team made everything effortless.",
  },
];
