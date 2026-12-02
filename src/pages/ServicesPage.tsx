import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/company';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-[#F7F7F2]">
      <section className="bg-white border-b border-[#252C29]/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#123D2B]/75">
            Merchant Export &amp; International Sourcing Capabilities
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Our Export &amp; Trading Services
          </h1>
          <p className="text-base text-[#252C29]/80 leading-relaxed">
            NANDII EXIM operates as a multi-category export-import trading partner—supporting both
            agricultural exports and broader food, industrial, and general merchandise sourcing
            through verified Indian supply partners.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.number}
              className="bg-white border border-[#252C29]/12 rounded-lg p-7 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <span className="font-mono-tabular text-xs font-semibold text-[#E99A26]">
                  {service.number}.
                </span>
                <h2 className="font-display text-xl font-bold text-[#123D2B]">{service.title}</h2>
                <p className="text-sm text-[#252C29]/85 leading-relaxed">{service.summary}</p>
                <ul className="pt-2 space-y-2 text-sm text-[#252C29]/80 list-disc pl-5">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#252C29]/10">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2B] hover:text-[#E99A26]"
                >
                  <span>Discuss This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 bg-white border-t border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-2xl">
            <h2 className="font-display text-xl font-bold text-[#123D2B]">
              Service Commitment &amp; Execution Scope
            </h2>
            <p className="text-sm text-[#252C29]/80">
              We commit exclusively to sourcing, quality verification, and shipment capabilities
              that we execute directly or through established logistics and inspection partners.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="px-5 py-3 rounded-md bg-[#E99A26] text-[#123D2B] text-sm font-semibold hover:bg-[#D48616] transition-colors whitespace-nowrap shrink-0"
          >
            Submit Sourcing Brief
          </a>
        </div>
      </section>
    </div>
  );
}
