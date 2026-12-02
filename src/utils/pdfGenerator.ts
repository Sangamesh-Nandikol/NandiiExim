export interface PdfSection {
  heading: string;
  lines: string[];
}

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '\u2013' || ch === '\u2014') return '-';
      if (ch === '\u2022') return '*';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length === 0 || (words.length === 1 && words[0] === '')) {
    return [''];
  }
  const result: string[] = [];
  let current = '';
  for (const word of words) {
    if (current.length === 0) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      result.push(current);
      current = word;
    }
  }
  if (current.length > 0) {
    result.push(current);
  }
  return result;
}

interface PdfLine {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  spacingAfter: number;
}

export function buildSimplePdfDocument(
  title: string,
  subtitle: string,
  sections: PdfSection[],
): Uint8Array {
  const allLines: PdfLine[] = [
    { text: title, font: 'F2', size: 18, spacingAfter: 8 },
    { text: subtitle, font: 'F1', size: 10, spacingAfter: 16 },
  ];

  for (const section of sections) {
    allLines.push({ text: section.heading, font: 'F2', size: 12, spacingAfter: 6 });
    for (const rawLine of section.lines) {
      const wrapped = wrapLine(rawLine, 84);
      for (const line of wrapped) {
        allLines.push({ text: line, font: 'F1', size: 10, spacingAfter: 4 });
      }
    }
    allLines.push({ text: '', font: 'F1', size: 10, spacingAfter: 8 });
  }

  // Paginate lines onto Letter pages (612 x 792 pt)
  const pages: string[][] = [];
  let currentOps: string[] = [];
  let y = 740;
  const bottomMargin = 56;

  const pushHeaderFooter = (pageNum: number) => {
    currentOps.push(
      `BT /F1 8 Tf 50 32 Td (NANDII EXIM | Sangli, Maharashtra, India | info@nandiiexim.com | Page ${pageNum}) Tj ET`,
    );
  };

  for (const item of allLines) {
    const lineHeight = item.size + item.spacingAfter;
    if (y - lineHeight < bottomMargin && currentOps.length > 0) {
      pushHeaderFooter(pages.length + 1);
      pages.push(currentOps);
      currentOps = [];
      y = 740;
    }

    if (item.text.length > 0) {
      currentOps.push(
        `BT /${item.font} ${item.size} Tf 50 ${y} Td (${escapePdfText(item.text)}) Tj ET`,
      );
    }
    y -= lineHeight;
  }

  if (currentOps.length > 0 || pages.length === 0) {
    pushHeaderFooter(pages.length + 1);
    pages.push(currentOps);
  }

  // Build PDF objects:
  // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold,
  // then for each page i: (5 + 2*i) Page, (6 + 2*i) Content stream
  const objects: string[] = [];
  const pageRefs: string[] = [];

  for (let i = 0; i < pages.length; i++) {
    const pageObjId = 5 + i * 2;
    pageRefs.push(`${pageObjId} 0 R`);
  }

  objects.push(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${pages.length} >>\nendobj\n`,
  );
  objects.push(
    `3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
  );
  objects.push(
    `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`,
  );

  for (let i = 0; i < pages.length; i++) {
    const pageObjId = 5 + i * 2;
    const contentObjId = 6 + i * 2;
    const streamBody = pages[i].join('\n');
    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`,
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamBody.length} >>\nstream\n${streamBody}\nendstream\nendobj\n`,
    );
  }

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    const padded = String(offsets[i]).padStart(10, '0');
    pdf += `${padded} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return new TextEncoder().encode(pdf);
}

export interface CatalogueItemForPdf {
  name: string;
  origin: string;
  hsCode: string;
  variety: string;
  packaging: string;
  targetMarkets: string;
}

export function createCompanyProfilePdf(): Uint8Array {
  return buildSimplePdfDocument(
    'NANDII EXIM - Corporate Trade Profile',
    'Connecting Indian Quality with Global Markets | www.nandiiexim.com | info@nandiiexim.com',
    [
      {
        heading: '1. Company Overview',
        lines: [
          'Company Name: NANDII EXIM',
          'Location: Sangli, Maharashtra, India',
          'Business Model: Merchant Exporter and International Trading Company',
          'Target Customers: Importers, Distributors, Wholesalers, Retailers, and Manufacturers',
          'Core Focus: Agricultural products, food commodities, and general international sourcing.',
        ],
      },
      {
        heading: '2. Vision, Mission & Core Values',
        lines: [
          'Vision: To establish NANDII EXIM as a recognised international trading partner connecting Indian suppliers with buyers across global markets.',
          'Mission: To facilitate international trade by offering quality-focused sourcing, competitive commercial solutions, and professional buyer-supplier relationships.',
          'Core Values: Quality and consistency | Business transparency | Customer relationships | Responsible sourcing | Long-term partnerships.',
        ],
      },
      {
        heading: '3. Service Categories',
        lines: [
          '- Agricultural product exports (raisins, grapes, pomegranates, rice, chillies, pulses)',
          '- Processed food and food commodity exports',
          '- Industrial and general merchandise sourcing',
          '- Bulk commodity trading',
          '- International supplier sourcing',
          '- Export documentation and shipment coordination',
        ],
      },
      {
        heading: '4. Export Workflow & Compliance Transparency',
        lines: [
          'Step 1: Buyer enquiry and requirement review',
          'Step 2: Product sourcing and commercial quotation',
          'Step 3: Pre-dispatch quality inspection and buyer approval',
          'Step 4: Export packaging and consignment documentation',
          'Step 5: Sea/air shipment and delivery coordination',
          'Compliance Note: Product specifications are verified per actual batch and supplier prior to shipment. Statutory registrations (IEC, GST, APEDA RCMC) are shared strictly upon official issuance and verification.',
        ],
      },
    ],
  );
}

export function createProductCataloguePdf(items: CatalogueItemForPdf[]): Uint8Array {
  const sections: PdfSection[] = [
    {
      heading: 'Buyer Notice',
      lines: [
        'All commodity specifications (moisture, colour, grading, and residue compliance) are verified per actual export batch prior to shipment. Custom packaging and private-label options are available on confirmed contract.',
      ],
    },
    ...items.map((item) => ({
      heading: `${item.name} (HS Code: ${item.hsCode})`,
      lines: [
        `Origin: ${item.origin}`,
        `Varieties / Grades: ${item.variety}`,
        `Export Packaging: ${item.packaging}`,
        `Key Markets: ${item.targetMarkets}`,
      ],
    })),
  ];

  return buildSimplePdfDocument(
    'NANDII EXIM - Export Product Catalogue',
    'Agricultural Products, Food Commodities & Global Sourcing | info@nandiiexim.com',
    sections,
  );
}
