import {
  ShieldCheck,
  Sparkles,
  Calendar,
  Briefcase,
  Ruler,
  Zap,
  Clock,
  Home,
  Construction,
  Key,
  Star,
  Plus,
  Bed,
} from "lucide-react";

export const ALL_SERVICES = [
  {
    id: "regular",
    title: "Regular Cleaning",
    description: "Standard maintenance clean to keep your home tidy and fresh.",
    image: "/domestic.png",
    href: "/services/regular",
    subtitle: "Pristine maintenance for your daily sanctuary",
    longDescription:
      "A standard maintenance clean designed to keep your home tidy and fresh. Perfect for recurring visits to handle routine hygiene.",
    features: [
      "Dusting all accessible surfaces",
      "Vacuuming carpets and floors",
      "Mopping hard floors",
      "Cleaning kitchen surfaces",
      "Wiping appliance exteriors",
      "Cleaning bathroom surfaces",
      "Cleaning mirrors",
      "Emptying bins",
      "Light tidying",
    ],
    notIncluded: [
      "Oven interior",
      "Inside fridge/freezer",
      "Inside cabinets",
      "Interior windows",
      "Limescale/Grease removal",
    ],
    stats: [
      { label: "Price", value: "£14/hr", icon: "Zap" },
      { label: "Minimum", value: "2 Hours", icon: "Clock" },
      { label: "Type", value: "Maintenance Cleaning", icon: "Sparkles" },
    ],
  },

  {
    id: "one-off",
    title: "One-Off Cleaning",
    description:
      "A focused, single-session maintenance clean using the full Regular Cleaning checklist.",
    image: "/oneoff.png",
    href: "/services/one-off",
    subtitle: "Bespoke cleaning for life's big moments",
    longDescription:
      "A single visit including all Regular Cleaning tasks.",
    features: [
      "Full Regular Cleaning checklist",
      "Dusting all accessible surfaces",
      "Vacuuming carpets and floors",
      "Mopping hard floors",
      "Cleaning kitchen surfaces",
      "Wiping appliance exteriors",
      "Cleaning bathroom surfaces",
      "Cleaning mirrors",
      "Emptying bins",
      "Light tidying",
      "Client chooses starting point",
      "Cleaner works until booked time ends",
    ],
    notIncluded: [
      "Oven interior",
      "Inside fridge/freezer",
      "Inside cabinets",
      "Interior windows",
      "Limescale/grease removal",
      "Deep cleaning tasks",
      "End-of-tenancy standard",
      "After-builders dust removal",
      "Carpet or upholstery shampooing",
      "Laundry & ironing",
      "Moving heavy furniture",
      "Decluttering or organising",
    ],
    stats: [
      { label: "Price", value: "£15.40/hr", icon: "Zap" },
      { label: "Minimum", value: "2 Hours", icon: "Clock" },
      { label: "Type", value: "One-Off Maintenance Cleaning", icon: "Sparkles" },
    ],
  },

  {
    id: "deep",
    title: "Deep Cleaning",
    description:
      "Detailed sanitisation targeting overlooked areas like skirting and handles.",
    image: "/deep-cleaning.png",
    href: "/services/deep",
    subtitle: "Intensive restoration for every hidden corner",
    longDescription:
      "A more detailed clean targeting areas not covered in regular maintenance.",
    features: [
      "All Regular Cleaning tasks",
      "Skirting boards wiped",
      "Light switches & door handles sanitised",
      "Exterior of cabinets cleaned",
      "Light/moderate limescale removal",
      "Detailed bathroom cleaning",
      "Cobweb removal",
      "Appliance exterior deep wipe",
      "Radiators wiped",
      "Doors & frames cleaned",
    ],
    notIncluded: [
      "Inside oven",
      "Inside fridge/freezer",
      "Inside cabinets",
      "Interior windows",
      "Heavy limescale requiring specialist treatment",
      "Mould removal",
      "After-builders cleaning",
      "Carpet or upholstery shampooing",
      "Moving heavy furniture",
      "Decluttering or organising",
    ],
    stats: [
  { label: "Studio", value: "£84", icon: "Home" },
  { label: "1 Bedroom", value: "£98", icon: "Home" },
  { label: "2 Bedrooms", value: "£112", icon: "Home" },
  { label: "Extra Room", value: "+£14", icon: "Plus" },
],

  },
  {
    id: "tenancy",
    title: "End of Tenancy Cleaning",
    description:
      "A full, top-to-bottom clean designed to meet landlord and agency standards.",
    image: "/tenancy.png",
    href: "/services/tenancy",
    subtitle: "Landlord-approved cleaning for a smooth deposit return",
    longDescription:
      "A complete, top-to-bottom clean that meets professional inventory and landlord standards.",
    features: [
      "Inside oven (full degrease)",
      "Inside fridge/freezer (if empty)",
      "Inside cabinets & cupboards",
      "Hob, extractor & splashback",
      "Worktops & surfaces sanitised",
      "Sink, taps & tiles descaled",
      "Floors vacuumed & mopped",
      "Full bathroom descaling",
      "Shower, bath & toilet deep clean",
      "Mirrors & glass polished",
      "Chrome fixtures polished",
      "Tiles & grout wiped",
      "Interior windows",
      "Window sills & ledges",
      "Doors, frames & skirting boards",
      "Light switches & handles",
      "Radiators",
      "Vacuuming & mopping throughout",
    ],
    notIncluded: [
      "Carpet shampooing (Add-On)",
      "Upholstery cleaning (Add-On)",
      "Mattress cleaning (Add-On)",
      "External windows",
      "Wall washing or paint removal",
      "Mould removal requiring specialist treatment",
      "Rubbish removal",
      "Moving heavy furniture",
      "After-builders cleaning",
    ],
    stats: [
  { label: "Studio", value: "£112", icon: "Home" },
  { label: "1 Bedroom", value: "£126", icon: "Home" },
  { label: "2 Bedrooms", value: "£140", icon: "Home" },
  { label: "Extra Room", value: "+£14", icon: "Plus" },
],
  },
  {
    id: "after-builders",
    title: "After-Builders",
    description:
      "Specialised clean for fine dust and debris after construction work.",
    image: "/builders.png",
    href: "/services/after-builders",
    subtitle: "A specialised clean for dust and debris after construction work.",
    longDescription:
      "Removal of fine dust from surfaces, wiping doors, frames, and skirting boards.",
    features: [
      "Fine dust removal",
      "Vacuuming & mopping",
      "Wiping doors & frames",
      "Bathroom/kitchen sanitisation",
      "Interior windows",
    ],
    notIncluded: [
      "Carpet shampooing",
      "Upholstery cleaning",
      "Mattress cleaning",
      "External windows",
      "Paint removal",
      "Heavy debris removal",
      "Waste disposal",
      "Moving heavy furniture",
    ],
    stats: [
  { label: "Basic Setup", value: "£126", icon: "Construction" },
  { label: "Heavy Dust", value: "Quote Required", icon: "Ruler" },
],

  },

  {
    id: "airbnb",
    title: "Airbnb Turnover",
    description:
      "Hospitality-grade prep including staging and damage reporting.",
    image: "/airbnb.png",
    href: "/services/airbnb",
    subtitle: "5-Star prep for your next guest",
    longDescription:
      "A specialised service designed to prepare a property for the next guest.",
    features: [
      "General cleaning",
      "Staging & tidying",
      "Linen & towel replacement",
      "Damage & restocking reports",
      "Bin emptying",
    ],
    notIncluded: [
      "Deep cleaning tasks",
      "After-builders cleaning",
      "Carpet shampooing",
      "Upholstery cleaning",
      "Mattress cleaning",
      "Exterior window cleaning",
      "Decluttering",
    ],
    stats: [
  { label: "Studio / 1-Bed", value: "£30", icon: "Home" },
  { label: "2 Bedrooms", value: "£44", icon: "Home" },
  { label: "3 Bedrooms", value: "£58", icon: "Home" },
  { label: "4 Bedrooms", value: "£72", icon: "Home" },
],
  },
];

