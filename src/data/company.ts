export interface ServiceCategory {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ExportProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ComplianceItem {
  item: string;
  status: 'Active / Verified' | 'Upon Issuance' | 'Per Consignment' | 'Internal / Private';
  presentation: string;
}

export interface MarketRegion {
  id: string;
  region: string;
  countries: string;
  focusProducts: string;
  corridorNotes: string;
}

export interface InsightArticle {
  slug: string;
  category: string;
  publishedDate: string;
  readTime: string;
  title: string;
  excerpt: string;
  keyTakeaways: string[];
  body: string[];
}

export const COMPANY_INFO = {
  name: 'NANDII EXIM',
  tagline: 'Connecting Indian Quality with Global Markets.',
  location: 'Sangli, Maharashtra, India',
  email: 'info@nandiiexim.com',
  website: 'www.nandiiexim.com',
  whatsappNumber: '919800000000',
  whatsappDisplay: 'WhatsApp Trade Desk',
  businessModel: 'Merchant Exporter and International Trading Company',
  targetCustomers: 'Importers, distributors, wholesalers, retailers and manufacturers',
  heroImage: '/src/assets/images/hero_export_logistics_1796239896653.jpg',
};

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Direct Sourcing',
    subtitle: 'Supplier and farmer network',
    description:
      'Located in Sangli, Maharashtra, we work directly with regional farming belts, grape packhouses, raisin processors, and vetted Indian mills.',
  },
  {
    number: '02',
    title: 'Quality Focus',
    subtitle: 'Product specifications and checks',
    description:
      'Every export quotation defines clear grade, moisture, and packaging parameters—verified per batch prior to container loading.',
  },
  {
    number: '03',
    title: 'Export Coordination',
    subtitle: 'Shipping and documentation support',
    description:
      'End-to-end coordination of pre-shipment inspection, phytosanitary clearance, customs documentation, and sea or air freight.',
  },
  {
    number: '04',
    title: 'Global Trade',
    subtitle: 'International buyer relationships',
    description:
      'Built for long-term B2B supply partnerships across the GCC, Europe, Africa, and Asia with transparent communication.',
  },
];

export const EXPORT_PROCESS_STEPS: ExportProcessStep[] = [
  {
    step: '01',
    title: 'Buyer enquiry and requirement',
    detail:
      'Receive product grade, target volume, packaging format, destination port, and preferred Incoterms via structured RFQ.',
  },
  {
    step: '02',
    title: 'Product sourcing and quotation',
    detail:
      'Match requirements with qualified suppliers or mills and issue a clear FOB/CIF commercial quotation with batch lead times.',
  },
  {
    step: '03',
    title: 'Quality inspection and approval',
    detail:
      'Conduct lot-level checks for moisture, sizing, colour, and laboratory compliance, sharing inspection photos or third-party reports.',
  },
  {
    step: '04',
    title: 'Packaging and export documentation',
    detail:
      'Complete export-grade palletisation or bagging along with Commercial Invoice, Packing List, Certificate of Origin, and Phytosanitary papers.',
  },
  {
    step: '05',
    title: 'Shipment and delivery coordination',
    detail:
      'Coordinate inland transit, Nhava Sheva (JNPT) or airport customs clearance, Bill of Lading issuance, and destination arrival updates.',
  },
];

