export interface AmpereProduct {
  id: string;
  name: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  badges?: string[];
  footnote?: string;
}

export interface AmpereEngineeringPillar {
  id: string;
  index: string;
  title: string;
  points: string[];
}

export interface AmpereTechCard {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  points: string[];
  certificationNote?: string;
}

export const AMPERE_PRODUCTS: AmpereProduct[] = [
  {
    id: "magnus",
    name: "MAGNUS",
    tagline: "The Perfect City Electric Scooter",
    imageSrc: "/images/ampere/magnus-grand.png",
    imageAlt: "Ampere Magnus Grand electric scooter from official PDF catalogue",
    badges: [
      "Electric Scooter of the Year",
      "India Design Mark (Good Design)",
      "165 Years Empowering Lives",
    ],
    highlights: [
      "Electric Scooter of the Year award",
      "India Design Mark",
      "165 Years Empowering Lives",
    ],
  },
  {
    id: "reo",
    name: "REO",
    tagline: "Comfortable and Convenient Electric Scooter for First Time Riders",
    imageSrc: "/images/ampere/reo-xvyb.png",
    imageAlt: "Ampere Reo electric scooter from official PDF catalogue",
    highlights: [
      "Safe Lithium Ferro Phosphate Battery",
      "With Up to 5Y / 75,000 Kms Warranty*",
      "PAN-India Service Support",
      "15+ Financing Options",
    ],
    footnote: "*Brochure claim — terms and variant applicability per official Ampere brochure.",
  },
  {
    id: "nexus",
    name: "NEXUS",
    tagline: "Performance Meets Comfort",
    imageSrc: "/images/ampere/nexus-ex.jpg",
    imageAlt: "Ampere Nexus EX electric scooter from official PDF catalogue",
    highlights: [
      "Performance Meets Comfort",
      "First EV to Conquer the 70 Demanding Hairpin Bends of Kolli Hills, achieving an International Record",
    ],
  },
];

export const AMPERE_ENGINEERING_PILLARS: AmpereEngineeringPillar[] = [
  {
    id: "safety",
    index: "01",
    title: "Real Safety. Unreal Reliability.",
    points: [
      "Longest Running and Safest Lithium Ferro Phosphate Battery.",
      "Brightest Diamond Cut Headlamps.",
    ],
  },
  {
    id: "strength",
    index: "02",
    title: "Real Strength. Unreal Durability.",
    points: [
      "Dual Frame Extra Strong Chassis.",
      "High Ultimate Tensile Strength Steel SPFH 590.",
      "Tested 1 Mn+ Kms, 6 National Records and 1 International Record.",
    ],
  },
  {
    id: "rides",
    index: "03",
    title: "Real Rides. Unreal Experience.",
    points: [
      "Perfect for any Family Member, Any Road.",
      "Practical Technology, Software on Wheels.",
      "High Performance Mid-Mount Motor.",
    ],
  },
  {
    id: "convenience",
    index: "04",
    title: "Real Convenience. Unreal Comfort.",
    points: [
      "Charge Anywhere, Charge Fastest.",
      "Ride up to 100+ KMs.",
      "Big Seat, Best Suspension, Best Ground Clearance.",
    ],
  },
  {
    id: "trust",
    index: "05",
    title: "Real Trust. Unreal Care.",
    points: [
      "Best-in-Class Warranty with Always-on Service Support.",
      "17 Years of EV Expertise.",
      "165 Years of Greaves Engineering Excellence.",
    ],
  },
];

export const AMPERE_TECH_CARDS: AmpereTechCard[] = [
  {
    id: "lfp-battery",
    title: "SAFEST LITHIUM FERRO PHOSPHATE BATTERY",
    imageSrc: "/images/ampere/tech-lfp-battery.jpg",
    imageAlt: "Ampere Lithium Ferro Phosphate battery pack inside dual-frame chassis",
    points: [
      "Tested from -40°C to 60°C.",
      "IP67 Certified (verified from brochure).",
      "Up to 2000 cycles vs 1000 cycles in other NMC batteries.",
      "Ideal life up to 10+ years.",
    ],
  },
  {
    id: "tensile-strength",
    title: "HIGH ULTIMATE TENSILE STRENGTH",
    imageSrc: "/images/ampere/tech-tensile-chassis.jpg",
    imageAlt: "SPFH 590 Steel Dual Frame Extra Strong Chassis",
    points: [
      "SPFH 590 Steel.",
      "Dual Frame Extra Strong Chassis.",
    ],
  },
  {
    id: "twin-suspension",
    title: "TWIN SUSPENSION",
    imageSrc: "/images/ampere/tech-twin-suspension.jpg",
    imageAlt: "Hybrid Swing-Arm twin suspension and tuned brakes",
    points: [
      "With Hybrid Swing-Arm and Perfectly Tuned Brakes.",
      "Comfortable Ride.",
      "Dust-free, Rust-free, Bumper-free.",
    ],
  },
  {
    id: "practical-tech",
    title: "PRACTICAL TECHNOLOGY",
    imageSrc: "/images/ampere/tech-practical.jpg",
    imageAlt: "Ampere digital instrument cluster with full map navigation",
    points: [
      "Fastest Boot-Time.",
      "Auto Day-Night Mode.",
      "Full Map Navigation just like an iPhone.",
    ],
  },
  {
    id: "trusted-service",
    title: "TECH DRIVEN TRUSTED SERVICE",
    imageSrc: "/images/ampere/tech-service.jpg",
    imageAlt: "Ampere Care pan-India service support mobile interface",
    points: [
      "Ampere Care: The Only Pan-India After-Sales Support Brand Available Pan-India with 500+ Touchpoints, 24x7.",
      "165 Years Trust of Greaves.",
      "Always-on Service Support.",
    ],
  },
];

export const AMPERE_BRAND_TRUST = {
  brandTitle: "AMPERE by GREAVES ELECTRIC MOBILITY",
  statement:
    "165 years of engineering excellence and 17 years of EV pioneering have come together to create an experience that is not only electrifying, but one that empowers you, makes you stand out, and remains your most reliable family ally.",
  metrics: [
    { value: "165 Years", label: "of Engineering Excellence" },
    { value: "17 Years", label: "of EV Pioneering" },
    { value: "3L+", label: "Happy Families" },
  ],
  towingImageSrc: "/images/ampere/hill-hold-rider.jpg",
  towingImageAlt:
    "Ampere Magnus G Max climbing an incline with Hill Hold Assist from official PDF leaflet",
  riderImageSrc: "/images/ampere/rider-action.jpg",
  riderImageAlt:
    "Ampere rider on an electric scooter kicking up dust on an off-road trail",
};
