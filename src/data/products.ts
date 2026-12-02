export type ProductCategory =
  | 'Fresh Produce'
  | 'Dried Fruits & Spices'
  | 'Grains & Pulses'
  | 'General Sourcing';

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  hsCode: string;
  origin: string;
  variety: string;
  colour: string;
  moisture: string;
  packaging: string;
  supplyCapacity: string;
  minimumOrder: string;
  certifications: string;
  targetMarkets: string;
  image?: string;
  visualKind?: 'pulses-spec' | 'custom-sourcing';
  seoKeyword: string;
  summary: string;
  commercialNotes: string[];
  seasonality: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'golden-raisins',
    name: 'Sangli Golden Raisins',
    shortName: 'Golden Raisins',
    category: 'Dried Fruits & Spices',
    hsCode: '080620',
    origin: 'Sangli, Maharashtra, India',
    variety: 'Golden seedless (Sonaka / Thompson base)',
    colour: 'Golden yellow',
    moisture: 'As per agreed buyer specification (batch-verified)',
    packaging: '5 kg / 10 kg / 25 kg corrugated export cartons with food-grade inner liner',
    supplyCapacity: 'Based on seasonal harvest and processor availability',
    minimumOrder: 'On enquiry (trial & FCL consolidated lots)',
    certifications: 'Applicable product & facility certificates per consignment',
    targetMarkets: 'UAE, Saudi Arabia, Oman, Europe, Malaysia',
    image: '/src/assets/images/product_golden_raisins_1796239896525.jpg',
    seoKeyword: 'Golden raisins exporter India',
    summary:
      'Sourced directly from Sangli’s primary raisin-processing belt in Maharashtra with lot-by-lot grading for colour uniformity, size, and moisture.',
    commercialNotes: [
      'Available in sorted A-grade and commercial bakery grades depending on buyer application.',
      'Sulphur treatment levels (SO2 ppm) disclosed and tested against destination import thresholds.',
      'Pre-dispatch visual inspection and moisture verification performed for every batch.',
    ],
    seasonality: 'Primary harvest March–May; cold-stored supply coordinated year-round.',
  },
  {
    slug: 'fresh-grapes',
    name: 'Fresh Table Grapes',
    shortName: 'Fresh Grapes',
    category: 'Fresh Produce',
    hsCode: '080610',
    origin: 'Sangli & Nashik belt, Maharashtra, India',
    variety: 'Sonaka, Super Sonaka, Thompson Seedless (as available)',
    colour: 'Natural fresh green with intact bloom',
    moisture: 'Fresh fruit — Brix, berry diameter, and firmness verified per lot',
    packaging: '4.5 kg / 5 kg vented cartons, 500 g punnets (10 x 500 g) or loose-pack pouches',
    supplyCapacity: 'Based on seasonal harvest and packhouse booking',
    minimumOrder: 'On enquiry (reefer container or air-freight trial)',
    certifications: 'Phytosanitary certificate, residue analysis & packhouse compliance as applicable',
    targetMarkets: 'Netherlands, United Kingdom, UAE, Saudi Arabia, Southeast Asia',
    image: '/src/assets/images/product_fresh_grapes_1796239896739.jpg',
    seoKeyword: 'Fresh grapes exporter India',
    summary:
      'Export-grade seedless table grapes sourced from Maharashtra packhouses with forced-air pre-cooling and reefer cold-chain coordination.',
    commercialNotes: [
      'Berry size calibration (typically 16 mm+ / 18 mm+ per grade) and Brix sweetness checks prior to stuffing.',
      'SO2 dual-release pads and breathable liners fitted inside export cartons to preserve stem freshness.',
      'Coordinated reefer dispatch via Nhava Sheva (JNPT) port or air cargo for time-sensitive orders.',
    ],
    seasonality: 'Export harvest window typically January through April.',
  },
  {
    slug: 'pomegranates',
    name: 'Fresh Indian Pomegranates',
    shortName: 'Pomegranates',
    category: 'Fresh Produce',
    hsCode: '081090',
    origin: 'Maharashtra (Sangli / Solapur belt), India',
    variety: 'Bhagwa and Keshari varieties (as available)',
    colour: 'Glossy deep ruby red skin with crimson arils',
    moisture: 'Fresh fruit — weight calibration & internal quality checked per lot',
    packaging: '3.5 kg / 4 kg / 5 kg telescopic ventilated export cartons',
    supplyCapacity: 'Based on orchard harvest cycles',
    minimumOrder: 'On enquiry',
    certifications: 'Phytosanitary certificate & pre-shipment inspection as required',
    targetMarkets: 'UAE, Saudi Arabia, Netherlands, UK, Qatar, Bangladesh',
    image: '/src/assets/images/product_pomegranates_1796239898021.jpg',
    seoKeyword: 'Indian pomegranate supplier',
    summary:
      'Hand-selected Bhagwa and Keshari pomegranates graded for uniform fruit weight, clean skin finish, and cold-chain shelf stability.',
    commercialNotes: [
      'Graded by fruit count per carton (e.g., 8, 10, 12, or 15 count) according to destination retail preference.',
      'Each fruit inspected for blemish-free rind before cushioned tray packing.',
      'Temperature-controlled logistics arranged for sea reefer and air shipments.',
    ],
    seasonality: 'Available across multiple Maharashtra harvest flushes (peak Aug–Mar).',
  },
  {
    slug: 'rice',
    name: 'Indian Basmati & Non-Basmati Rice',
    shortName: 'Rice',
    category: 'Grains & Pulses',
    hsCode: '100630',
    origin: 'Punjab, Haryana & regional Indian milling hubs',
    variety: '1121 Basmati (Steam/Sella/Raw), Traditional Basmati, Sona Masoori & IR64',
    colour: 'Creamy white, silky white, or golden parboiled (per grade)',
    moisture: 'As per agreed contract specification & milled batch report',
    packaging: '5 kg / 10 kg / 25 kg / 50 kg PP woven, BOPP, non-woven, or jute bags',
    supplyCapacity: 'Based on mill allocation and export policy compliance',
    minimumOrder: 'On enquiry (LCL / 20ft FCL container)',
    certifications: 'Phytosanitary, fumigation, Certificate of Origin & mill lab report',
    targetMarkets: 'Saudi Arabia, UAE, Iraq, East & West Africa, Europe',
    image: '/src/assets/images/product_basmati_rice_1796239897597.jpg',
    seoKeyword: 'Indian rice exporter',
    summary:
      'Aromatic aged Basmati and dependable Non-Basmati rice varieties supplied directly from vetted mills with strict broken-percentage control.',
    commercialNotes: [
      'Detailed lot checks for average grain length, broken grain percentage, chalkiness, and foreign matter.',
      'Private-label buyer branding and custom retail bag sizes supported for container orders.',
      'Export documentation prepared in strict alignment with current Indian trade regulations.',
    ],
    seasonality: 'Year-round milling supply subject to current crop and trade guidelines.',
  },
  {
    slug: 'red-chilli',
    name: 'Indian Whole Red Chilli',
    shortName: 'Red Chilli',
    category: 'Dried Fruits & Spices',
    hsCode: '090421',
    origin: 'Guntur, Byadgi & Maharashtra sourcing networks, India',
    variety: 'S17 Teja, S4 Sanam, Byadgi (with stem or stemless)',
    colour: 'Rich crimson red (ASTA colour value verified per lot)',
    moisture: 'As per agreed export specification',
    packaging: '5 kg / 10 kg / 25 kg jute sacks, multi-wall kraft, or PP export bags',
    supplyCapacity: 'Based on harvest and cold-storage stock availability',
    minimumOrder: 'On enquiry',
    certifications: 'Applicable spice quality, phytosanitary & residue screening per shipment',
    targetMarkets: 'UAE, Sri Lanka, Malaysia, Indonesia, Thailand, Europe',
    image: '/src/assets/images/product_red_chilli_pulses_1796239899443.jpg',
    seoKeyword: 'Red chilli exporter India',
    summary:
      'Sun-dried whole red chillies spanning high-pungency Teja and rich-colour Byadgi varieties for spice processors and wholesale foodservice.',
    commercialNotes: [
      'Lot-specific verification for Scoville Heat Units (SHU), ASTA colour, moisture, and foreign matter.',
      'Available whole with stem, stemless (teja/sanam), or crushed flake specifications on request.',
      'Pre-shipment aflatoxin and pesticide residue screening arranged through accredited labs.',
    ],
    seasonality: 'New crop arrivals Jan–Apr; cold-storage inventory coordinated year-round.',
  },
  {
    slug: 'pulses',
    name: 'Indian Pulses & Lentils',
    shortName: 'Pulses',
    category: 'Grains & Pulses',
    hsCode: '0713',
    origin: 'Maharashtra, Madhya Pradesh & Rajasthan, India',
    variety: 'Toor Dal (Pigeon Pea), Chana Dal, Kabuli Chickpeas, Moong & Urad',
    colour: 'Natural golden yellow, creamy beige, or green (variety dependent)',
    moisture: 'As per agreed export specification',
    packaging: '25 kg / 50 kg PP woven or laminated export sacks',
    supplyCapacity: 'Based on domestic availability & export permissions',
    minimumOrder: 'On enquiry',
    certifications: 'Phytosanitary certificate, Certificate of Origin & pre-shipment inspection',
    targetMarkets: 'UAE, Saudi Arabia, Singapore, Sri Lanka, East Africa',
    visualKind: 'pulses-spec',
    seoKeyword: 'Indian pulses bulk supplier',
    summary:
      'Cleaned, machine-sortexed Indian pulses and split dals sourced from regional processing clusters for wholesale and ethnic retail distribution.',
    commercialNotes: [
      'Sortex-cleaned batches checked for split integrity, admixture limits, and uniform grain size.',
      'Available in oiled or un-oiled dal specifications depending on destination market standards.',
      'Container stuffing supervised with moisture-barrier lining when required for sea transit.',
    ],
    seasonality: 'Year-round procurement subject to prevailing Indian export guidelines.',
  },
  {
    slug: 'other-products',
    name: 'Processed Foods & General Merchandise',
    shortName: 'Other Products',
    category: 'General Sourcing',
    hsCode: 'Product-specific (HS Ch. 07–21 / General Trade)',
    origin: 'Verified Indian processors & manufacturers',
    variety: 'Dehydrated onion & garlic, organic jaggery, ground spices, and general B2B merchandise',
    colour: 'Per contracted product specification',
    moisture: 'Per manufacturer technical datasheet',
    packaging: 'Bulk drums, corrugated master cartons, HDPE bags, or OEM retail packaging',
    supplyCapacity: 'Sourced per confirmed buyer requirement',
    minimumOrder: 'On enquiry',
    certifications: 'Applicable FSSAI, ISO/HACCP supplier facility & export documents',
    targetMarkets: 'GCC, Africa, Europe, Asia-Pacific',
    visualKind: 'custom-sourcing',
    seoKeyword: 'Agricultural products exporter India',
    summary:
      'Custom B2B sourcing across Indian processed food ingredients, regional agri-commodities, and verified industrial or general merchandise.',
    commercialNotes: [
      'Supplier identification, factory/processor verification, and sample consolidation prior to commercial order.',
      'Multi-item container consolidation available for importers purchasing mixed Indian food SKUs.',
      'Full export documentation, customs coordination, and freight forwarding support.',
    ],
    seasonality: 'Year-round sourcing on buyer specification.',
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function filterProductsByCategory(
  items: ProductItem[],
  category: ProductCategory | 'All',
): ProductItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}
