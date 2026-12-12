import heroWarehouseImg from '../assets/images/hero_cat_parts_warehouse_1797068123978.jpg';
import hydraulicPumpImg from '../assets/images/part_hydraulic_pump_1797068124998.jpg';
import trackUndercarriageImg from '../assets/images/part_track_undercarriage_1797068124683.jpg';
import bucketTeethImg from '../assets/images/part_bucket_teeth_1797068125142.jpg';
import engineFilterKitImg from '../assets/images/part_engine_filter_kit_1797068124738.jpg';
import depotInspectionImg from '../assets/images/craft_heavy_depot_1797068124793.jpg';

export const BUSINESS_NAME = 'Anaco Global Resources & Services LTD';
export const OFFICE_ADDRESS = 'NO 39 Olu Obansanjo Road, Ikoku Port Harcourt Shop 7';
export const WHATSAPP_PHONE = '2348066565282';
export const WHATSAPP_DISPLAY = '+234 806 656 5282';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export type PartCategory =
  | 'Hydraulics'
  | 'Undercarriage'
  | 'Ground Engaging'
  | 'Engine & Filtration';

export interface PartOption {
  id: string;
  label: string;
  partNumber: string;
  fitmentNote: string;
}

export interface PartSpec {
  label: string;
  value: string;
}

export interface CatSparePart {
  id: string;
  oemNumber: string;
  name: string;
  shortName: string;
  category: PartCategory;
  compatibleSeries: string;
  models: string[];
  weightKg: number;
  gradeLabel: string;
  availability: 'In Depot Stock' | 'Ready for Dispatch' | 'Sourced on Request';
  image: string;
  imageAlt: string;
  summary: string;
  materialLine: string;
  options: PartOption[];
  specs: PartSpec[];
  crossReferences: string[];
}

export interface FleetGroup {
  id: string;
  name: string;
  models: string[];
  stockedAssemblies: string[];
  typicalLeadTime: string;
}

export interface DispatchDesk {
  id: string;
  label: string;
  name: string;
  coverage: string;
  hours: string;
  dispatchWindow: string;
  services: string;
}

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  metric: string;
}

export const HERO_IMAGE = {
  src: heroWarehouseImg,
  alt: 'Anaco Global Resources & Services LTD heavy equipment spare parts warehouse with hydraulic piston pumps, track chains, engine cylinder liners, and forged bucket teeth.',
};

export const DEPOT_IMAGE = {
  src: depotInspectionImg,
  alt: 'Parts technician inspecting a precision-machined CAT final drive planetary gear assembly with calipers on a steel workbench.',
};

