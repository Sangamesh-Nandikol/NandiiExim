import React, { useState } from 'react';
import { ArrowRight, Globe2 } from 'lucide-react';
import { EXPORT_MARKETS, INSIGHTS_ARTICLES } from '../data/company';

interface MarketsPageProps {
  onNavigate: (path: string) => void;
}

export function MarketsPage({ onNavigate }: MarketsPageProps) {
  const [activeRegionId, setActiveRegionId] = useState(EXPORT_MARKETS[0].id);
  const selectedMarket =
    EXPORT_MARKETS.find((m) => m.id === activeRegionId) || EXPORT_MARKETS[0];

  return (
    <div className="bg-[#F7F7F2]">
      <section className="bg-white border-b border-[#252C29]/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#123D2B]/75">
            International Trade Corridors · Nhava Sheva (JNPT) &amp; Air Gateways
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Export Markets &amp; International Reach
          </h1>
          <p className="text-base text-[#252C29]/80 leading-relaxed">
            NANDII EXIM structures commercial consignments for importers, wholesalers, and
            distributors across the Gulf Cooperation Council (GCC), Europe, Africa, and Asia—aligned
            with regional port transit windows and regulatory requirements.
          </p>
        </div>
      </section>

      {/* Interactive Region Explorer */}
      <section className="py-14 border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            role="tablist"
            aria-label="Export market regions"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E7E7DF] rounded-md w-fit"
          >
            {EXPORT_MARKETS.map((market) => {
              const active = market.id === selectedMarket.id;
              return (
                <button
                  key={market.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveRegionId(market.id)}
                  className={`px-4 py-2 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#123D2B] shadow-xs'
                      : 'text-[#252C29]/75 hover:text-[#123D2B]'
                  }`}
                >
                  {market.region}
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#252C29]/12 rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#123D2B]">
                <Globe2 className="w-4 h-4 text-[#E99A26]" />
                <span>Regional Trade Corridor</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#123D2B]">
                {selectedMarket.region}
              </h2>
              <p className="text-sm text-[#252C29]/85 leading-relaxed">
                {selectedMarket.corridorNotes}
              </p>
              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#123D2B] text-white text-sm font-semibold hover:bg-[#0C2A1E] transition-colors"
                >
                  <span>Request Destination Port Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F7F7F2] border border-[#252C29]/10 rounded-md p-5 space-y-4 text-sm">
              <div>
                <p className="text-xs text-[#252C29]/65">Key Destination Markets</p>
                <p className="mt-1 font-medium text-[#123D2B]">{selectedMarket.countries}</p>
              </div>
              <div className="pt-3 border-t border-[#252C29]/10">
                <p className="text-xs text-[#252C29]/65">Primary Requested Commodities</p>
                <p className="mt-1 font-medium text-[#252C29]">{selectedMarket.focusProducts}</p>
              </div>
            </div>
          </div>

          {/* All Regions Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {EXPORT_MARKETS.map((market) => (
              <div
                key={market.id}
                className="bg-white border border-[#252C29]/10 rounded-lg p-6 space-y-2.5"
              >
                <h3 className="font-display text-lg font-bold text-[#123D2B]">{market.region}</h3>
                <p className="text-xs font-medium text-[#252C29]/65">{market.countries}</p>
                <p className="text-sm text-[#252C29]/85 leading-relaxed">{market.corridorNotes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trade Insights Link */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#123D2B]">
              Market &amp; Commodity Briefings ({INSIGHTS_ARTICLES.length})
            </h2>
            <p className="text-sm text-[#252C29]/75">
              Read technical notes on raisin grading, cold-chain grape exports, and India import
              documentation.
            </p>
          </div>
          <a
            href="/insights"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/insights');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#123D2B]/30 text-sm font-semibold text-[#123D2B] hover:border-[#123D2B] transition-colors whitespace-nowrap"
          >
            <span>Open Export Insights</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
