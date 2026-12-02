import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COMPANY_INFO,
  EXPORT_PROCESS_STEPS,
  INSIGHTS_ARTICLES,
  WHY_CHOOSE_PILLARS,
} from '../data/company';
import { PRODUCTS } from '../data/products';
import { ProductVisual } from '../components/ProductVisual';
import {
  DownloadCompanyProfileButton,
  DownloadProductCatalogueButton,
} from '../components/BrandMark';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onRequestQuoteForProduct: (productName: string) => void;
}

export function HomePage({ onNavigate, onRequestQuoteForProduct }: HomePageProps) {
  const featuredProducts = PRODUCTS.slice(0, 6);

  return (
    <div>
      {/* Section 1: Hero Split + Full-Width Orientation Strip */}
      <section className="bg-white border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wider text-[#123D2B]/80">
                India · Export &amp; Import · Sangli, Maharashtra
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123D2B] leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Connecting Indian Quality with Global Markets.
              </h1>
              <p className="text-base sm:text-lg text-[#252C29]/80 leading-relaxed max-w-xl">
                Your international sourcing partner for agricultural products, food commodities, and
                global trading solutions—built for importers, wholesalers, distributors, and
                manufacturers.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/products');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#123D2B] text-[#F7F7F2] text-sm font-semibold hover:bg-[#0C2A1E] transition-colors whitespace-nowrap"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#E99A26] text-[#123D2B] text-sm font-semibold hover:bg-[#D48616] transition-colors whitespace-nowrap"
                >
                  Request a Quote
                </a>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] lg:min-h-[380px] rounded-lg overflow-hidden border border-[#252C29]/10 bg-[#EFEFE8]">
                <img
                  src={COMPANY_INFO.heroImage}
                  alt="Indian agricultural export grading and container dispatch facility"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column B2B orientation strip below hero split */}
          <div className="mt-12 pt-8 border-t border-[#252C29]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-[#252C29]/60">Business Model</p>
              <p className="mt-1 text-sm font-semibold text-[#123D2B]">
                Merchant Exporter &amp; Global Trading
              </p>
            </div>
            <div>
              <p className="text-xs text-[#252C29]/60">Headquarters</p>
              <p className="mt-1 text-sm font-semibold text-[#123D2B]">
                Sangli, Maharashtra, India
              </p>
            </div>
            <div>
              <p className="text-xs text-[#252C29]/60">Core Trade Corridors</p>
              <p className="mt-1 text-sm font-semibold text-[#123D2B]">
                UAE, Saudi Arabia, Europe, Africa &amp; Asia
              </p>
            </div>
            <div>
              <p className="text-xs text-[#252C29]/60">Direct Trade Desk</p>
              <p className="mt-1 text-sm font-semibold text-[#123D2B]">
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: About NANDII EXIM */}
      <section className="py-16 lg:py-20 bg-[#F7F7F2] border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#123D2B]/75 mb-2">About NANDII EXIM</p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-[#123D2B] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Direct access to India’s agricultural &amp; commercial supply belt.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base text-[#252C29]/85 leading-relaxed">
                NANDII EXIM is an India-based export and import trading company headquartered in
                Sangli, Maharashtra. We work directly with regional farmers, raisin processors,
                grape packhouses, rice mills, and manufacturers to coordinate dependable product
                sourcing and international supply.
              </p>
              <p className="text-base text-[#252C29]/80 leading-relaxed">
                Whether you are procuring seasonal horticultural produce for European retail or
                containerised dry commodities for Gulf distribution, we align batch specifications,
                packaging, and export documentation to your exact port requirements.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2B] hover:text-[#E99A26] transition-colors"
                >
                  <span>Read Company Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <DownloadCompanyProfileButton variant="outline" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Products */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#123D2B]/75 mb-2">Export Portfolio</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123D2B] tracking-tight">
                Core Agricultural &amp; Food Commodities
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <DownloadProductCatalogueButton variant="outline" />
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/products');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2B] hover:text-[#E99A26] transition-colors whitespace-nowrap"
              >
                <span>View All 7 Categories</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <article
                key={product.slug}
                className="group bg-white border border-[#252C29]/12 rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-[#123D2B]/40"
              >
                <div>
                  <a
                    href={`/products/${product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/products/${product.slug}`);
                    }}
                    className="block"
                  >
                    <ProductVisual product={product} />
                  </a>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#252C29]/65">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">HS {product.hsCode}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#123D2B]">
                      <a
                        href={`/products/${product.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/products/${product.slug}`);
                        }}
                        className="hover:underline underline-offset-4"
                      >
                        {product.name}
                      </a>
                    </h3>
                    <p className="text-sm text-[#252C29]/80 leading-relaxed line-clamp-2">
                      {product.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-[#F7F7F2]/60 border-t border-[#252C29]/10 flex items-center justify-between gap-2 text-xs">
                  <a
                    href={`/products/${product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/products/${product.slug}`);
                    }}
                    className="font-semibold text-[#123D2B] hover:text-[#E99A26] transition-colors"
                  >
                    Specifications
                  </a>
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForProduct(product.name)}
                    className="font-semibold text-[#123D2B] hover:text-[#E99A26] transition-colors cursor-pointer"
                  >
                    Request Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose NANDII EXIM? */}
      <section className="py-16 lg:py-20 bg-[#F7F7F2] border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#123D2B]/75 mb-2">Commercial Reliability</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123D2B] tracking-tight">
              Why International Buyers Work With NANDII EXIM
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white border border-[#252C29]/10 rounded-lg p-6 space-y-3"
              >
                <p className="font-mono-tabular text-xs font-semibold text-[#E99A26]">
                  {pillar.number}.
                </p>
                <h3 className="font-display text-lg font-bold text-[#123D2B]">{pillar.title}</h3>
                <p className="text-xs font-medium text-[#252C29]/65">{pillar.subtitle}</p>
                <p className="text-sm text-[#252C29]/80 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Our Export Process & CTA */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#123D2B]/75 mb-2">Order Execution</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123D2B] tracking-tight">
                Our 5-Step Export Process
              </h2>
            </div>
            <a
              href="/quality"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/quality');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2B] hover:text-[#E99A26] transition-colors"
            >
              <span>Quality &amp; Compliance Standards</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {EXPORT_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-5 bg-[#F7F7F2] border border-[#252C29]/10 rounded-lg space-y-2.5"
              >
                <span className="font-mono-tabular text-sm font-bold text-[#123D2B]">
                  Step {item.step}
                </span>
                <h3 className="font-display text-base font-bold text-[#123D2B] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#252C29]/80 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Export Insights Preview */}
      <section className="py-16 bg-[#F7F7F2] border-b border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#123D2B]/75 mb-2">Trade Briefings</p>
              <h2 className="font-display text-2xl font-bold text-[#123D2B] tracking-tight">
                Export Insights &amp; Commodity Guidance
              </h2>
            </div>
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2B] hover:text-[#E99A26] transition-colors"
            >
              <span>Read All Insights</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHTS_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-[#252C29]/10 rounded-lg p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#252C29]/60">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#123D2B] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#252C29]/80 leading-relaxed">{article.excerpt}</p>
                </div>
                <a
                  href={`/insights#${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/insights');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123D2B] hover:text-[#E99A26]"
                >
                  <span>Read Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Buyer CTA Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#123D2B] text-[#F7F7F2] rounded-xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Looking for a reliable Indian product supplier?
              </h2>
              <p className="text-sm sm:text-base text-[#F7F7F2]/85 leading-relaxed">
                Share your product specifications, required volume, and destination port—our trade
                team in Sangli will prepare a structured quotation and batch availability review.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="px-6 py-3 rounded-md bg-[#E99A26] text-[#123D2B] text-sm font-semibold hover:bg-[#D48616] transition-colors whitespace-nowrap"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
