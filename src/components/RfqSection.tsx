import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Search } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COMPANY_INFO } from '../data/company';
import { validateRfqInput, type RfqStatusMeta } from '../utils/rfqValidation';

interface RfqSectionProps {
  preselectedProduct?: string;
}

interface SubmittedConfirmation {
  referenceCode: string;
  product: string;
  quantity: string;
  destinationCountry: string;
  companyName: string;
  routedTo: string;
}

interface TrackedEnquiry {
  referenceCode: string;
  product: string;
  quantity: string;
  destinationCountry: string;
  buyerType: string;
  incoterm: string;
  companyName: string;
  status: string;
  statusMeta: RfqStatusMeta;
  createdAt: string;
  updatedAt: string;
}

const SPAM_EXPECTED = 11; // 7 + 4

export function RfqSection({ preselectedProduct }: RfqSectionProps) {
  const [activeTab, setActiveTab] = useState<'submit' | 'track'>('submit');

  const [product, setProduct] = useState(preselectedProduct || PRODUCTS[0].name);
  const [quantity, setQuantity] = useState('1–5 MT');
  const [destinationCountry, setDestinationCountry] = useState('');
  const [buyerType, setBuyerType] = useState('Importer / Wholesaler');
  const [incoterm, setIncoterm] = useState('FOB Nhava Sheva');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [spamAnswer, setSpamAnswer] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState<SubmittedConfirmation | null>(null);

  // Tracker state
  const [trackCode, setTrackCode] = useState('');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState('');
  const [trackedRecord, setTrackedRecord] = useState<TrackedEnquiry | null>(null);

  useEffect(() => {
    if (preselectedProduct) {
      setProduct(preselectedProduct);
      setActiveTab('submit');
    }
  }, [preselectedProduct]);

  const handleCopySample = () => {
    setProduct('Sangli Golden Raisins');
    setQuantity('1–5 MT');
    setDestinationCountry('United Arab Emirates (Jebel Ali)');
    setBuyerType('Importer / Wholesaler');
    setIncoterm('CIF');
    setCompanyName('Al Noor Foodstuff Trading LLC');
    setBusinessEmail('procurement@alnoor-example.ae');
    setPhone('+971 50 000 0000');
    setAdditionalRequirements(
      '10 kg export cartons with food-grade inner liner. Please include moisture and SO2 batch specification.',
    );
    setSpamAnswer('11');
    setErrors({});
    setSubmitError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const clientCheck = validateRfqInput({
      product,
      quantity,
      destinationCountry,
      buyerType,
      incoterm,
      companyName,
      businessEmail,
      phone,
      additionalRequirements,
      spamAnswer,
      expectedSpamAnswer: SPAM_EXPECTED,
      honeypot,
    });

    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          quantity,
          destinationCountry,
          buyerType,
          incoterm,
          companyName,
          businessEmail,
          phone,
          additionalRequirements,
          spamAnswer,
          expectedSpamAnswer: SPAM_EXPECTED,
          honeypot,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setSubmitError(data.message || 'Unable to submit enquiry. Please review your details.');
        return;
      }

      setConfirmation({
        referenceCode: data.referenceCode,
        product: data.record.product,
        quantity: data.record.quantity,
        destinationCountry: data.record.destinationCountry,
        companyName: data.record.companyName,
        routedTo: data.routedTo || COMPANY_INFO.email,
      });
      setTrackCode(data.referenceCode);
    } catch {
      setSubmitError(
        `Network error while submitting RFQ. You may also write directly to ${COMPANY_INFO.email}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackLookup = async (e?: React.FormEvent, overrideCode?: string) => {
    if (e) e.preventDefault();
    const code = (overrideCode ?? trackCode).trim().toUpperCase();
    if (!code) {
      setTrackingError('Please enter your RFQ reference number (e.g. NX-2026-1001).');
      return;
    }
    setTrackingError('');
    setTrackingLoading(true);
    setTrackedRecord(null);

    try {
      const response = await fetch(`/api/rfq/${encodeURIComponent(code)}`);
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setTrackingError(data.message || `No enquiry found for ${code}.`);
        return;
      }
      setTrackedRecord(data.record);
    } catch {
      setTrackingError('Unable to look up enquiry status right now. Please try again.');
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <div className="bg-white border border-[#252C29]/12 rounded-lg overflow-hidden">
      {/* Segmented Control Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3 px-6 py-4 bg-[#F7F7F2] border-b border-[#252C29]/10">
        <div
          role="tablist"
          aria-label="Enquiry workspace"
          className="inline-flex items-center gap-1 p-1 bg-[#E7E7DF] rounded-md"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'submit'}
            onClick={() => setActiveTab('submit')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'submit'
                ? 'bg-white text-[#123D2B] shadow-xs'
                : 'text-[#252C29]/75 hover:text-[#123D2B]'
            }`}
          >
            Request a Quote
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'track'}
            onClick={() => setActiveTab('track')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'track'
                ? 'bg-white text-[#123D2B] shadow-xs'
                : 'text-[#252C29]/75 hover:text-[#123D2B]'
            }`}
          >
            Track Buyer Enquiry
          </button>
        </div>

        {activeTab === 'submit' && !confirmation && (
          <button
            type="button"
            onClick={handleCopySample}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#123D2B] hover:text-[#E99A26] transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy sample enquiry (Demonstration)</span>
          </button>
        )}
      </div>

      {activeTab === 'submit' ? (
        <div className="p-6 sm:p-8">
          {confirmation ? (
            <div className="space-y-6" data-testid="rfq-confirmation">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#123D2B] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-[#123D2B]">
                    Quotation Enquiry Logged
                  </h3>
                  <p className="text-sm text-[#252C29]/80">
                    Your enquiry has been stored securely and routed to{' '}
                    <span className="font-medium text-[#123D2B]">{confirmation.routedTo}</span>.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#F7F7F2] rounded-md border border-[#252C29]/10 text-sm">
                <div>
                  <p className="text-xs text-[#252C29]/65">Reference Code</p>
                  <p className="font-mono-tabular text-base font-semibold text-[#123D2B]">
                    {confirmation.referenceCode}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#252C29]/65">Product & Quantity</p>
                  <p className="font-medium text-[#252C29]">
                    {confirmation.product} · {confirmation.quantity}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#252C29]/65">Buyer Company</p>
                  <p className="font-medium text-[#252C29]">{confirmation.companyName}</p>
                </div>
                <div>
                  <p className="text-xs text-[#252C29]/65">Destination</p>
                  <p className="font-medium text-[#252C29]">{confirmation.destinationCountry}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('track');
                    handleTrackLookup(undefined, confirmation.referenceCode);
                  }}
                  className="px-4 py-2.5 rounded-md bg-[#123D2B] text-white text-sm font-semibold hover:bg-[#0C2A1E] transition-colors cursor-pointer"
                >
                  Track This Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setSpamAnswer('');
                  }}
                  className="px-4 py-2.5 rounded-md border border-[#252C29]/20 text-sm font-medium text-[#252C29] hover:bg-[#F7F7F2] transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="rfq-website">Website</label>
                <input
                  id="rfq-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="rfq-product"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Product required *
                  </label>
                  <select
                    id="rfq-product"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  >
                    {PRODUCTS.map((item) => (
                      <option key={item.slug} value={item.name}>
                        {item.name} (HS {item.hsCode})
                      </option>
                    ))}
                  </select>
                  {errors.product && (
                    <p className="mt-1 text-xs text-red-700">{errors.product}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-quantity"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Required quantity *
                  </label>
                  <input
                    id="rfq-quantity"
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 1–5 MT, 1x 20ft FCL"
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  />
                  {errors.quantity && (
                    <p className="mt-1 text-xs text-red-700">{errors.quantity}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-destination"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Destination country / port *
                  </label>
                  <input
                    id="rfq-destination"
                    type="text"
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    placeholder="e.g. UAE (Jebel Ali), Netherlands (Rotterdam)"
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  />
                  {errors.destinationCountry && (
                    <p className="mt-1 text-xs text-red-700">{errors.destinationCountry}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-buyer-type"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Buyer type *
                  </label>
                  <select
                    id="rfq-buyer-type"
                    value={buyerType}
                    onChange={(e) => setBuyerType(e.target.value)}
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  >
                    <option value="Importer / Wholesaler">Importer / Wholesaler</option>
                    <option value="Distributor">Distributor</option>
                    <option value="Food Manufacturer / Processor">
                      Food Manufacturer / Processor
                    </option>
                    <option value="Retail Chain / Supermarket">Retail Chain / Supermarket</option>
                    <option value="Trading Agent / Broker">Trading Agent / Broker</option>
                  </select>
                  {errors.buyerType && (
                    <p className="mt-1 text-xs text-red-700">{errors.buyerType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-company"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Company name *
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Your registered company name"
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-xs text-red-700">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-email"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Business email *
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    placeholder="procurement@yourcompany.com"
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  />
                  {errors.businessEmail && (
                    <p className="mt-1 text-xs text-red-700">{errors.businessEmail}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-phone"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Phone / WhatsApp (optional)
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 / +31 / +966 ..."
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-incoterm"
                    className="block text-sm font-medium text-[#252C29] mb-1.5"
                  >
                    Preferred Incoterm
                  </label>
                  <select
                    id="rfq-incoterm"
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value)}
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  >
                    <option value="FOB Nhava Sheva">FOB Nhava Sheva (JNPT)</option>
                    <option value="CIF">CIF (Cost, Insurance & Freight)</option>
                    <option value="CFR">CFR (Cost & Freight)</option>
                    <option value="EXW">EXW (Ex-Works India)</option>
                    <option value="Air Freight">Air Freight (Mumbai / Pune)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-notes"
                  className="block text-sm font-medium text-[#252C29] mb-1.5"
                >
                  Additional requirements (packaging, grade, certificates)
                </label>
                <textarea
                  id="rfq-notes"
                  rows={3}
                  value={additionalRequirements}
                  onChange={(e) => setAdditionalRequirements(e.target.value)}
                  placeholder="Specify preferred carton/bag weight, moisture or grade requirements, private labelling, or target delivery window."
                  className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-t border-[#252C29]/10">
                <div className="w-full sm:w-64">
                  <label
                    htmlFor="rfq-spam"
                    className="block text-xs font-medium text-[#252C29]/80 mb-1.5"
                  >
                    Verification check: What is 7 + 4? *
                  </label>
                  <input
                    id="rfq-spam"
                    type="text"
                    inputMode="numeric"
                    value={spamAnswer}
                    onChange={(e) => setSpamAnswer(e.target.value)}
                    placeholder="Enter answer"
                    className="w-full rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2 text-sm text-[#252C29] focus:border-[#123D2B] focus:outline-none"
                  />
                  {errors.spamAnswer && (
                    <p className="mt-1 text-xs text-red-700">{errors.spamAnswer}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-md bg-[#E99A26] text-[#123D2B] text-sm font-semibold hover:bg-[#D48616] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitting ? 'Submitting Enquiry...' : 'Submit Quotation Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold text-[#123D2B]">
              Buyer Enquiry Status Lookup
            </h3>
            <p className="text-sm text-[#252C29]/75">
              Enter your RFQ reference code (for example, sample record{' '}
              <button
                type="button"
                onClick={() => {
                  setTrackCode('NX-2026-1001');
                  handleTrackLookup(undefined, 'NX-2026-1001');
                }}
                className="font-mono-tabular font-medium text-[#123D2B] underline underline-offset-2 cursor-pointer"
              >
                NX-2026-1001
              </button>
              ) to check verification and quotation progress.
            </p>
          </div>

          <form onSubmit={(e) => handleTrackLookup(e)} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="track-ref-input" className="sr-only">
              RFQ Reference Number
            </label>
            <input
              id="track-ref-input"
              type="text"
              value={trackCode}
              onChange={(e) => setTrackCode(e.target.value)}
              placeholder="Enter reference code (e.g. NX-2026-1001)"
              className="flex-1 rounded-md border border-[#252C29]/20 bg-white px-3.5 py-2.5 text-sm font-mono-tabular text-[#252C29] focus:border-[#123D2B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={trackingLoading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#123D2B] text-white text-sm font-semibold hover:bg-[#0C2A1E] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search className="w-4 h-4" />
              <span>{trackingLoading ? 'Checking...' : 'Check Status'}</span>
            </button>
          </form>

          {trackingError && (
            <div
              role="alert"
              className="p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
            >
              {trackingError}
            </div>
          )}

          {trackedRecord && (
            <div
              data-testid="tracked-enquiry-result"
              className="p-5 bg-[#F7F7F2] border border-[#252C29]/12 rounded-md space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#252C29]/10">
                <div>
                  <span className="text-xs text-[#252C29]/65">Reference</span>
                  <p className="font-mono-tabular text-base font-bold text-[#123D2B]">
                    {trackedRecord.referenceCode}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#252C29]/65">Current Stage</span>
                  <p className="text-sm font-semibold text-[#123D2B]">
                    Step {trackedRecord.statusMeta.stepIndex} of 4 · {trackedRecord.statusMeta.label}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#252C29]/85 leading-relaxed">
                {trackedRecord.statusMeta.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm pt-2">
                <div>
                  <p className="text-xs text-[#252C29]/65">Product</p>
                  <p className="font-medium text-[#252C29]">{trackedRecord.product}</p>
                </div>
                <div>
                  <p className="text-xs text-[#252C29]/65">Volume & Terms</p>
                  <p className="font-medium text-[#252C29]">
                    {trackedRecord.quantity} · {trackedRecord.incoterm}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#252C29]/65">Destination</p>
                  <p className="font-medium text-[#252C29]">{trackedRecord.destinationCountry}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