export const PRICING_DATA = {
  regular: {
    title: "Regular Maintenance",
    priceInfo: "£14 per hour",
    rates: [
      { label: "2 hours", price: "£28" },
      { label: "3 hours", price: "£42" },
      { label: "4 hours", price: "£56" },
    ],
    included: [
      "Dusting all surfaces",
      "Vacuum & Mopping",
      "Kitchen/Bath surfaces",
      "Bin emptying & Tidying",
    ],
  },

  one_off: {
    title: "One-Off Cleaning",
    priceInfo: "£15.40 per hour",
    rates: [
      { label: "2 hours", price: "£30.80" },
      { label: "3 hours", price: "£46.20" },
      { label: "4 hours", price: "£61.60" },
    ],
    included: [
      "Single Visit",
      "No Commitment",
      "Standard Maintenance",
      "Supplies Included",
    ],
  },

  deep: {
    title: "Deep Cleaning",
    priceInfo: "Starts from £84",
    rates: [
      { label: "Studio", price: "£84" },
      { label: "1 Bedroom", price: "£98" },
      { label: "2 Bedrooms", price: "£112" },
      { label: "Extra Room", price: "+£14" },
    ],
    included: [
      "Skirting boards",
      "Light switches/Handles",
      "Limescale removal",
      "Detailed Sanitization",
    ],
  },

  tenancy: {
    title: "End of Tenancy",
    priceInfo: "Starts from £112",
    rates: [
      { label: "Studio", price: "£112" },
      { label: "1 Bedroom", price: "£126" },
      { label: "2 Bedrooms", price: "£140" },
      { label: "Extra Room", price: "+£14" },
    ],
    included: [
      "Inside Oven/Fridge",
      "Inside Cabinets",
      "Interior Windows",
      "Kitchen Degreasing",
    ],
  },

  after_builders: {
    title: "After-Builders",
    priceInfo: "Starts from £126",
    rates: [
      { label: "Basic Setup", price: "£126" },
      { label: "Heavy Dust", price: "Quote Required" },
    ],
    included: [
      "Fine Dust Removal",
      "Doors/Frames/Skirting",
      "Interior Windows",
      "Industrial Vacuuming",
    ],
  },

  airbnb: {
    title: "Airbnb Turnover",
    priceInfo: "Room-Based Model",
    rates: [
      { label: "Studio / 1-Bed", price: "£30" },
      { label: "2 Bedrooms", price: "£44" },
      { label: "3 Bedrooms", price: "£58" },
      { label: "4 Bedrooms", price: "£72" },
    ],
    included: ["Staging", "Linen/Towel Change", "Damage Reports", "Guest Prep"],
  },
};

