import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '../data/company';

interface InsightsPageProps {
  onNavigate: (path: string) => void;
}

export function InsightsPage({ onNavigate }: InsightsPageProps) {
  const [selectedSlug, setSelectedSlug] = useState(INSIGHTS_ARTICLES[0].slug);
  const activeArticle =
    INSIGHTS_ARTICLES.find((a) => a.slug === selectedSlug) || INSIGHTS_ARTICLES[0];

  return (
    <div className="bg-[#F7F7F2]">
      <section className="bg-white border-b border-[#252C29]/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#123D2B]/75">
            Blog &amp; Export Knowledge · Practical B2B Guidance
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight">
            Export Insights &amp; Commodity Briefings
          </h1>
          <p className="text-base text-[#252C29]/80 leading-relaxed">
            Technical guides on agricultural grading, cold-chain handling, and export documentation
            for international buyers sourcing from India.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article Selector Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            {INSIGHTS_ARTICLES.map((article) => {
              const active = article.slug === activeArticle.slug;
              return (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => setSelectedSlug(article.slug)}
                  className={`w-full text-left p-5 rounded-lg border transition-colors cursor-pointer space-y-2 ${
                    active
                      ? 'bg-white border-[#123D2B]'
                      : 'bg-white/70 border-[#252C29]/10 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-[#252C29]/60">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-base font-bold text-[#123D2B] leading-snug">
                    {article.title}
                  </h2>
                </button>
              );
            })}
          </div>

          {/* Active Article Reader */}
          <article className="lg:col-span-8 bg-white border border-[#252C29]/12 rounded-lg p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#252C29]/65">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#123D2B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {activeArticle.title}
            </h2>

            <p className="text-base text-[#252C29]/85 leading-relaxed font-medium">
              {activeArticle.excerpt}
            </p>

            <div className="p-5 bg-[#F7F7F2] border border-[#252C29]/10 rounded-md space-y-2.5">
              <h3 className="font-display text-sm font-bold text-[#123D2B]">Key Buyer Takeaways</h3>
              <ul className="space-y-2 text-sm text-[#252C29]/85 list-disc pl-5">
                {activeArticle.keyTakeaways.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 text-base text-[#252C29]/85 leading-relaxed">
              {activeArticle.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-[#252C29]/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#252C29]/75">
                Need batch specifications for your destination port?
              </p>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#123D2B] text-white text-sm font-semibold hover:bg-[#0C2A1E] transition-colors"
              >
                <span>Request Commercial Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
