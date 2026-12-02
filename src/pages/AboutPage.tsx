import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import {
  DownloadCompanyProfileButton,
  DownloadProductCatalogueButton,
} from '../components/BrandMark';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const CORE_VALUES = [
  {
    number: '01',
    title: 'Quality and consistency',
    detail: 'Confirming batch-level specifications, grading, and moisture before dispatch.',
  },
  {
    number: '02',
    title: 'Business transparency',
    detail: 'Clear proforma terms, honest registration disclosure, and factual communication.',
  },
  {
    number: '03',
    title: 'Customer relationships',
    detail: 'Responsive commercial support tailored to importers, wholesalers, and distributors.',
  },
  {
    number: '04',
    title: 'Responsible sourcing',
    detail: 'Working closely with regional farming communities, packhouses, and qualified mills.',
  },
  {
    number: '05',
    title: 'Long-term partnerships',
    detail: 'Structuring repeat container programmes rather than one-off speculative trades.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F7F7F2]">
      <section className="bg-white border-b border-[#252C29]/10 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[#123D2B]/75">
              Company Profile · Sangli, Maharashtra, India
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              About NANDII EXIM
            </h1>
            <p className="text-lg text-[#252C29]/85 leading-relaxed">
              {COMPANY_INFO.tagline}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5 text-base text-[#252C29]/85 leading-relaxed">
            <p>
              NANDII EXIM is an India-based export and import trading company headquartered in
              Sangli, Maharashtra, India. Positioned within one of Maharashtra’s key agricultural
              belts, we focus on sourcing and supplying agricultural products, food commodities, and
              other commercial merchandise to domestic and international markets.
            </p>
            <p>
              With direct access to regional farming communities, raisin processing units, grape
              packhouses, rice millers, and general manufacturers, our role is to bridge Indian
              production with international buyers who require dependable specifications and
              disciplined export coordination.
            </p>
            <p>
              Our business approach is built around responsible sourcing, verified product
              specifications, transparent documentation, and reliable trade execution—serving
              importers, distributors, wholesalers, retailers, and food manufacturers across the
              Middle East, Europe, Africa, and Asia.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <DownloadCompanyProfileButton variant="solid" />
              <DownloadProductCatalogueButton variant="outline" />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#252C29]/10 rounded-lg p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#123D2B]">Corporate Summary</h2>
              <dl className="space-y-3 text-sm divide-y divide-[#252C29]/10">
                <div className="pt-1 flex justify-between gap-4">
                  <dt className="text-[#252C29]/65">Company</dt>
                  <dd className="font-semibold text-[#123D2B] text-right">{COMPANY_INFO.name}</dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="text-[#252C29]/65">Location</dt>
                  <dd className="font-medium text-[#252C29] text-right">{COMPANY_INFO.location}</dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="text-[#252C29]/65">Business Model</dt>
                  <dd className="font-medium text-[#252C29] text-right">
                    Merchant Exporter &amp; Trading
                  </dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="text-[#252C29]/65">Email</dt>
                  <dd className="font-medium text-[#123D2B] text-right">{COMPANY_INFO.email}</dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="text-[#252C29]/65">Website</dt>
                  <dd className="font-medium text-[#252C29] text-right">{COMPANY_INFO.website}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-[#F7F7F2] border border-[#252C29]/10 rounded-lg space-y-3">
            <h2 className="font-display text-xl font-bold text-[#123D2B]">Our Vision</h2>
            <p className="text-base text-[#252C29]/85 leading-relaxed">
              To establish NANDII EXIM as a recognised international trading partner connecting
              Indian suppliers with buyers across global markets.
            </p>
          </div>
          <div className="p-8 bg-[#F7F7F2] border border-[#252C29]/10 rounded-lg space-y-3">
            <h2 className="font-display text-xl font-bold text-[#123D2B]">Our Mission</h2>
            <p className="text-base text-[#252C29]/85 leading-relaxed">
              To facilitate international trade by offering quality-focused sourcing, competitive
              commercial solutions, and professional buyer-supplier relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold text-[#123D2B]">Our Core Values</h2>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2B] hover:text-[#E99A26]"
            >
              <span>Start a Buyer Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="bg-white border border-[#252C29]/10 rounded-lg p-5 space-y-2"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#E99A26]">
                  {val.number}.
                </span>
                <h3 className="font-display text-base font-bold text-[#123D2B]">{val.title}</h3>
                <p className="text-sm text-[#252C29]/80 leading-relaxed">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