export const ADD_ON_PRICES = [
  { name: "Oven Interior", price: "£28", isDropdown: false },
  { name: "Fridge Cleaning", price: "£17.50", isDropdown: false },
  { name: "Freezer Cleaning", price: "£17.50", isDropdown: false },
  { name: "Inside Cabinets", price: "£21 / room", isDropdown: false },
  { name: "Interior Windows", price: "£21 / room", isDropdown: false },
  {
    name: "Mattress Cleaning",
    isDropdown: true,
    price: "From £15",
    subOptions: [
      { label: "Single Mattress", price: "£15" },
      { label: "Double Mattress", price: "£20" },
      { label: "King Mattress", price: "£25" },
    ],
  },
];

export const COMING_SOON = [
  {
    name: "Laundry & Ironing",
    status: "Coming Soon",
    priceInfo: "£14 per hour",
    details: [
      "Minimum booking: 1 hour",
      "Folding included",
      "Ironing pricing to be finalised",
    ],
  },

  {
    name: "Carpet Cleaning",
    status: "Coming Soon",
    priceInfo: "From £25",
    details: [
      "£25 per room",
      "£15 per hallway",
      "£10 per staircase",
      "Professional deep extraction cleaning",
    ],
  },

  {
    name: "Upholstery Cleaning",
    status: "Coming Soon",
    priceInfo: "From £20",
    details: [
      "2‑seater sofa: £35",
      "3‑seater sofa: £45",
      "Armchair: £20",
      "Dining chairs: £5–£8 each",
    ],
  },

  {
    name: "Commercial Cleaning",
    status: "Coming Soon",
    priceInfo: "£18–£22 per hour",
    details: [
      "Minimum booking: 3 hours",
      "Custom quotes available",
      "Suitable for offices, shops, and small businesses",
    ],
  },
];

export const OTHER_POLICIES = {
  pets: "Informing us of pets is mandatory. We are not liable for pets escaping during service.",
  guarantee:
    "48-hour reporting window. Property must be empty and untouched post-clean.",
};

