import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PRODUCTS,
  filterProductsByCategory,
  type ProductCategory,
} from '../data/products';
import { ProductVisual } from '../components/ProductVisual';
import { DownloadProductCatalogueButton } from '../components/BrandMark';

interface ProductsPageProps {
  onNavigate: (path: string) => void;
  onRequestQuoteForProduct: (productName: string) => void;
}

const CATEGORIES: Array<ProductCategory | 'All'> = [
  'All',
  'Fresh Produce',
  'Dried Fruits & Spices',
  'Grains & Pulses',
  'General Sourcing',
];

export function ProductsPage({
  onNavigate,
  onRequestQuoteForProduct,
}: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const visibleProducts = filterProductsByCategory(PRODUCTS, selectedCategory);

  return (
    <div className="bg-[#F7F7F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#252C29]/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#123D2B]/75">
              Export Commodity Portfolio · Batch-Verified Specifications
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight">
              Products for International Trade
            </h1>
            <p className="text-base text-[#252C29]/80 leading-relaxed">
              Select any commodity to inspect its HS code, origin, packaging formats, and buyer
              specification standards. All parameters are verified per actual batch prior to
              shipment.
            </p>
          </div>
          <DownloadProductCatalogueButton variant="solid" />
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E7E7DF] rounded-md"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#123D2B] shadow-xs'
                        : 'text-[#252C29]/75 hover:text-[#123D2B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#252C29]/70 font-mono-tabular">
              Showing {visibleProducts.length} of {PRODUCTS.length} export categories
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProducts.map((product) => (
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

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#252C29]/65">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">HS {product.hsCode}</span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-[#123D2B]">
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
                    </h2>

                    <p className="text-sm text-[#252C29]/80 leading-relaxed">{product.summary}</p>

                    <dl className="pt-2 space-y-1.5 text-xs border-t border-[#252C29]/10">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#252C29]/60">Origin</dt>
                        <dd className="font-medium text-[#252C29] text-right">{product.origin}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#252C29]/60">Packaging</dt>
                        <dd className="font-medium text-[#252C29] text-right truncate max-w-[200px]">
                          {product.packaging}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F7F7F2]/60 border-t border-[#252C29]/10 flex items-center justify-between gap-3">
                  <a
                    href={`/products/${product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/products/${product.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2B] hover:text-[#E99A26] transition-colors"
                  >
                    <span>Full Specs</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForProduct(product.name)}
                    className="px-3.5 py-2 rounded-md bg-[#123D2B] text-white text-xs font-semibold hover:bg-[#0C2A1E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Request Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