export const SERVICES_LIST: ServiceCategory[] = [
  {
    number: '01',
    title: 'Agricultural Product Exports',
    summary:
      'Primary sourcing and export of Sangli golden raisins, fresh table grapes, Bhagwa pomegranates, Basmati and non-Basmati rice, whole red chillies, and Indian pulses.',
    deliverables: [
      'Direct farm-belt & packhouse procurement in Maharashtra and key Indian mandis',
      'Batch-specific moisture, Brix, sizing, and residue verification',
      'Cold-chain reefer & dry container export coordination',
    ],
  },
  {
    number: '02',
    title: 'Processed Food & Food Commodity Exports',
    summary:
      'Supply of dehydrated vegetables, jaggery, ground spices, and value-added food ingredients sourced from audited Indian food processors.',
    deliverables: [
      'Food-grade export packaging in bulk drums, master cartons, or buyer-specified bags',
      'Supplier FSSAI / HACCP facility documentation checks',
      'Mixed-SKU container consolidation for food distributors',
    ],
  },
  {
    number: '03',
    title: 'Industrial & General Merchandise Sourcing',
    summary:
      'Structured B2B procurement beyond agriculture—identifying reliable Indian manufacturers for industrial consumables, packaging materials, and general merchandise.',
    deliverables: [
      'Vendor shortlisting and manufacturing capability assessment',
      'Pre-production sample evaluation and commercial negotiation',
      'Quality assurance aligned to buyer technical drawings or specs',
    ],
  },
  {
    number: '04',
    title: 'Bulk Commodity Trading',
    summary:
      'Merchant export execution for full-container-load (FCL) and recurring bulk contracts tailored to regional wholesalers and food processors.',
    deliverables: [
      'Transparent FOB Indian Port, CFR, and CIF destination pricing',
      'Flexible contract scheduling aligned to crop cycles',
      'Dedicated trade desk coordination from booking to Bill of Lading',
    ],
  },
  {
    number: '05',
    title: 'International Supplier Sourcing',
    summary:
      'On-the-ground sourcing representation in India for overseas importers seeking trusted domestic suppliers without maintaining a local office.',
    deliverables: [
      'Regional supplier discovery across Maharashtra, Gujarat, Andhra Pradesh & North India',
      'Independent lot verification and sample dispatch via courier',
      'Consolidation of multiple Indian origin products into single shipments',
    ],
  },
  {
    number: '06',
    title: 'Export Documentation & Shipment Coordination',
    summary:
      'Comprehensive trade administration in coordination with licensed customs house agents (CHAs), inspection agencies, and freight forwarders.',
    deliverables: [
      'Commercial Invoice, Packing List, Certificate of Origin & Bill of Lading',
      'Phytosanitary, fumigation & third-party inspection coordination (SGS/Geo-Chem on request)',
      'Port-to-port ocean and air freight tracking',
    ],
  },
];

export const COMPLIANCE_MATRIX: ComplianceItem[] = [
  {
    item: 'Business Entity & Head Office',
    status: 'Active / Verified',
    presentation: 'NANDII EXIM, Merchant Exporter & International Trading — Sangli, Maharashtra, India.',
  },
  {
    item: 'Import Export Code (IEC)',
    status: 'Upon Issuance',
    presentation:
      'Displayed publicly upon verification and provided directly during commercial buyer onboarding.',
  },
  {
    item: 'GST Registration',
    status: 'Upon Issuance',
    presentation: 'Included on commercial tax invoices and export filings where applicable.',
  },
  {
    item: 'APEDA RCMC',
    status: 'Upon Issuance',
    presentation: 'Published strictly following official issuance; never displayed prematurely.',
  },
  {
    item: 'Batch & Facility Quality Certificates',
    status: 'Per Consignment',
    presentation:
      'Phytosanitary Certificate, Fumigation, FSSAI / supplier facility compliance, and third-party lab testing issued per actual export lot.',
  },
  {
    item: 'AD Code (Bank Port Registration)',
    status: 'Internal / Private',
    presentation: 'Maintained for customs EDI clearance at port of loading; not advertised publicly.',
  },
];

