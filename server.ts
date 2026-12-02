import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import dotenv from 'dotenv';
import {
  formatRfqStatusStep,
  generateRfqReference,
  validateRfqInput,
  type RfqRecord,
} from './src/utils/rfqValidation.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const RFQ_FILE = path.join(DATA_DIR, 'rfq-enquiries.json');

const SEED_ENQUIRIES: RfqRecord[] = [
  {
    referenceCode: 'NX-2026-1001',
    product: 'Sangli Golden Raisins',
    quantity: '1–5 MT',
    destinationCountry: 'United Arab Emirates (Jebel Ali)',
    buyerType: 'Importer / Wholesaler',
    incoterm: 'CIF',
    companyName: 'Al Noor Foodstuff Trading LLC (Sample Record)',
    businessEmail: 'procurement@example-importer.ae',
    phone: '+971 50 000 0000',
    additionalRequirements: 'Sample demonstration record: 10 kg export cartons, moisture check report.',
    status: 'quotation_prepared',
    createdAt: '2026-11-28T09:15:00.000Z',
    updatedAt: '2026-11-29T14:30:00.000Z',
  },
];

function ensureStore(): RfqRecord[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(RFQ_FILE)) {
      fs.writeFileSync(RFQ_FILE, JSON.stringify(SEED_ENQUIRIES, null, 2), 'utf8');
      return [...SEED_ENQUIRIES];
    }
    const raw = fs.readFileSync(RFQ_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as RfqRecord[];
    }
  } catch (err) {
    console.error('Failed to read RFQ store, using seed data:', err);
  }
  return [...SEED_ENQUIRIES];
}

function saveStore(records: RfqRecord[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(RFQ_FILE, JSON.stringify(records, null, 2), 'utf8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'NANDII EXIM Trade Portal' });
  });

  app.post('/api/rfq', (req, res) => {
    const body = req.body ?? {};
    const validation = validateRfqInput({
      product: String(body.product || ''),
      quantity: String(body.quantity || ''),
      destinationCountry: String(body.destinationCountry || ''),
      buyerType: String(body.buyerType || ''),
      incoterm: String(body.incoterm || 'FOB Nhava Sheva'),
      companyName: String(body.companyName || ''),
      businessEmail: String(body.businessEmail || ''),
      phone: String(body.phone || ''),
      additionalRequirements: String(body.additionalRequirements || ''),
      spamAnswer: String(body.spamAnswer ?? ''),
      expectedSpamAnswer: Number(body.expectedSpamAnswer ?? 11),
      honeypot: String(body.honeypot || ''),
    });

    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted enquiry fields.',
        errors: validation.errors,
      });
    }

    const records = ensureStore();
    let referenceCode = generateRfqReference(new Date());
    while (records.some((r) => r.referenceCode === referenceCode)) {
      referenceCode = generateRfqReference(new Date(), Math.floor(Math.random() * 9000));
    }

    const now = new Date().toISOString();
    const newRecord: RfqRecord = {
      referenceCode,
      product: String(body.product).trim(),
      quantity: String(body.quantity).trim(),
      destinationCountry: String(body.destinationCountry).trim(),
      buyerType: String(body.buyerType).trim(),
      incoterm: String(body.incoterm || 'FOB Nhava Sheva').trim(),
      companyName: String(body.companyName).trim(),
      businessEmail: String(body.businessEmail).trim(),
      phone: String(body.phone || '').trim(),
      additionalRequirements: String(body.additionalRequirements || '').trim(),
      status: 'received',
      createdAt: now,
      updatedAt: now,
    };

    records.unshift(newRecord);
    saveStore(records);

    return res.status(201).json({
      ok: true,
      referenceCode,
      record: {
        referenceCode: newRecord.referenceCode,
        product: newRecord.product,
        quantity: newRecord.quantity,
        destinationCountry: newRecord.destinationCountry,
        buyerType: newRecord.buyerType,
        incoterm: newRecord.incoterm,
        companyName: newRecord.companyName,
        status: newRecord.status,
        statusMeta: formatRfqStatusStep(newRecord.status),
        createdAt: newRecord.createdAt,
      },
      routedTo: 'info@nandiiexim.com',
    });
  });

  app.get('/api/rfq/:refCode', (req, res) => {
    const refCode = String(req.params.refCode || '').trim().toUpperCase();
    if (!refCode) {
      return res.status(400).json({ ok: false, message: 'Reference code is required.' });
    }
    const records = ensureStore();
    const match = records.find((r) => r.referenceCode.toUpperCase() === refCode);
    if (!match) {
      return res.status(404).json({
        ok: false,
        message: `No enquiry found for reference ${refCode}.`,
      });
    }
    return res.json({
      ok: true,
      record: {
        referenceCode: match.referenceCode,
        product: match.product,
        quantity: match.quantity,
        destinationCountry: match.destinationCountry,
        buyerType: match.buyerType,
        incoterm: match.incoterm,
        companyName: match.companyName,
        status: match.status,
        statusMeta: formatRfqStatusStep(match.status),
        createdAt: match.createdAt,
        updatedAt: match.updatedAt,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NANDII EXIM server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
