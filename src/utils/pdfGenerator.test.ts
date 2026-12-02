import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createCompanyProfilePdf,
  createProductCataloguePdf,
} from './pdfGenerator';
import { PRODUCTS, filterProductsByCategory, getProductBySlug } from '../data/products';

test('createCompanyProfilePdf outputs valid PDF 1.4 structure', () => {
  const bytes = createCompanyProfilePdf();
  const text = new TextDecoder().decode(bytes);
  assert.ok(text.startsWith('%PDF-1.4\n'));
  assert.ok(text.includes('NANDII EXIM - Corporate Trade Profile'));
  assert.ok(text.includes('Sangli, Maharashtra, India'));
  assert.ok(text.includes('xref\n'));
  assert.ok(text.trimEnd().endsWith('%%EOF'));
});

test('createProductCataloguePdf includes all catalog products and HS codes', () => {
  const bytes = createProductCataloguePdf(PRODUCTS);
  const text = new TextDecoder().decode(bytes);
  assert.ok(text.startsWith('%PDF-1.4\n'));
  assert.ok(text.includes('Sangli Golden Raisins'));
  assert.ok(text.includes('080620'));
  assert.ok(text.includes('Fresh Table Grapes'));
  assert.ok(text.trimEnd().endsWith('%%EOF'));
});

test('product catalog filters and slug lookups work accurately', () => {
  assert.equal(PRODUCTS.length, 7);
  assert.equal(getProductBySlug('golden-raisins')?.hsCode, '080620');
  assert.equal(getProductBySlug('unknown-slug'), undefined);
  const fresh = filterProductsByCategory(PRODUCTS, 'Fresh Produce');
  assert.equal(fresh.length, 2);
});