export const EXPORT_MARKETS: MarketRegion[] = [
  {
    id: 'gcc',
    region: 'Middle East & GCC',
    countries: 'United Arab Emirates (Dubai / Jebel Ali), Saudi Arabia, Oman, Qatar, Bahrain',
    focusProducts: 'Sangli Golden Raisins, Fresh Grapes, Bhagwa Pomegranates, Basmati Rice, Pulses',
    corridorNotes:
      'Short ocean transit from Nhava Sheva (JNPT) to Jebel Ali and Dammam (typically 4–8 days), ideal for fresh produce reefers and recurring dry-cargo food distribution.',
  },
  {
    id: 'europe',
    region: 'Europe & United Kingdom',
    countries: 'Netherlands (Rotterdam), Germany, United Kingdom, Belgium',
    focusProducts: 'Fresh Seedless Grapes, Pomegranates, Golden Raisins, Select Spices',
    corridorNotes:
      'Strict adherence to EU/UK MRL residue standards, GlobalG.A.P.-aligned packhouse sourcing, and cold-chain documentation for Rotterdam and London gateway arrivals.',
  },
  {
    id: 'africa',
    region: 'Africa',
    countries: 'Kenya, Tanzania, South Africa, Nigeria, Ghana, Egypt',
    focusProducts: 'Non-Basmati & Basmati Rice, Pulses, Whole Red Chillies, General Merchandise',
    corridorNotes:
      'Competitive 20ft FCL commodity sourcing, moisture-protected export bagging, and pre-shipment inspection compliance (PVOC / SONCAP coordination where required).',
  },
  {
    id: 'asia',
    region: 'South & Southeast Asia',
    countries: 'Malaysia, Singapore, Sri Lanka, Indonesia, Vietnam, Bangladesh',
    focusProducts: 'Whole Red Chillies, Golden Raisins, Pomegranates, Pulses & Spices',
    corridorNotes:
      'Direct regional maritime connectivity from western and southern Indian ports supporting agile container volumes and mixed foodstuff consignments.',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'sangli-golden-raisins-grading-moisture',
    category: 'Product Intelligence',
    publishedDate: 'November 2026',
    readTime: '4 min read',
    title: 'Evaluating Moisture, Colour & SO2 Specs When Importing Sangli Golden Raisins',
    excerpt:
      'Why importers in Dubai and Riyadh inspect batch-level moisture readings, berry count per 100g, and food-grade inner liners before confirming FCL contracts.',
    keyTakeaways: [
      'Sangli district in Maharashtra is India’s primary hub for shade-dried and golden seedless raisin processing.',
      'Importers should confirm agreed moisture percentage, oil/non-oil finish, and stemless cleaning tolerances in the proforma specification.',
      'Sulphur dioxide (SO2) limits vary by destination market (GCC vs EU), making lot-specific lab testing essential.',
    ],
    body: [
      'Sangli, Maharashtra accounts for a major share of India’s commercial raisin production thanks to its dry post-harvest climate and established grape-drying infrastructure. For international wholesalers and bakery manufacturers, consistent colour and texture start with batch-level sorting rather than generic grade labels.',
      'Before issuing a purchase order, buyers should verify three objective parameters on each lot: moisture range (which governs shelf stability during sea transit), colour uniformity (bright golden yellow without dark caramelisation), and foreign-matter / cap-stem tolerance.',
      'At NANDII EXIM, we coordinate pre-dispatch lot checks with Sangli processors and avoid publishing generic one-size-fits-all numbers—confirming exact tolerances on the commercial specification sheet prior to packing in 5 kg, 10 kg, or 25 kg lined cartons.',
    ],
  },
  {
    slug: 'cold-chain-indian-table-grapes-europe-gcc',
    category: 'Logistics & Cold Chain',
    publishedDate: 'November 2026',
    readTime: '5 min read',
    title: 'Cold-Chain Disciplines for Shipping Indian Table Grapes to Netherlands & UAE',
    excerpt:
      'From orchard harvest timing and forced-air pre-cooling to SO2 pad placement and reefer container settings at Nhava Sheva.',
    keyTakeaways: [
      'Pre-cooling table grapes rapidly after harvest preserves rachis greenness and berry firmness.',
      'Export cartons commonly use 4.5 kg or 5 kg configurations (punnet or loose-pack) with dual-release SO2 pads.',
      'European buyers require strict MRL residue screening prior to packhouse dispatch.',
    ],
    body: [
      'Fresh Sonaka and Thompson seedless grapes require unbroken temperature discipline from the Maharashtra vineyard to the receiving warehouse in Rotterdam or Dubai. Delays between harvest and forced-air pre-cooling quickly show up as stem browning or berry shatter upon arrival.',
      'Export-ready packhouses grade berries for diameter, natural bloom, and Brix sugar levels before packing into 500g vented punnets or 4.5 kg / 5 kg master cartons. Each carton is fitted with food-safe liners and SO2 pads tailored to transit duration.',
      'NANDII EXIM coordinates packhouse scheduling, phytosanitary inspection, and reefer stuffing timelines so buyers receive accurate container departure and temperature-log documentation.',
    ],
  },
  {
    slug: 'export-documentation-guide-indian-commodities',
    category: 'Trade Compliance',
    publishedDate: 'October 2026',
    readTime: '4 min read',
    title: 'Essential Export Documentation Checklist for Importers Sourcing from India',
    excerpt:
      'A practical guide to Commercial Invoices, Phytosanitary Certificates, Certificates of Origin, and batch verification for smooth customs clearance.',
    keyTakeaways: [
      'Verify HS Codes and exact consignee wording on draft Commercial Invoices and Packing Lists before vessel sailing.',
      'Agricultural consignments typically require Phytosanitary Certificates and, for grains/spices, fumigation records.',
      'Transparent exporters separate active entity details from consignment-level certificates.',
    ],
    body: [
      'Smooth customs clearance at Jebel Ali, Dammam, Rotterdam, or Mombasa depends on document accuracy long before the vessel berths. Even minor discrepancies in HS codes, net/gross weights, or consignee tax IDs can trigger costly port demurrage.',
      'Every standard agricultural shipment from India involves a coordinated set of core documents: Commercial Invoice, detailed Packing List, Bill of Lading or Airway Bill, Certificate of Origin, and Phytosanitary Certificate issued by the plant quarantine authority.',
      'For buyers requesting third-party quality assurance, pre-shipment inspection certificates (such as moisture, aflatoxin, or broken-grain reports) are arranged at the loading warehouse prior to container sealing.',
    ],
  },
];

