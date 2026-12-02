import React from 'react';
import { COMPLIANCE_MATRIX, EXPORT_PROCESS_STEPS } from '../data/company';

interface QualityCompliancePageProps {
  onNavigate: (path: string) => void;
}

export function QualityCompliancePage({ onNavigate }: QualityCompliancePageProps) {
  return (
    <div className="bg-[#F7F7F2]">
      <section className="bg-white border-b border-[#252C29]/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#123D2B]/75">
            Verification, Documentation &amp; Statutory Transparency
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Quality Control &amp; Export Compliance
          </h1>
          <p className="text-base text-[#252C29]/80 leading-relaxed">
            International buyers depend on accurate specifications and clean customs paperwork.
            NANDII EXIM separates active corporate registrations from consignment-level inspection
            certificates and statutory approvals in process.
          </p>
        </div>
      </section>

      {/* Registration & Compliance Status Table */}
      <section className="py-14 border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold text-[#123D2B]">
              Registration &amp; Compliance Disclosure
            </h2>
            <p className="text-sm text-[#252C29]/80">
              We publish statutory registration numbers only after official verification and
              issuance.
            </p>
          </div>

          <div className="bg-white border border-[#252C29]/12 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-[#123D2B] text-white">
                    <th className="py-3.5 px-6 font-semibold">Compliance Item</th>
                    <th className="py-3.5 px-6 font-semibold">Status</th>
                    <th className="py-3.5 px-6 font-semibold">Website &amp; Buyer Presentation</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPLIANCE_MATRIX.map((row) => (
                    <tr
                      key={row.item}
                      className="border-b border-[#252C29]/10 last:border-b-0"
                    >
                      <td className="py-4 px-6 font-semibold text-[#123D2B]">{row.item}</td>
                      <td className="py-4 px-6 font-medium text-[#252C29] whitespace-nowrap">
                        {row.status}
                      </td>
                      <td className="py-4 px-6 text-[#252C29]/85">{row.presentation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Shipment Inspection & Export Documentation */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#123D2B]">
              Pre-Dispatch Quality Checks
            </h2>
            <p className="text-sm text-[#252C29]/80 leading-relaxed">
              Every commercial lot undergoes structured verification aligned to the buyer’s agreed
              Proforma Invoice before container loading:
            </p>
            <ul className="space-y-2.5 text-sm text-[#252C29]/85 list-disc pl-5">
              <li>
                Moisture, colour, berry/grain sizing, and broken percentage checks at supplier
                packhouse or mill.
              </li>
              <li>
                Food-grade inner liners, ventilated export cartons, and pallet fumigation as
                required by destination port rules.
              </li>
              <li>
                Independent third-party laboratory screening (MRL residue, aflatoxin, SO2 levels)
                coordinated upon buyer specification.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#123D2B]">
              Standard Consignment Document Set
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {[
                'Commercial Invoice & Proforma',
                'Detailed Packing List',
                'Bill of Lading / Airway Bill',
                'Certificate of Origin',
                'Phytosanitary Certificate',
                'Fumigation & Quality Report',
              ].map((doc) => (
                <div
                  key={doc}
                  className="p-4 bg-[#F7F7F2] border border-[#252C29]/10 rounded-md font-medium text-[#123D2B]"
                >
                  {doc}
                </div>
              ))}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-5 py-2.5 rounded-md bg-[#123D2B] text-white text-sm font-semibold hover:bg-[#0C2A1E] transition-colors cursor-pointer"
              >
                Request Sample Documentation Checklist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Recap */}
      <section className="py-12 border-t border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-[#123D2B] mb-6">
            Five-Stage Trade Governance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {EXPORT_PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-white border border-[#252C29]/10 rounded-lg p-5 space-y-2"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#E99A26]">
                  {step.step}.
                </span>
                <h3 className="font-display text-sm font-bold text-[#123D2B]">{step.title}</h3>
                <p className="text-xs text-[#252C29]/80 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
