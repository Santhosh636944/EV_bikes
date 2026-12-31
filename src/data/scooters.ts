export type ScooterCategoryId =
  | "performance"
  | "family"
  | "urban"
  | "premium"
  | "everyday";

export interface NormalizedPoint {
  x: number;
  y: number;
}

export interface ScooterPhotoAnchors {
  imageSrc: string;
  depthMapSrc: string;
  normalMapSrc: string;
  paintMaskSrc: string | null;
  rearTyreContact: NormalizedPoint;
  frontTyreContact: NormalizedPoint;
  headlightPosition: NormalizedPoint;
}

export interface FactoryColour {
  id: string;
  name: string;
  hex: string;
  finish: "gloss" | "matte" | "metallic" | "translucent" | "dual-tone";
  secondaryHex?: string;
}

export interface BatteryOption {
  id: string;
  capacityKwh: number;
  label: string;
  idcRangeKm: number;
  trueRangeKm: number | "Not published";
  chargingTimeHome: string;
  weightKg: number;
  priceDeltaInr: number;
}

export interface VariantOption {
  id: string;
  name: string;
  priceDeltaInr: number;
  availableBatteryIds: string[];
  availableColourIds: string[];
  highlights: string[];
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface WarrantyInfo {
  vehicle: string;
  batteryStandard: string;
  batteryExtended: string;
  charger: string;
}

export interface AccessoryItem {
  id: string;
  name: string;
  category: "Storage" | "Protection" | "Charging" | "Safety" | "Comfort";
  priceInr: number;
  description: string;
  compatibleModels: string[];
}

export interface ScooterModel {
  id: string;
  modelName: string;
  category: ScooterCategoryId;
  categoryLabel: string;
  variant: string;
  startingPriceInr: number;
  batteryCapacityKwh: number;
  idcRangeKm: number;
  trueRangeKm: number | "Not published";
  topSpeedKmh: number;
  acceleration0To40Sec: number | "Not published";
  peakMotorPowerKw: number | "Not published";
  torqueNm: number | "Not published";
  chargingTime: string;
  weightKg: number;
  bootStorageLitres: number;
  displayType: string;
  specRows: [SpecRow, SpecRow, SpecRow, SpecRow, SpecRow, SpecRow];
  shortDescription: string;
  variants: VariantOption[];
  batteryOptions: BatteryOption[];
  availableColours: FactoryColour[];
  compatibleAccessoryIds: string[];
  warranty: WarrantyInfo;
  officialUrl: string;
  photoAnchors: ScooterPhotoAnchors;
}

export const FACTORY_COLOURS: Record<string, FactoryColour> = {
  cosmicBlack: { id: "cosmic-black", name: "Cosmic Black", hex: "#16181C", finish: "matte" },
  stillWhite: { id: "still-white", name: "Still White", hex: "#F2F3EE", finish: "gloss" },
  saltGreen: { id: "salt-green", name: "Salt Green", hex: "#B5CBB7", finish: "gloss" },
  spaceGrey: { id: "space-grey", name: "Space Grey", hex: "#5C6168", finish: "matte" },
  trueRed: { id: "true-red", name: "True Red", hex: "#B92B27", finish: "gloss" },
  lunarGrey: { id: "lunar-grey", name: "Lunar Grey", hex: "#8E9399", finish: "gloss" },
  stealthBlue: { id: "stealth-blue", name: "Stealth Blue", hex: "#283949", finish: "matte" },
  hyperSand: { id: "hyper-sand", name: "Hyper Sand", hex: "#B9A58B", finish: "matte" },
  indiumBlue: { id: "indium-blue", name: "Indium Blue", hex: "#1E4B8F", finish: "translucent", secondaryHex: "#FF5A1F" },
  siachenWhite: { id: "siachen-white", name: "Siachen White", hex: "#F4F5F0", finish: "gloss" },
  deccanGrey: { id: "deccan-grey", name: "Deccan Grey", hex: "#62676C", finish: "matte" },
  pangongBlue: { id: "pangong-blue", name: "Pangong Blue", hex: "#2A5B84", finish: "gloss" },
  terracottaRedDuo: { id: "terracotta-red-duo", name: "Terracotta Red Duo", hex: "#B44B3E", finish: "dual-tone", secondaryHex: "#F4F5F0" },
  cardamomGreenDuo: { id: "cardamom-green-duo", name: "Cardamom Green Duo", hex: "#6A8D73", finish: "dual-tone", secondaryHex: "#F4F5F0" },
  alphonsoYellowDuo: { id: "alphonso-yellow-duo", name: "Alphonso Yellow Duo", hex: "#E3A82B", finish: "dual-tone", secondaryHex: "#F4F5F0" },
  pangongBlueDuo: { id: "pangong-blue-duo", name: "Pangong Blue Duo", hex: "#2A5B84", finish: "dual-tone", secondaryHex: "#F4F5F0" },
  deccanGreyDuo: { id: "deccan-grey-duo", name: "Deccan Grey Duo", hex: "#62676C", finish: "dual-tone", secondaryHex: "#F4F5F0" },
  siachenWhiteDuo: { id: "siachen-white-duo", name: "Siachen White Duo", hex: "#F4F5F0", finish: "dual-tone", secondaryHex: "#1B1D20" },
  celestialGold: { id: "celestial-gold", name: "Celestial Gold", hex: "#C8A46B", finish: "metallic" },
  lumenCopper: { id: "lumen-copper", name: "Lumen Copper", hex: "#B86B4B", finish: "metallic" },
  quartzWhite: { id: "quartz-white", name: "Quartz White", hex: "#EFEFEA", finish: "gloss" },
  majesticGrey: { id: "majestic-grey", name: "Majestic Grey", hex: "#50555C", finish: "matte" },
};

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: "ather-halo-helmet",
    name: "Ather Halo Smart Helmet",
    category: "Safety",
    priceInr: 12999,
    description: "Integrated Harman Kardon audio, auto-wear detect, and wireless helmet-to-dashboard sync.",
    compatibleModels: ["450s", "450x", "450-apex", "rizta-s", "rizta-z", "konarc"],
  },
  {
    id: "ather-frunk",
    name: "Ather Frunk",
    category: "Storage",
    priceInr: 1499,
    description: "Weather-sealed front storage compartment engineered for quick everyday access.",
    compatibleModels: ["rizta-s", "rizta-z"],
  },
  {
    id: "ather-bodyguard",
    name: "Ather Bodyguard",
    category: "Protection",
    priceInr: 2499,
    description: "Tubular perimeter guard designed for urban parking and side-impact protection.",
    compatibleModels: ["450s", "450x", "450-apex", "rizta-s", "rizta-z"],
  },
  {
    id: "rizta-organizer",
    name: "Boot Storage Organiser",
    category: "Storage",
    priceInr: 999,
    description: "Modular 34L under-seat divider with dedicated pockets for chargers and documents.",
    compatibleModels: ["rizta-s", "rizta-z"],
  },
  {
    id: "ather-duo-charger",
    name: "Ather Duo Portable Charger",
    category: "Charging",
    priceInr: 8999,
    description: "Compact portable charger for home and destination 5A socket charging.",
    compatibleModels: ["450s", "450x", "450-apex", "rizta-s", "rizta-z", "konarc"],
  },
  {
    id: "tpms-sensor-kit",
    name: "Smart TPMS Sensor Kit",
    category: "Safety",
    priceInr: 2999,
    description: "Real-time tyre pressure monitoring integrated directly with your scooter dashboard.",
    compatibleModels: ["450s", "450x", "450-apex"],
  },
];

