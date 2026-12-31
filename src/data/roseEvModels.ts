export type RoseEvCategory = "all" | "family" | "performance" | "commuter";

export interface RoseEvSpec {
  label: string;
  value: string;
}

export interface RoseEvModel {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<RoseEvCategory, "all">;
  categoryLabel: string;
  sourcePdf: string;
  imageSrc: string;
  galleryImages?: { src: string; label: string }[];
  imageAlt: string;
  tagline: string;
  highlights: string[];
  specs: RoseEvSpec[];
  footnote?: string;
}

export interface RoseEvComponent {
  id: string;
  partNo: string;
  name: string;
  sourcePdf: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
}

export const COMPANY_INFO = {
  name: "ROSE EV AMPERE",
  shortName: "ROSE EV",
  tagline: "Drive Green, Live Clean",
  dealershipName: "Rose Ev",
  address: "Opposite to Central Studio Bus Stop, Trichy Road",
  phones: ["9787752877", "9043022444"],
  primaryPhone: "9787752877",
  whatsappNumber: "919787752877",
  logoSrc: "/images/logo.jpg",
};

export const ROSE_EV_MODELS: RoseEvModel[] = [
  {
    id: "magnus-grand-max",
    name: "Magnus Grand Max",
    subtitle: "G Max · Powered by NxG.io",
    category: "family",
    categoryLabel: "Family",
    sourcePdf: "Magnus Grand Max Catalogue.pdf & G Max - IOT - leaflet-3.pdf",
    imageSrc: "/images/ampere/magnus-grand-max.png",
    galleryImages: [
      { src: "/images/ampere/magnus-grand-max.png", label: "Copper-Rose Edition" },
      { src: "/images/ampere/magnus-gmax-green.jpg", label: "Sage Green Edition" },
    ],
    imageAlt: "Ampere Magnus Grand Max electric scooter from official PDF catalogue",
    tagline: "India's Family Scooter of the Year 2026 — 30+ Intelligent Features",
    highlights: [
      "3 kWh LFP Battery (142 km IDC / 100+ km Real Range)",
      "5\" PMVA Smart Cluster powered by NxG.io",
      "Hill Hold Assist, Cruise Control & Turn-by-Turn Navigation",
      "33L Bootspace (1 Full + 1 Half Helmet) · 5Y/75,000 km Battery Warranty*",
    ],
    specs: [
      { label: "Battery", value: "3 kWh LFP (2,00,000 km life)" },
      { label: "IDC / Real Range", value: "142 km / 100+ km" },
      { label: "Motor Peak Power", value: "2.4 kW BLDC Hub (130 Nm wheel torque)" },
      { label: "Top Speed", value: "65 km/h (Eco / Power / Reverse)" },
      { label: "Charging (0–80% / 100%)", value: "5.45 hrs / 7.25 hrs (7.5A | 450W)" },
      { label: "Warranty (Battery / Vehicle)", value: "5Y / 75,000 km · 3Y / 30,000 km" },
      { label: "Bootspace & Ground Clearance", value: "33 L · 165 mm" },
      { label: "Cluster & IoT", value: "PMVA 5\" Smart Cluster · IoT Enabled" },
    ],
    footnote: "*Specifications verified from G Max - IOT - leaflet-3.pdf (Issued July 2026).",
  },
  {
    id: "magnus-grand",
    name: "Magnus Grand",
    subtitle: "The Perfect City Electric Scooter",
    category: "family",
    categoryLabel: "Family",
    sourcePdf: "Magnus Grand Catalogue.pdf",
    imageSrc: "/images/ampere/magnus-grand.png",
    imageAlt: "Ampere Magnus Grand electric scooter from official PDF catalogue",
    tagline: "Electric Scooter of the Year · India Design Mark",
    highlights: [
      "Electric Scooter of the Year award & India Design Mark",
      "12/12 Steel Wheels & Dual Frame Chassis",
      "Ergonomic wide seat & spacious floorboard",
      "Backed by 165 Years of Greaves Engineering Excellence",
    ],
    specs: [
      { label: "Category", value: "City & Family Electric Scooter" },
      { label: "Awards", value: "Electric Scooter of the Year · India Design Mark" },
      { label: "Wheel Size (F / R)", value: "12 / 12 inch" },
      { label: "Chassis", value: "Dual Frame Extra Strong Chassis" },
      { label: "Battery Chemistry", value: "Lithium Ferro Phosphate (LFP)" },
      { label: "Detailed Variant Specs", value: "Available at Rose Ev showroom" },
    ],
    footnote: "Source: Magnus Grand Catalogue.pdf & official Ampere brochure.",
  },
  {
    id: "nexus-ex",
    name: "Nexus EX",
    subtitle: "Performance Meets Comfort",
    category: "performance",
    categoryLabel: "Performance",
    sourcePdf: "NEXUS EX + parts catalogue.pdf",
    imageSrc: "/images/ampere/nexus-ex.jpg",
    imageAlt: "Ampere Nexus EX electric scooter from official PDF catalogue",
    tagline: "First EV to Conquer the 70 Hairpin Bends of Kolli Hills",
    highlights: [
      "93 km/h Top Speed · 4.0 kW Peak Power · 162 Nm Wheel Torque",
      "3.0 kWh LFP Battery · 136 km IDC / 100 km Real Range",
      "Fast 3.3 hr Full Charge (0–80% in 3.0 hrs)",
      "6.2\" PMVA Cluster · 12/12 Alloy Wheels · Front Disc Brake",
    ],
    specs: [
      { label: "Battery", value: "3.0 kWh LFP (2,00,000 km life)" },
      { label: "IDC / Real Range", value: "136 km / 100 km" },
      { label: "Motor Peak Power", value: "4.0 kW (162 Nm wheel torque, 16° gradeability)" },
      { label: "Top Speed & 0–40 km/h", value: "93 km/h · 4.8 sec" },
      { label: "Charging (0–80% / 100%)", value: "3.0 hrs / 3.3 hrs (Off-board)" },
      { label: "Warranty (Battery / Vehicle)", value: "5Y / 75,000 km · 3Y / 30,000 km" },
      { label: "Bootspace & Ground Clearance", value: "22 L (1 Full Helmet) · 176 mm" },
      { label: "Cluster & Brakes", value: "6.2\" PMVA · Disc / Drum" },
    ],
    footnote: "Source: NEXUS EX + parts catalogue.pdf & Rose Ev brochure spec table.",
  },
  {
    id: "reo-80",
    name: "Reo-80",
    subtitle: "Comfortable & Convenient for First-Time Riders",
    category: "commuter",
    categoryLabel: "Commuter",
    sourcePdf: "REO_80_Spare_Parts_Catalogue.pdf",
    imageSrc: "/images/ampere/reo-80.png",
    imageAlt: "Ampere Reo-80 electric scooter from official PDF catalogue",
    tagline: "Safe LFP Battery · PAN-India Service Support · 15+ Financing Options",
    highlights: [
      "Safe Lithium Ferro Phosphate (LFP) Battery",
      "Up to 5Y / 75,000 Kms Warranty*",
      "Front Disc / Rear Drum Braking with BLDC Hub Motor",
      "PAN-India Service Support & 15+ Financing Options",
    ],
    specs: [
      { label: "Category", value: "First-Time & Everyday City Rider" },
      { label: "Battery Chemistry", value: "Safe Lithium Ferro Phosphate (LFP)" },
      { label: "Motor & Controller", value: "Ampere BLDC Hub Motor · Sine-Wave Controller" },
      { label: "Brakes", value: "Front Disc / Rear Drum" },
      { label: "Warranty", value: "Up to 5Y / 75,000 Kms*" },
      { label: "Financing & Support", value: "15+ Financing Options · PAN-India Service" },
    ],
    footnote: "*Source: REO_80_Spare_Parts_Catalogue.pdf & Ampere brochure.",
  },
  {
    id: "x-vyb",
    name: "X-Vyb (Reo Vyb)",
    subtitle: "Urban Everyday Electric Commuter",
    category: "commuter",
    categoryLabel: "Commuter",
    sourcePdf: "X-Vyb catalogue with 12 inch parts.pdf",
    imageSrc: "/images/ampere/reo-xvyb.png",
    imageAlt: "Ampere X-Vyb electric scooter from official PDF catalogue",
    tagline: "12-inch Front Wheel · 24L Bootspace · Colour LCD Cluster",
    highlights: [
      "1.44 kWh LFP Battery · 80 km IDC Range",
      "24L Under-Seat Bootspace (Fits 1 Full Helmet)",
      "12\" Front / 10\" Rear Steel Wheels · Front Disc Brake",
      "3.5\" Colour LCD Cluster · 1+1 Reverse Riding Modes",
    ],
    specs: [
      { label: "Battery", value: "1.44 kWh LFP (1,60,000 km life)" },
      { label: "IDC Range", value: "80 km" },
      { label: "Motor Peak Power", value: "0.25 kW (50 Nm wheel torque)" },
      { label: "Top Speed", value: "25 km/h (1 + 1 Reverse)" },
      { label: "Charging (0–80% / 100%)", value: "4.0 hrs / 5.3 hrs (Off-board)" },
      { label: "Warranty (Battery / Vehicle)", value: "3Y / 30,000 km · 1Y / 10,000 km" },
      { label: "Bootspace & Ground Clearance", value: "24 L (1 Full Helmet) · 140 mm" },
      { label: "Cluster & Wheels", value: "3.5\" Colour LCD · Steel 12/10" },
    ],
    footnote: "Source: X-Vyb catalogue with 12 inch parts.pdf & Rose Ev spec table.",
  },
];