export const CAT_PARTS: CatSparePart[] = [
  {
    id: 'cat-main-hydraulic-pump',
    oemNumber: '259-0815',
    name: 'Main Hydraulic Piston Pump Assembly',
    shortName: 'Main Hydraulic Pump',
    category: 'Hydraulics',
    compatibleSeries: '320D · 323D · 324D · 325D Excavators',
    models: ['320D', '323D', '324D', '325D', '329D'],
    weightKg: 138.0,
    gradeLabel: 'OEM & Certified Spec',
    availability: 'In Depot Stock',
    image: hydraulicPumpImg,
    imageAlt: 'Heavy-duty cast-iron main hydraulic axial piston pump assembly with machined mounting flange on a concrete plinth.',
    summary:
      'Variable-displacement tandem axial piston pump engineered for Caterpillar C6.4 and C7 powered hydraulic excavators. Bench-checked for pressure holding, spline tolerance, and regulator response before dispatch.',
    materialLine: 'Forged Alloy Rotor · Cast-Iron Housing',
    options: [
      {
        id: 'opt-259-0815-oem',
        label: 'Genuine OEM Assembly',
        partNumber: '259-0815',
        fitmentNote: 'CAT 320D / 323D (C6.4 Engine)',
      },
      {
        id: 'opt-295-9429-after',
        label: 'OEM-Spec Heavy Replacement',
        partNumber: '295-9429',
        fitmentNote: 'CAT 324D / 325D / 329D',
      },
      {
        id: 'opt-315-4210-kit',
        label: 'Rotating Group & Seal Rebuild Kit',
        partNumber: '315-4210',
        fitmentNote: 'Complete internal valve plate & pistons',
      },
    ],
    specs: [
      { label: 'Primary OEM Ref', value: '259-0815 / 295-9429' },
      { label: 'Rated Pressure', value: '35.0 MPa (5,076 PSI)' },
      { label: 'Drive Spline', value: '14-Tooth Heavy Shaft' },
      { label: 'Flow Displacement', value: '2 × 212 L/min @ 1,800 RPM' },
      { label: 'Net Assembly Weight', value: '138.0 kg' },
      { label: 'Stock Grade', value: 'Genuine OEM & Tier-1 Spec' },
    ],
    crossReferences: ['259-0815', '295-9429', '315-4210', '235-4110'],
  },
  {
    id: 'cat-track-roller-chain',
    oemNumber: '196-9955',
    name: 'Heavy-Duty Track Link & Roller Assembly',
    shortName: 'Track Link & Roller',
    category: 'Undercarriage',
    compatibleSeries: 'D6R · D6T · D7G · 330D Track Systems',
    models: ['D6R', 'D6T', 'D7G', 'D8T', '330D'],
    weightKg: 84.5,
    gradeLabel: 'Deep-Hardened Forging',
    availability: 'In Depot Stock',
    image: trackUndercarriageImg,
    imageAlt: 'Forged steel track roller and sealed track link chain assembly with hardened pins on a concrete block.',
    summary:
      'Induction-hardened forged steel track chain links, salt-sealed pins and bushings, and double-flange bottom track rollers built for high-abrasion quarry, haul road, and earthworks service.',
    materialLine: 'Boron-Alloy Steel · Duo-Cone Floating Seals',
    options: [
      {
        id: 'opt-196-9955-link',
        label: 'Sealed & Lubricated Track Link Group (45 Links)',
        partNumber: '196-9955',
        fitmentNote: 'CAT D6R / D6T Standard & LGP',
      },
      {
        id: 'opt-163-4143-roller',
        label: 'Double-Flange Bottom Track Roller',
        partNumber: '163-4143',
        fitmentNote: 'CAT D6R / D6T / 330D Undercarriage',
      },
      {
        id: 'opt-3T-6541-pin',
        label: 'Master Pin & Bushing Service Set',
        partNumber: '3T-6541',
        fitmentNote: 'Field track splitting & re-pinning',
      },
    ],
    specs: [
      { label: 'Primary OEM Ref', value: '196-9955 / 163-4143' },
      { label: 'Case Hardness', value: '58–62 HRC Induction' },
      { label: 'Seal Architecture', value: 'Duo-Cone Metal Face Seals' },
      { label: 'Link Pitch', value: '203.2 mm (D6 Class)' },
      { label: 'Roller Weight', value: '84.5 kg' },
      { label: 'Lubrication', value: 'Factory Oil-Filled & Pressure Tested' },
    ],
    crossReferences: ['196-9955', '163-4143', '3T-6541', '6Y-1780'],
  },
  {
    id: 'cat-get-bucket-teeth',
    oemNumber: '1U-3352',
    name: 'J350 / J450 Forged Rock Bucket Teeth & Adapters',
    shortName: 'Forged Bucket Teeth',
    category: 'Ground Engaging',
    compatibleSeries: '320D · 336D · 950H · 966H Buckets',
    models: ['320D', '336D', '950H', '966H', '980H'],
    weightKg: 14.2,
    gradeLabel: 'Forged Alloy GET',
    availability: 'Ready for Dispatch',
    image: bucketTeethImg,
    imageAlt: 'Yellow forged steel excavator bucket rock teeth, weld-on adapters, and steel retainer pins on concrete.',
    summary:
      'High-impact forged alloy steel rock chisel tips, weld-on two-strap adapters, and horizontal pin-and-retainer sets engineered for granite excavation, trenching, and hardpan loading.',
    materialLine: 'Forged Cr-Mo Alloy Steel · 510 BHN',
    options: [
      {
        id: 'opt-1u3352-j350',
        label: 'J350 Rock Chisel Tip Set (Box of 5 + Pins)',
        partNumber: '1U-3352',
        fitmentNote: 'CAT 320D / 323D / 950H',
      },
      {
        id: 'opt-1u3452-j450',
        label: 'J450 Heavy Penetration Tip Set (Box of 5)',
        partNumber: '1U-3452',
        fitmentNote: 'CAT 330D / 336D / 966H',
      },
      {
        id: 'opt-6i6354-adapter',
        label: 'Weld-On Two-Strap J350 Adapter',
        partNumber: '6I-6354',
        fitmentNote: '40 mm–45 mm Bucket Lip Plate',
      },
    ],
    specs: [
      { label: 'Primary OEM Ref', value: '1U-3352 / 1U-3452' },
      { label: 'Brinell Hardness', value: '480–520 BHN Through-Hardened' },
      { label: 'Retainer Hardware', value: '8E-6358 Pin + 8E-6359 Washer' },
      { label: 'Pocket Fitment', value: 'J350 / J450 / J550 Series' },
      { label: 'Unit Tip Weight', value: '6.8 kg – 14.2 kg' },
      { label: 'Packaging', value: 'Individual or 5-Tip Crate' },
    ],
    crossReferences: ['1U-3352', '1U-3452', '6I-6354', '8E-6358'],
  },
  {
    id: 'cat-engine-overhaul-filter-kit',
    oemNumber: '359-0920',
    name: 'C7 / C9 / C15 Engine Liner & Filtration Kit',
    shortName: 'Engine & Filter Kit',
    category: 'Engine & Filtration',
    compatibleSeries: 'C6.6 · C7 · C9 · C13 · C15 Diesel',
    models: ['C7', 'C9', 'C15', '336D', '777F', '140M'],
    weightKg: 42.0,
    gradeLabel: 'OEM Rebuild Grade',
    availability: 'In Depot Stock',
    image: engineFilterKitImg,
    imageAlt: 'Diesel engine honed steel cylinder liner, heavy forged piston with connecting rod, and spin-on oil and fuel filter canisters.',
    summary:
      'Complete cylinder pack overhaul kits and 2-micron high-efficiency fuel, oil, and hydraulic filter packs for Caterpillar ACERT industrial and earthmoving diesel powerplants.',
    materialLine: 'Induction-Honed Cast Iron · Synthetic Media',
    options: [
      {
        id: 'opt-359-0920-c9',
        label: 'C9 Cylinder Liner & Piston Pack (Single Cylinder)',
        partNumber: '359-0920',
        fitmentNote: 'CAT 330D / 336D / D6T / 140M',
      },
      {
        id: 'opt-1r0749-filters',
        label: '500-Hour Full PM Filtration Bundle',
        partNumber: '1R-0749 / 1R-1808',
        fitmentNote: 'Fuel, Oil, Hydraulic & Primary Air',
      },
      {
        id: 'opt-238-2720-c15',
        label: 'C15 In-Frame Overhaul Gasket & Bearing Set',
        partNumber: '238-2720',
        fitmentNote: 'CAT D8T / 980H / 773F Aux',
      },
    ],
    specs: [
      { label: 'Primary OEM Ref', value: '359-0920 / 1R-1808' },
      { label: 'Fuel Filtration', value: '2-Micron Absolute Cellulose-Synthetic' },
      { label: 'Piston Crown', value: 'Forged Steel Monotherm' },
      { label: 'Liner Honing', value: 'Plateau-Honed Crosshatch' },
      { label: 'Kit Weight', value: '42.0 kg (Full Cylinder Pack)' },
      { label: 'Seal Kit Included', value: 'Viton Liner O-Rings & Head Bolts' },
    ],
    crossReferences: ['359-0920', '1R-1808', '1R-0749', '238-2720'],
  },
];