export type LegalDocKey = 'privacy' | 'terms' | 'shipping-payment' | 'disclaimer';

export interface LegalDoc {
  key: LegalDocKey;
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCS: Record<LegalDocKey, LegalDoc> = {
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you submit a Request for Quotation (RFQ) or commercial enquiry on www.nandiiexim.com, we collect your business contact details (name, company name, business email, phone/WhatsApp, destination country, and product requirements) strictly for trade communication and quotation preparation.',
      },
      {
        heading: '2. Use & Storage of Business Enquiries',
        body: 'Enquiry records are used exclusively by NANDII EXIM to evaluate sourcing availability, prepare proforma quotations, and provide buyer enquiry tracking. We do not sell, rent, or distribute buyer contact information to unrelated third parties.',
      },
      {
        heading: '3. Contact for Data Requests',
        body: 'To update or request deletion of your submitted business enquiry data, please write to info@nandiiexim.com with your enquiry reference number.',
      },
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms and Conditions',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: '1. B2B Commercial Nature of Website',
        body: 'This website provides corporate and product information for business-to-business (B2B) international trade enquiries. Product descriptions on this site constitute an invitation to treat and do not represent a binding offer or guaranteed inventory.',
      },
      {
        heading: '2. Specification Verification',
        body: 'Agricultural and commodity specifications—including moisture, size grading, colour, and packaging—are confirmed strictly on a batch-by-batch basis via formal Proforma Invoice or Sales Contract agreed between NANDII EXIM and the buyer.',
      },
      {
        heading: '3. Governing Law',
        body: 'Commercial transactions conducted with NANDII EXIM are governed by the terms stated in the executed Sales Contract and applicable Indian export regulations.',
      },
    ],
  },
  'shipping-payment': {
    key: 'shipping-payment',
    title: 'Shipping & Payment Terms',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: '1. Incoterms & Logistics',
        body: 'Quotations are typically structured on FOB (Nhava Sheva / Mundra / Indian Port of Loading), CFR, or CIF destination port basis under Incoterms 2020, depending on buyer preference and cargo type (dry FCL, reefer, or air freight).',
      },
      {
        heading: '2. Commercial Payment Instruments',
        body: 'Accepted payment methods—such as irrevocable Letter of Credit (L/C) at sight from prime banks or Telegraphic Transfer (T/T) advance/against shipping document schedules—are agreed explicitly in each Proforma Invoice prior to order confirmation.',
      },
      {
        heading: '3. Pre-Shipment Inspection',
        body: 'Independent third-party pre-shipment inspection (e.g., SGS or buyer-nominated surveyor) can be arranged at buyer or mutually agreed cost prior to container sealing.',
      },
    ],
  },
  disclaimer: {
    key: 'disclaimer',
    title: 'Trade & Compliance Disclaimer',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: '1. Batch-Verified Specifications',
        body: 'Natural agricultural produce varies by harvest season, weather, and regional growing conditions. Indicative product parameters presented on this website are subject to verification for each actual lot and supplier before shipment.',
      },
      {
        heading: '2. Statutory Registrations & Export Policy',
        body: 'Export eligibility for regulated commodities (such as specific rice or pulse categories) remains subject to prevailing Government of India / DGFT notifications at the time of shipment. Official registration numbers are displayed strictly after issuance and verification.',
      },
    ],
  },
};
