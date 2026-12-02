import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { LEGAL_DOCS, type LegalDocKey } from '../data/company';

interface LegalPageProps {
  docKey: LegalDocKey;
  onNavigate: (path: string) => void;
}

export function LegalPage({ docKey, onNavigate }: LegalPageProps) {
  const doc = LEGAL_DOCS[docKey] || LEGAL_DOCS.privacy;

  return (
    <div className="bg-[#F7F7F2] py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123D2B] hover:text-[#E99A26]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </a>

        <div className="bg-white border border-[#252C29]/12 rounded-lg p-8 sm:p-10 space-y-6">
          <div className="space-y-1.5 pb-5 border-b border-[#252C29]/10">
            <p className="text-xs text-[#252C29]/60">{doc.updated}</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#123D2B]">
              {doc.title}
            </h1>
          </div>

          <div className="space-y-6">
            {doc.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h2 className="font-display text-base font-bold text-[#123D2B]">
                  {sec.heading}
                </h2>
                <p className="text-sm text-[#252C29]/85 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