export const FLEET_GROUPS: FleetGroup[] = [
  {
    id: 'excavators',
    name: 'Hydraulic Excavators',
    models: ['320D / 320D2', '323D / 325D', '330D / 336D', '345D / 349D'],
    stockedAssemblies: [
      'Main Axial Piston Pumps (259-0815, 295-9429)',
      'Final Drive Travel Motors & Planetary Gears',
      'Boom, Arm & Bucket Hydraulic Cylinder Seal Kits',
      'J350 / J450 / J550 Bucket Teeth & Side Cutters',
    ],
    typicalLeadTime: 'Same-day depot pickup or 24–48 hr waybill dispatch',
  },
  {
    id: 'dozers',
    name: 'Track-Type Tractors (Dozers)',
    models: ['D6R / D6T', 'D7G / D7R', 'D8R / D8T', 'D9R'],
    stockedAssemblies: [
      'Sealed & Lubricated Track Link Chains',
      'Single & Double-Flange Track Rollers & Idlers',
      'Ripper Shanks, Cutting Edges & End Bits',
      'Torque Converter & Transmission Control Valves',
    ],
    typicalLeadTime: 'Same-day pallet loading for stocked undercarriage lines',
  },
  {
    id: 'loaders',
    name: 'Wheel Loaders & Graders',
    models: ['950H / 950GC', '966H / 966K', '980H / 988H', '140G / 140M'],
    stockedAssemblies: [
      'Circle Drive & Moldboard Wear Strips',
      'Articulation Hinge Pins & Center Bearings',
      'Brake Calipers, Accumulators & Steering Valves',
      'Bolt-On Reversible Cutting Edges & Corner Guards',
    ],
    typicalLeadTime: '24 hr dispatch across major construction corridors',
  },
  {
    id: 'engines',
    name: 'CAT Diesel Engines & Trucks',
    models: ['C6.4 / C6.6', 'C7 / C9 ACERT', 'C13 / C15 / C18', '773F / 777F'],
    stockedAssemblies: [
      'In-Frame Liner, Piston & Ring Overhaul Packs',
      'HEUI & Common-Rail Fuel Injectors & Transfer Pumps',
      '2-Micron Water Separator & Spin-On Filter Bundles',
      'Water Pumps, Thermostats & Turbocharger Cartridges',
    ],
    typicalLeadTime: 'Same-day courier for 500-hr and 2,000-hr PM kits',
  },
];

