export interface CorridorRoute {
  id: string;
  name: string;
  hub: string;
  distanceKm: number;
  transitWindow: string;
  frequency: string;
  primaryCargo: string;
  accent: 'emerald' | 'amber';
  /** Approximate spherical angles (theta, phi) on our stylized 3D hub globe */
  lat: number;
  lon: number;
}

export interface FleetVehicle {
  id: string;
  category: string;
  name: string;
  payload: string;
  dimensions: string;
  produceSafety: string[];
  routeAvailability: string;
  idealFor: string;
  accent: 'emerald' | 'amber';
  badge: string;
  image?: string;
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: 'emerald' | 'amber';
}

export interface WhySplPillar {
  id: string;
  title: string;
  description: string;
  highlight: string;
  iconName: 'shield' | 'leaf' | 'clock' | 'mapPin' | 'truck' | 'phone';
}

export const HUB_COORDS = {
  name: 'Tirupattur Hub',
  lat: 12.4926,
  lon: 78.5686,
};

export const CORRIDOR_ROUTES: CorridorRoute[] = [
  {
    id: 'chennai',
    name: 'Chennai (Koyambedu)',
    hub: 'Tirupattur → Chennai',
    distanceKm: 235,
    transitWindow: '4.5 – 5.5 hrs',
    frequency: 'Daily Night & Dawn Dispatch',
    primaryCargo: 'Fresh Vegetables, Mango, Banana & Greens',
    accent: 'emerald',
    lat: 13.0827,
    lon: 80.2707,
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru (KR Market / Yeshwanthpur)',
    hub: 'Tirupattur → Bengaluru',
    distanceKm: 165,
    transitWindow: '3.5 – 4 hrs',
    frequency: 'Multiple Daily Trips',
    primaryCargo: 'Tomatoes, Flowers, Agri Produce & Commercial',
    accent: 'amber',
    lat: 12.9716,
    lon: 77.5946,
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    hub: 'Tirupattur → Coimbatore',
    distanceKm: 295,
    transitWindow: '5.5 – 6.5 hrs',
    frequency: 'Daily Scheduled & On-Demand',
    primaryCargo: 'Coconut, Grains, Farm Inputs & Bulk Goods',
    accent: 'emerald',
    lat: 11.0168,
    lon: 76.9558,
  },
  {
    id: 'salem',
    name: 'Salem',
    hub: 'Tirupattur → Salem',
    distanceKm: 135,
    transitWindow: '2.5 – 3 hrs',
    frequency: 'Express Same-Day',
    primaryCargo: 'Mangoes, Turmeric, Tapioca & Mandi Loads',
    accent: 'amber',
    lat: 11.6643,
    lon: 78.146,
  },
  {
    id: 'madurai',
    name: 'Madurai',
    hub: 'Tirupattur → Madurai',
    distanceKm: 350,
    transitWindow: '6.5 – 7.5 hrs',
    frequency: 'Overnight Express',
    primaryCargo: 'Jasmine, Perishables, Pulses & Wholesale',
    accent: 'emerald',
    lat: 9.9252,
    lon: 78.1198,
  },
];

