import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatRfqStatusStep,
  generateRfqReference,
  validateRfqInput,
} from './rfqValidation';

test('validateRfqInput accepts complete valid buyer enquiry', () => {
  const result = validateRfqInput({
    product: 'Sangli Golden Raisins',
    quantity: '1-5 MT',
    destinationCountry: 'United Arab Emirates',
    buyerType: 'Importer / Wholesaler',
    companyName: 'Gulf Horizon Foods LLC',
    businessEmail: 'buyer@gulfhorizon.ae',
    spamAnswer: '11',
    expectedSpamAnswer: 11,
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateRfqInput rejects invalid email and incorrect spam check', () => {
  const result = validateRfqInput({
    product: 'Sangli Golden Raisins',
    quantity: '',
    destinationCountry: 'Netherlands',
    buyerType: 'Importer',
    companyName: 'EuroProduce BV',
    businessEmail: 'not-an-email',
    spamAnswer: '99',
    expectedSpamAnswer: 11,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.quantity);
  assert.ok(result.errors.businessEmail);
  assert.ok(result.errors.spamAnswer);
});

test('validateRfqInput blocks honeypot submissions', () => {
  const result = validateRfqInput({
    product: 'Rice',
    quantity: '20 MT',
    destinationCountry: 'Saudi Arabia',
    buyerType: 'Distributor',
    companyName: 'Spam Co',
    businessEmail: 'bot@spam.example',
    spamAnswer: '11',
    expectedSpamAnswer: 11,
    honeypot: 'http://spam-bot.example',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.form);
});

test('generateRfqReference formats NX-YYYY-XXXX deterministically', () => {
  const ref = generateRfqReference(new Date('2026-12-02T00:00:00Z'), 3456);
  assert.equal(ref, 'NX-2026-4456');
  assert.match(ref, /^NX-\d{4}-\d{4}$/);
});

test('formatRfqStatusStep maps status stages cleanly', () => {
  const meta = formatRfqStatusStep('quotation_prepared');
  assert.equal(meta.stepIndex, 3);
  assert.equal(meta.label, 'Commercial Quotation Prepared');
});