export const DISPATCH_DESKS: DispatchDesk[] = [
  {
    id: 'whatsapp-desk',
    label: 'WhatsApp Parts Desk',
    name: 'Direct Parts & OEM Cross-Reference Desk',
    coverage: 'All CAT Excavators, Dozers, Loaders & Diesel Engines',
    hours: 'Mon–Sat 07:30–19:00 · Emergency Site Support',
    dispatchWindow: 'Quote confirmation in 15–30 minutes via WhatsApp',
    services:
      'Send your CAT part number, machine model, or serial prefix on WhatsApp to confirm live stock and arrange dispatch.',
  },
  {
    id: 'fleet-supply',
    label: 'Fleet & Quarry Accounts',
    name: 'Bulk PM Kits & Site Container Supply',
    coverage: 'Scheduled maintenance contracts & multi-machine fleets',
    hours: 'Mon–Fri 08:00–17:30 · Dedicated Account Coordinator',
    dispatchWindow: 'Consolidated palletized freight within 24–48 hours',
    services:
      'Pre-staged 500-hour and 2,000-hour filter kits, undercarriage sets, and ground engaging tools matched to your fleet roster.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'r1',
    quote:
      'When a 336D main hydraulic pump went down mid-shift, Anaco Global confirmed the OEM part number on WhatsApp in twelve minutes and dispatched the replacement the same afternoon.',
    author: 'Ibrahim Danjuma',
    role: 'Plant & Fleet Superintendent',
    organization: 'Northline Civil & Quarry Works',
    metric: '12 min WhatsApp verification · 18 hr total downtime',
  },
  {
    id: 'r2',
    quote:
      'We source all our D6R undercarriage rollers, J450 rock teeth, and C9 filter bundles through Anaco Global. Every pin and seal kit matches factory tolerances out of the crate.',
    author: 'Chinedu Okafor',
    role: 'Chief Maintenance Engineer',
    organization: 'Meridian Earthmoving Contractors',
    metric: '14 CAT machines supported · Zero fitment returns',
  },
];