export const ROSE_EV_COMPONENTS: RoseEvComponent[] = [
  {
    id: "hub-motor",
    partNo: "VP-000000091869",
    name: "BLDC Hub Motor",
    sourcePdf: "X-Vyb catalogue with 12 inch parts.pdf",
    imageSrc: "/images/components/hub-motor.png",
    imageAlt: "Ampere BLDC Hub Motor assembly from official spare parts catalogue",
    description: "Sealed high-torque Ampere BLDC hub motor engineered for silent, dust-free everyday propulsion.",
  },
  {
    id: "controller",
    partNo: "VP-000000059836",
    name: "Sine-Wave Controller",
    sourcePdf: "REO_80_Spare_Parts_Catalogue.pdf",
    imageSrc: "/images/components/controller.png",
    imageAlt: "Brushless motor sine-wave controller from official spare parts catalogue",
    description: "48–60V brushless motor sine-wave controller for smooth throttle response and thermal protection.",
  },
  {
    id: "cluster",
    partNo: "VP-000000059823",
    name: "Digital Instrument Cluster",
    sourcePdf: "REO_80_Spare_Parts_Catalogue.pdf",
    imageSrc: "/images/components/cluster.png",
    imageAlt: "Digital instrument cluster from official spare parts catalogue",
    description: "High-visibility digital speedometer & battery telemetry display built for all-weather riding.",
  },
  {
    id: "headlamp",
    partNo: "VP-000000059794",
    name: "Diamond-Cut Headlamp",
    sourcePdf: "REO_80_Spare_Parts_Catalogue.pdf",
    imageSrc: "/images/components/headlamp.png",
    imageAlt: "Ampere headlamp assembly from official spare parts catalogue",
    description: "Bright multi-reflector headlamp assembly engineered for clear night-time road visibility.",
  },
  {
    id: "dc-converter",
    partNo: "VP-000000059845",
    name: "DC-DC Converter",
    sourcePdf: "REO_80_Spare_Parts_Catalogue.pdf",
    imageSrc: "/images/components/dc-converter.png",
    imageAlt: "DC-DC converter module from official spare parts catalogue",
    description: "Compact power conversion module regulating 12V auxiliary lighting, horn, and USB charging.",
  },
];
