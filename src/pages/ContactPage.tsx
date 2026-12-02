import React from 'react';
import { Mail, MapPin, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { RfqSection } from '../components/RfqSection';
import {
  DownloadCompanyProfileButton,
  DownloadProductCatalogueButton,
} from '../components/BrandMark';

interface ContactPageProps {
  preselectedProduct?: string;
}

export function ContactPage({ preselectedProduct }: ContactPageProps) {
  return (
    <div className="bg-[#F7F7F2]">
      <section className="bg-white border-b border-[#252C29]/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#123D2B]/75">
            Buyer Enquiries · Request for Quotation (RFQ) · Enquiry Tracking
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Contact NANDII EXIM &amp; Request a Quote
          </h1>
          <p className="text-base text-[#252C29]/80 leading-relaxed">
            Submit a structured product enquiry for batch availability, packaging options, and
            FOB/CIF commercial pricing, or track an existing RFQ using your reference number.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Structured RFQ + Tracker */}
          <div className="lg:col-span-8">
            <RfqSection preselectedProduct={preselectedProduct} />
          </div>

          {/* Right: Direct Trade Desk & Dossiers */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#252C29]/12 rounded-lg p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#123D2B]">
                Direct Trade Desk
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E99A26] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#123D2B]">Registered Location</p>
                    <p className="text-[#252C29]/80">{COMPANY_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#E99A26] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#123D2B]">Email Enquiries</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#123D2B] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-[#E99A26] shrink-0 mt-1" />
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#123D2B]">WhatsApp Business</p>
                    <p className="text-xs text-[#252C29]/75">
                      Quick coordination for international importers and freight schedules.
                    </p>
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                        'Hello NANDII EXIM, I would like to request an export quotation.',
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#123D2B] text-white text-xs font-semibold hover:bg-[#0C2A1E] transition-colors"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#252C29]/12 rounded-lg p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#123D2B]">
                Download Trade Dossiers
              </h2>
              <p className="text-xs text-[#252C29]/75 leading-relaxed">
                Download printable PDF summaries for internal procurement review.
              </p>
              <div className="flex flex-col gap-2.5">
                <DownloadCompanyProfileButton variant="outline" className="w-full" />
                <DownloadProductCatalogueButton variant="outline" className="w-full" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