export const SCOOTERS: ScooterModel[] = [
  {
    id: "450s",
    modelName: "Ather 450S",
    category: "urban",
    categoryLabel: "Urban",
    variant: "2.9 kWh Standard",
    startingPriceInr: 130307,
    batteryCapacityKwh: 2.9,
    idcRangeKm: 122,
    trueRangeKm: 105,
    topSpeedKmh: 90,
    acceleration0To40Sec: 3.9,
    peakMotorPowerKw: 5.4,
    torqueNm: 22,
    chargingTime: "6 hrs 30 min (0–100%, 450W home charger)",
    weightKg: 108,
    bootStorageLitres: 22,
    displayType: "17.7 cm (7”) DeepView™ LCD Display",
    specRows: [
      { label: "IDC Range", value: "122 km" },
      { label: "TrueRange™", value: "105 km" },
      { label: "Top Speed", value: "90 km/h" },
      { label: "0–40 km/h", value: "3.9 sec" },
      { label: "Peak Power", value: "5.4 kW / 22 Nm" },
      { label: "Boot Space", value: "22 Litres" },
    ],
    shortDescription:
      "Crisp electric performance built for everyday city commutes, featuring the DeepView™ display and Ather Grid™ fast charging.",
    variants: [
      {
        id: "450s-core",
        name: "450S Core",
        priceDeltaInr: 0,
        availableBatteryIds: ["450s-29"],
        availableColourIds: ["cosmic-black", "still-white", "salt-green", "space-grey"],
        highlights: ["7” DeepView™ Display", "AutoHold™", "Turn-by-Turn Navigation"],
      },
      {
        id: "450s-pro",
        name: "450S Pro Pack",
        priceDeltaInr: 13000,
        availableBatteryIds: ["450s-29"],
        availableColourIds: ["cosmic-black", "still-white", "salt-green", "space-grey", "true-red"],
        highlights: ["Ride Modes (SmartEco, Eco, Ride, Sport)", "FallSafe™", "AtherStack™ Pro"],
      },
    ],
    batteryOptions: [
      {
        id: "450s-29",
        capacityKwh: 2.9,
        label: "2.9 kWh Pack",
        idcRangeKm: 122,
        trueRangeKm: 105,
        chargingTimeHome: "6 hrs 30 min (0–100%)",
        weightKg: 108,
        priceDeltaInr: 0,
      },
    ],
    availableColours: [
      FACTORY_COLOURS.cosmicBlack,
      FACTORY_COLOURS.stillWhite,
      FACTORY_COLOURS.saltGreen,
      FACTORY_COLOURS.spaceGrey,
      FACTORY_COLOURS.trueRed,
    ],
    compatibleAccessoryIds: ["ather-halo-helmet", "ather-bodyguard", "ather-duo-charger", "tpms-sensor-kit"],
    warranty: {
      vehicle: "3 years / 30,000 km",
      batteryStandard: "3 years / 30,000 km",
      batteryExtended: "Up to 10 years / 1,00,000 km (with AtherStack™ Pro add-on)",
      charger: "3 years / 30,000 km",
    },
    officialUrl: "https://www.atherenergy.com/450s",
    photoAnchors: {
      imageSrc: "/images/scooters/450s.webp",
      depthMapSrc: "/images/scooters/450s-depth.webp",
      normalMapSrc: "/images/scooters/450s-normal.webp",
      paintMaskSrc: "/images/scooters/450s-mask.webp",
      rearTyreContact: { x: 0.24, y: 0.87 },
      frontTyreContact: { x: 0.77, y: 0.88 },
      headlightPosition: { x: 0.73, y: 0.34 },
    },
  },
  {
    id: "450x",
    modelName: "Ather 450X",
    category: "performance",
    categoryLabel: "Performance",
    variant: "2.9 kWh / 3.5 kWh",
    startingPriceInr: 150512,
    batteryCapacityKwh: 2.9,
    idcRangeKm: 122,
    trueRangeKm: 105,
    topSpeedKmh: 90,
    acceleration0To40Sec: 3.3,
    peakMotorPowerKw: 6.4,
    torqueNm: 26,
    chargingTime: "4 hrs 30 min (3.5 kWh, 900W) / 6 hrs 30 min (2.9 kWh, 450W)",
    weightKg: 108,
    bootStorageLitres: 22,
    displayType: "17.7 cm (7”) TFT Capacitive Touchscreen",
    specRows: [
      { label: "IDC Range", value: "122 / 161 km" },
      { label: "TrueRange™", value: "105 / 130 km" },
      { label: "Top Speed", value: "90 km/h" },
      { label: "0–40 km/h", value: "3.3 sec" },
      { label: "Peak Power", value: "6.4 kW / 26 Nm" },
      { label: "Boot Space", value: "22 Litres" },
    ],
    shortDescription:
      "The benchmark electric performance scooter with Warp™ mode, Google Maps touchscreen, MagicTwist™ regen, and precision chassis balance.",
    variants: [
      {
        id: "450x-29",
        name: "450X (2.9 kWh)",
        priceDeltaInr: 0,
        availableBatteryIds: ["450x-29"],
        availableColourIds: ["true-red", "cosmic-black", "still-white", "lunar-grey", "space-grey", "stealth-blue", "hyper-sand"],
        highlights: ["7” TFT Touchscreen", "Warp™ Mode", "MagicTwist™ Regen"],
      },
      {
        id: "450x-35",
        name: "450X Long Range (3.5 kWh)",
        priceDeltaInr: 10000,
        availableBatteryIds: ["450x-35"],
        availableColourIds: ["true-red", "cosmic-black", "still-white", "lunar-grey", "space-grey", "stealth-blue", "hyper-sand"],
        highlights: ["161 km IDC Range", "900W Fast Home Charger", "Google Maps On-Board"],
      },
    ],
    batteryOptions: [
      {
        id: "450x-29",
        capacityKwh: 2.9,
        label: "2.9 kWh Pack",
        idcRangeKm: 122,
        trueRangeKm: 105,
        chargingTimeHome: "6 hrs 30 min (0–100%, 450W)",
        weightKg: 108,
        priceDeltaInr: 0,
      },
      {
        id: "450x-35",
        capacityKwh: 3.5,
        label: "3.5 kWh Pack",
        idcRangeKm: 161,
        trueRangeKm: 130,
        chargingTimeHome: "4 hrs 30 min (0–100%, 900W)",
        weightKg: 111.6,
        priceDeltaInr: 10000,
      },
    ],
    availableColours: [
      FACTORY_COLOURS.trueRed,
      FACTORY_COLOURS.cosmicBlack,
      FACTORY_COLOURS.stillWhite,
      FACTORY_COLOURS.lunarGrey,
      FACTORY_COLOURS.spaceGrey,
      FACTORY_COLOURS.stealthBlue,
      FACTORY_COLOURS.hyperSand,
    ],
    compatibleAccessoryIds: ["ather-halo-helmet", "ather-bodyguard", "ather-duo-charger", "tpms-sensor-kit"],
    warranty: {
      vehicle: "3 years / 30,000 km",
      batteryStandard: "3 years / 30,000 km",
      batteryExtended: "Up to 10 years / 1,00,000 km (with AtherStack™ Pro)",
      charger: "3 years / 30,000 km",
    },
    officialUrl: "https://www.atherenergy.com/450x",
    photoAnchors: {
      imageSrc: "/images/scooters/450x.webp",
      depthMapSrc: "/images/scooters/450x-depth.webp",
      normalMapSrc: "/images/scooters/450x-normal.webp",
      paintMaskSrc: "/images/scooters/450x-mask.webp",
      rearTyreContact: { x: 0.24, y: 0.87 },
      frontTyreContact: { x: 0.77, y: 0.88 },
      headlightPosition: { x: 0.73, y: 0.34 },
    },
  },
  {
    id: "450-apex",
    modelName: "Ather 450 Apex",
    category: "premium",
    categoryLabel: "Premium",
    variant: "3.5 kWh Signature Edition",
    startingPriceInr: 195000,
    batteryCapacityKwh: 3.5,
    idcRangeKm: 165,
    trueRangeKm: 130,
    topSpeedKmh: 100,
    acceleration0To40Sec: 2.9,
    peakMotorPowerKw: 7.0,
    torqueNm: 26,
    chargingTime: "4 hrs 30 min (0–100%, 900W home charger)",
    weightKg: 111.6,
    bootStorageLitres: 22,
    displayType: "17.7 cm (7”) TFT Touchscreen with Warp+ UI",
    specRows: [
      { label: "IDC Range", value: "165 km" },
      { label: "TrueRange™", value: "130 km" },
      { label: "Top Speed", value: "100 km/h" },
      { label: "0–40 km/h", value: "2.9 sec" },
      { label: "Peak Power", value: "7.0 kW / 26 Nm" },
      { label: "Boot Space", value: "22 Litres" },
    ],
    shortDescription:
      "The fastest Ather ever built. Transparent body panels in Indium Blue, Warp+™ acceleration, and 100 km/h top speed.",
    variants: [
      {
        id: "450-apex-edition",
        name: "450 Apex Signature",
        priceDeltaInr: 0,
        availableBatteryIds: ["450-apex-35"],
        availableColourIds: ["indium-blue"],
        highlights: ["Warp+™ Mode (2.9s 0–40)", "Translucent Indium Blue Panels", "10-Year Battery Warranty Included"],
      },
    ],
    batteryOptions: [
      {
        id: "450-apex-35",
        capacityKwh: 3.5,
        label: "3.5 kWh High-Output Pack",
        idcRangeKm: 165,
        trueRangeKm: 130,
        chargingTimeHome: "4 hrs 30 min (0–100%, 900W)",
        weightKg: 111.6,
        priceDeltaInr: 0,
      },
    ],
    availableColours: [FACTORY_COLOURS.indiumBlue],
    compatibleAccessoryIds: ["ather-halo-helmet", "ather-bodyguard", "ather-duo-charger", "tpms-sensor-kit"],
    warranty: {
      vehicle: "3 years / 30,000 km",
      batteryStandard: "10 years / 1,00,000 km (included)",
      batteryExtended: "10 years / 1,00,000 km (included)",
      charger: "3 years / 30,000 km",
    },
    officialUrl: "https://www.atherenergy.com/450-apex",
    photoAnchors: {
      imageSrc: "/images/scooters/450-apex.webp",
      depthMapSrc: "/images/scooters/450-apex-depth.webp",
      normalMapSrc: "/images/scooters/450-apex-normal.webp",
      paintMaskSrc: null,
      rearTyreContact: { x: 0.24, y: 0.87 },
      frontTyreContact: { x: 0.77, y: 0.88 },
      headlightPosition: { x: 0.73, y: 0.34 },
    },
  },
  {
    id: "rizta-s",
    modelName: "Ather Rizta S",
    category: "family",
    categoryLabel: "Family",
    variant: "2.9 kWh / 3.7 kWh",
    startingPriceInr: 121999,
    batteryCapacityKwh: 2.9,
    idcRangeKm: 123,
    trueRangeKm: 100,
    topSpeedKmh: 80,
    acceleration0To40Sec: 4.7,
    peakMotorPowerKw: 4.3,
    torqueNm: 22,
    chargingTime: "5 hrs 15 min – 7 hrs 25 min (home charger)",
    weightKg: 119,
    bootStorageLitres: 34,
    displayType: "17.7 cm (7”) DeepView™ Display",
    specRows: [
      { label: "IDC Range", value: "123 / 159 km" },
      { label: "TrueRange™", value: "100 / 125 km" },
      { label: "Top Speed", value: "80 km/h" },
      { label: "0–40 km/h", value: "4.7 sec" },
      { label: "Peak Power", value: "4.3 kW / 22 Nm" },
      { label: "Boot Space", value: "34 Litres" },
    ],
    shortDescription:
      "Built for Indian families with the widest seat in its class, 34L under-seat storage, SkidControl™, and effortless everyday comfort.",
    variants: [
      {
        id: "rizta-s-29",
        name: "Rizta S (2.9 kWh)",
        priceDeltaInr: 0,
        availableBatteryIds: ["rizta-29"],
        availableColourIds: ["siachen-white", "deccan-grey", "pangong-blue"],
        highlights: ["34L Boot Space", "SkidControl™", "7” DeepView™ Display"],
      },
      {
        id: "rizta-s-37",
        name: "Rizta S Long Range (3.7 kWh)",
        priceDeltaInr: 14000,
        availableBatteryIds: ["rizta-37"],
        availableColourIds: ["siachen-white", "deccan-grey", "pangong-blue"],
        highlights: ["159 km IDC Range", "125 km TrueRange™", "Zip™ & SmartEco™ Modes"],
      },
    ],
    batteryOptions: [
      {
        id: "rizta-29",
        capacityKwh: 2.9,
        label: "2.9 kWh Pack",
        idcRangeKm: 123,
        trueRangeKm: 100,
        chargingTimeHome: "5 hrs 15 min – 6 hrs 30 min (0–100%)",
        weightKg: 119,
        priceDeltaInr: 0,
      },
      {
        id: "rizta-37",
        capacityKwh: 3.7,
        label: "3.7 kWh Long Range Pack",
        idcRangeKm: 159,
        trueRangeKm: 125,
        chargingTimeHome: "7 hrs 25 min (0–100%)",
        weightKg: 125,
        priceDeltaInr: 14000,
      },
    ],
    availableColours: [
      FACTORY_COLOURS.siachenWhite,
      FACTORY_COLOURS.deccanGrey,
      FACTORY_COLOURS.pangongBlue,
    ],
    compatibleAccessoryIds: ["ather-halo-helmet", "ather-frunk", "ather-bodyguard", "rizta-organizer", "ather-duo-charger"],
    warranty: {
      vehicle: "3 years / 30,000 km",
      batteryStandard: "3 years / 30,000 km",
      batteryExtended: "Up to 8 years (Eight70™) / 10 years via AtherStack™ Pro",
      charger: "3 years / 30,000 km",
    },
    officialUrl: "https://www.atherenergy.com/rizta",
    photoAnchors: {
      imageSrc: "/images/scooters/rizta-s.webp",
      depthMapSrc: "/images/scooters/rizta-s-depth.webp",
      normalMapSrc: "/images/scooters/rizta-s-normal.webp",
      paintMaskSrc: "/images/scooters/rizta-s-mask.webp",
      rearTyreContact: { x: 0.25, y: 0.87 },
      frontTyreContact: { x: 0.76, y: 0.88 },
      headlightPosition: { x: 0.74, y: 0.42 },
    },
  },
  {
    id: "rizta-z",
    modelName: "Ather Rizta Z",
    category: "family",
    categoryLabel: "Family",
    variant: "2.9 kWh / 3.7 kWh Dual-Tone",
    startingPriceInr: 136999,
    batteryCapacityKwh: 2.9,
    idcRangeKm: 123,
    trueRangeKm: 100,
    topSpeedKmh: 80,
    acceleration0To40Sec: 4.7,
    peakMotorPowerKw: 4.3,
    torqueNm: 22,
    chargingTime: "5 hrs 15 min – 7 hrs 25 min (home charger)",
    weightKg: 119,
    bootStorageLitres: 34,
    displayType: "17.7 cm (7”) TFT Display with Google Maps",
    specRows: [
      { label: "IDC Range", value: "123 / 159 km" },
      { label: "TrueRange™", value: "100 / 125 km" },
      { label: "Top Speed", value: "80 km/h" },
      { label: "0–40 km/h", value: "4.7 sec" },
      { label: "Peak Power", value: "4.3 kW / 22 Nm" },
      { label: "Boot Space", value: "34 Litres" },
    ],
    shortDescription:
      "Elevated family mobility featuring dual-tone finishes, integrated pillion backrest, MagicTwist™ regen, and 7” TFT Google Maps navigation.",
    variants: [
      {
        id: "rizta-z-29",
        name: "Rizta Z (2.9 kWh)",
        priceDeltaInr: 0,
        availableBatteryIds: ["rizta-z-29"],
        availableColourIds: [
          "terracotta-red-duo",
          "cardamom-green-duo",
          "alphonso-yellow-duo",
          "pangong-blue-duo",
          "deccan-grey-duo",
          "siachen-white-duo",
        ],
        highlights: ["7” TFT with Google Maps", "Pillion Backrest", "MagicTwist™ Regen"],
      },
      {
        id: "rizta-z-37",
        name: "Rizta Z Long Range (3.7 kWh)",
        priceDeltaInr: 14000,
        availableBatteryIds: ["rizta-z-37"],
        availableColourIds: [
          "terracotta-red-duo",
          "cardamom-green-duo",
          "alphonso-yellow-duo",
          "pangong-blue-duo",
          "deccan-grey-duo",
          "siachen-white-duo",
        ],
        highlights: ["159 km IDC Range", "Dual-Tone Finish", "34L Boot + Optional Frunk"],
      },
    ],
    batteryOptions: [
      {
        id: "rizta-z-29",
        capacityKwh: 2.9,
        label: "2.9 kWh Pack",
        idcRangeKm: 123,
        trueRangeKm: 100,
        chargingTimeHome: "5 hrs 15 min – 6 hrs 30 min (0–100%)",
        weightKg: 119,
        priceDeltaInr: 0,
      },
      {
        id: "rizta-z-37",
        capacityKwh: 3.7,
        label: "3.7 kWh Long Range Pack",
        idcRangeKm: 159,
        trueRangeKm: 125,
        chargingTimeHome: "7 hrs 25 min (0–100%)",
        weightKg: 125,
        priceDeltaInr: 14000,
      },
    ],
    availableColours: [
      FACTORY_COLOURS.terracottaRedDuo,
      FACTORY_COLOURS.cardamomGreenDuo,
      FACTORY_COLOURS.alphonsoYellowDuo,
      FACTORY_COLOURS.pangongBlueDuo,
      FACTORY_COLOURS.deccanGreyDuo,
      FACTORY_COLOURS.siachenWhiteDuo,
    ],
    compatibleAccessoryIds: ["ather-halo-helmet", "ather-frunk", "ather-bodyguard", "rizta-organizer", "ather-duo-charger"],
    warranty: {
      vehicle: "3 years / 30,000 km",
      batteryStandard: "3 years / 30,000 km",
      batteryExtended: "Up to 8 years (Eight70™) / 10 years via AtherStack™ Pro",
      charger: "3 years / 30,000 km",
    },
    officialUrl: "https://www.atherenergy.com/rizta",
    photoAnchors: {
      imageSrc: "/images/scooters/rizta-z.webp",
      depthMapSrc: "/images/scooters/rizta-z-depth.webp",
      normalMapSrc: "/images/scooters/rizta-z-normal.webp",
      paintMaskSrc: "/images/scooters/rizta-z-mask.webp",
      rearTyreContact: { x: 0.25, y: 0.87 },
      frontTyreContact: { x: 0.76, y: 0.88 },
      headlightPosition: { x: 0.74, y: 0.42 },
    },
  },
  {
    id: "konarc",
    modelName: "Ather Konarc",
    category: "everyday",
    categoryLabel: "Everyday Mobility",
    variant: "S Line / Z Line",
    startingPriceInr: 99999,
    batteryCapacityKwh: 2.1,
    idcRangeKm: 100,
    trueRangeKm: "Not published",
    topSpeedKmh: 70,
    acceleration0To40Sec: "Not published",
    peakMotorPowerKw: "Not published",
    torqueNm: 16,
    chargingTime: "4 hrs – 5 hrs 40 min (0–80%, standard charger)",
    weightKg: 126.5,
    bootStorageLitres: 31,
    displayType: "Digital Smart Console (S / Z Line)",
    specRows: [
      { label: "IDC Range", value: "100 / 125 / 161 km" },
      { label: "TrueRange™", value: "Not published" },
      { label: "Top Speed", value: "70 km/h (S) / 80 km/h (Z)" },
      { label: "0–40 km/h", value: "Not published" },
      { label: "Peak Torque", value: "16 Nm" },
      { label: "Boot Space", value: "31 Litres" },
    ],
    shortDescription:
      "Built on Ather’s EL platform for accessible everyday mobility with AeBS electronic braking, MagicKey, AirWalk, and a 10-year battery warranty.",
    variants: [
      {
        id: "konarc-s",
        name: "Konarc S Line",
        priceDeltaInr: 0,
        availableBatteryIds: ["konarc-21", "konarc-27", "konarc-35"],
        availableColourIds: ["quartz-white", "majestic-grey", "celestial-gold", "lumen-copper"],
        highlights: ["70 km/h Top Speed", "AeBS Electronic Braking", "31L Under-Seat Storage"],
      },
      {
        id: "konarc-z",
        name: "Konarc Z Line",
        priceDeltaInr: 15000,
        availableBatteryIds: ["konarc-27", "konarc-35"],
        availableColourIds: ["celestial-gold", "lumen-copper", "quartz-white", "majestic-grey"],
        highlights: ["80 km/h Top Speed", "MagicKey & SmartWake", "AirWalk Assist"],
      },
    ],
    batteryOptions: [
      {
        id: "konarc-21",
        capacityKwh: 2.1,
        label: "2.1 kWh Pack (100 km)",
        idcRangeKm: 100,
        trueRangeKm: "Not published",
        chargingTimeHome: "4 hrs (0–80%)",
        weightKg: 126.5,
        priceDeltaInr: 0,
      },
      {
        id: "konarc-27",
        capacityKwh: 2.7,
        label: "2.7 kWh Pack (125 km)",
        idcRangeKm: 125,
        trueRangeKm: "Not published",
        chargingTimeHome: "4 hrs 45 min (0–80%)",
        weightKg: 127.5,
        priceDeltaInr: 22000,
      },
      {
        id: "konarc-35",
        capacityKwh: 3.5,
        label: "3.5 kWh Pack (161 km)",
        idcRangeKm: 161,
        trueRangeKm: "Not published",
        chargingTimeHome: "5 hrs 40 min (0–80%)",
        weightKg: 129,
        priceDeltaInr: 45000,
      },
    ],
    availableColours: [
      FACTORY_COLOURS.celestialGold,
      FACTORY_COLOURS.lumenCopper,
      FACTORY_COLOURS.quartzWhite,
      FACTORY_COLOURS.majesticGrey,
    ],
    compatibleAccessoryIds: ["ather-halo-helmet", "ather-duo-charger"],
    warranty: {
      vehicle: "3 years / 30,000 km",
      batteryStandard: "10 years battery warranty",
      batteryExtended: "10 years battery warranty (standard)",
      charger: "3 years / 30,000 km",
    },
    officialUrl: "https://www.atherenergy.com",
    photoAnchors: {
      imageSrc: "/images/scooters/konarc.webp",
      depthMapSrc: "/images/scooters/konarc-depth.webp",
      normalMapSrc: "/images/scooters/konarc-normal.webp",
      paintMaskSrc: "/images/scooters/konarc-mask.webp",
      rearTyreContact: { x: 0.25, y: 0.87 },
      frontTyreContact: { x: 0.76, y: 0.88 },
      headlightPosition: { x: 0.73, y: 0.36 },
    },
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