export const STATS_METRICS: StatMetric[] = [
  {
    id: 'experience',
    value: 15,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Trusted since 2011 in Tirupattur',
    accent: 'emerald',
  },
  {
    id: 'care',
    value: 100,
    suffix: '%',
    label: 'Fresh Produce Care',
    sublabel: 'Ventilated & tarpaulin-shielded transit',
    accent: 'amber',
  },
  {
    id: 'dispatch',
    value: 24,
    suffix: '/7',
    label: 'Dispatch Support',
    sublabel: 'Dawn mandi runs & urgent pickups',
    accent: 'emerald',
  },
  {
    id: 'coverage',
    value: 38,
    suffix: '+',
    label: 'All Tamil Nadu Routes',
    sublabel: 'Plus Bengaluru & border corridors',
    accent: 'amber',
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'mini-truck',
    category: 'Mini-Trucks & Pickups',
    name: 'Bolero Pik-Up / Dost / Ace',
    payload: '1.2 – 2.0 Tons',
    dimensions: '8.5 ft × 5.2 ft Deck',
    produceSafety: [
      'Breathable weather-proof tarpaulin cover',
      'Shock-damped leaf suspension for delicate fruits',
      'Crate-stacking lashing hooks & anti-slip mat',
    ],
    routeAvailability: 'Tirupattur Local, Salem, Vellore & Bengaluru',
    idealFor: 'Farm-gate pickups, vegetable crates, flowers & mandi runs',
    accent: 'emerald',
    badge: 'Most Popular for Farmers',
    image: '/images/spl-transports-pickup-vehicle.png',
  },
  {
    id: 'eicher-lcv',
    category: 'Eicher / LCV Carriers',
    name: 'Eicher Pro 14ft – 17ft LCV',
    payload: '3.0 Tons',
    dimensions: '14 ft – 17 ft Closed / High-Side',
    produceSafety: [
      'Cross-ventilated side louvers for heat-sensitive crops',
      'Heavy-duty waterproof canopy & moisture barrier',
      'GPS-tracked overnight express corridor readiness',
    ],
    routeAvailability: 'Chennai, Coimbatore, Madurai & All-TN',
    idealFor: 'Wholesale mandi traders, bagged grains & bulk produce',
    accent: 'amber',
    badge: 'High-Volume Mandi Choice',
    image: '/images/spl-transports-farm-market-delivery.png',
  },
  {
    id: 'heavy-goods',
    category: 'Heavy Goods Carriers',
    name: '19ft – 22ft Multi-Axle Truck',
    payload: '4.0 Tons',
    dimensions: '19 ft – 22 ft Commercial Deck',
    produceSafety: [
      'Full-length triple-lock tarpaulin & rope tensioning',
      'Reinforced floor for palletized & bagged agro-commodities',
      'Experienced highway-certified dual-driver option',
    ],
    routeAvailability: 'All Tamil Nadu & Inter-State Corridors',
    idealFor: 'Agri-processors, rice mills, fertilizer & commercial freight',
    accent: 'emerald',
    badge: 'Enterprise & Bulk Loads',
    image: '/images/spl-transports-tractor-transport.png',
  },
];

export const WHY_SPL_PILLARS: WhySplPillar[] = [
  {
    id: 'trust',
    title: '15+ Years Operational Trust',
    description:
      'Rooted in Tirupattur for over a decade and a half, serving generations of farmers, mandi merchants, and agri-businesses.',
    highlight: 'Est. Tirupattur',
    iconName: 'shield',
  },
  {
    id: 'produce-care',
    title: 'Harvest-First Handling',
    description:
      'From breathable tarpaulin rigging to careful crate stacking, every load is protected from sun, rain, and road bruising.',
    highlight: 'Zero-Bruise Care',
    iconName: 'leaf',
  },
  {
    id: 'on-time',
    title: 'Dawn Market Punctuality',
    description:
      'We align dispatch with early-morning Koyambedu, KR Market, and regional mandi auctions so your produce arrives at peak price.',
    highlight: 'On-Time Guarantee',
    iconName: 'clock',
  },
  {
    id: 'direct-dispatch',
    title: 'Instant WhatsApp Dispatch',
    description:
      'No middlemen or call-center delays. Book directly with our Tirupattur dispatch desk and get vehicle confirmation in minutes.',
    highlight: '+91 96297 01566',
    iconName: 'phone',
  },
];

export const PICKUP_LOCATIONS = [
  'Tirupattur',
  'Vaniyambadi',
  'Ambur',
  'Jolarpettai',
  'Natrampalli',
  'Krishnagiri',
  'Bargur',
  'Uthangarai',
  'Vellore',
];

export const DROP_LOCATIONS = [
  'Chennai (Koyambedu)',
  'Bengaluru',
  'Coimbatore',
  'Salem',
  'Salem Cattle Market',
  'Krishnagiri',
  'Krishnagiri Cattle Shandy',
  'Madurai',
  'Vellore',
  'Erode',
  'Trichy',
  'Hosur',
  'Local Village / Farm-to-Farm',
];

export const CARGO_TYPES = [
  'Fresh Produce (Vegetables / Fruits / Flowers)',
  'Cow & Livestock Transport (Farm / Cattle Market)',
  'Goat & Sheep Transport (Farm / Shandy)',
  'Agri Goods (Grains / Coconut / Turmeric / Feed)',
  'Commercial & Wholesale Goods',
] as const;

export const VEHICLE_SIZES = [
  'Mini-Truck / Pickup (1.2 – 2 Tons)',
  'Eicher / LCV (3.0 Tons)',
  'Heavy Agri Carrier (4.0 Tons)',
] as const;

