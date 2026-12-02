import React from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { ProductVisual } from '../components/ProductVisual';
import { DownloadProductCatalogueButton } from '../components/BrandMark';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onRequestQuoteForProduct: (productName: string) => void;
}

export function ProductDetailPage({
  slug,
  onNavigate,
  onRequestQuoteForProduct,
}: ProductDetailPageProps) {
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#123D2B]">Product Not Found</h1>
        <p className="text-sm text-[#252C29]/75">
          The requested product specification page could not be located.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/products')}
          className="px-5 py-2.5 rounded-md bg-[#123D2B] text-white text-sm font-semibold cursor-pointer"
        >
          Return to Products
        </button>
      </div>
    );
  }

  const specRows = [
    { label: 'Product Name', value: product.name },
    { label: 'Origin', value: product.origin },
    { label: 'Variety / Grade', value: product.variety },
    { label: 'Colour', value: product.colour },
    { label: 'Moisture / Freshness', value: product.moisture },
    { label: 'Packaging', value: product.packaging },
    { label: 'Supply Capacity', value: product.supplyCapacity },
    { label: 'Minimum Order', value: product.minimumOrder },
    { label: 'Certifications', value: product.certifications },
    { label: 'Target Markets', value: product.targetMarkets },
    { label: 'HS Code', value: product.hsCode, mono: true },
  ];

  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="bg-[#F7F7F2]">
      {/* Breadcrumb & Hero Summary */}
      <section className="bg-white border-b border-[#252C29]/10 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/products');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123D2B] hover:text-[#E99A26]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Export Products</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 rounded-lg overflow-hidden border border-[#252C29]/12 bg-white">
              <ProductVisual product={product} aspectClass="aspect-[4/3]" />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#252C29]/65">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">HS Code {product.hsCode}</span>
                <span aria-hidden="true">·</span>
                <span>{product.origin}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123D2B] tracking-tight">
                {product.name}
              </h1>

              <p className="text-base text-[#252C29]/85 leading-relaxed">{product.summary}</p>

              <div className="p-4 bg-[#F7F7F2] border border-[#252C29]/10 rounded-md text-sm text-[#252C29]/85">
                <span className="font-semibold text-[#123D2B]">Seasonal &amp; Supply Note: </span>
                {product.seasonality}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onRequestQuoteForProduct(product.name)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E99A26] text-[#123D2B] text-sm font-semibold hover:bg-[#D48616] transition-colors cursor-pointer"
                >
                  <span>Request Quote for {product.shortName}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <DownloadProductCatalogueButton variant="outline" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer Specification Table */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-[#252C29]/12 rounded-lg overflow-hidden">
              <div className="px-6 py-4 bg-[#123D2B] text-white flex items-center justify-between gap-4">
                <h2 className="font-display text-lg font-bold">
                  International Buyer Specification Sheet
                </h2>
                <span className="font-mono-tabular text-xs text-[#E99A26]">
                  HS {product.hsCode}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <tbody>
                    {specRows.map((row) => (
                      <tr
                        key={row.label}
                        className="border-b border-[#252C29]/10 last:border-b-0"
                      >
                        <th
                          scope="row"
                          className="py-3.5 px-6 font-semibold text-[#123D2B] bg-[#F7F7F2]/60 w-48 sm:w-56 align-top"
                        >
                          {row.label}
                        </th>
                        <td
                          className={`py-3.5 px-6 text-[#252C29]/90 ${
                            row.mono ? 'font-mono-tabular font-semibold text-[#123D2B]' : ''
                          }`}
                        >
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Batch Verification Notice */}
            <div className="p-5 bg-white border border-[#252C29]/12 rounded-lg flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#123D2B] shrink-0 mt-0.5" />
              <p className="text-sm text-[#252C29]/85 leading-relaxed">
                <strong className="text-[#123D2B]">Batch Verification Policy:</strong> These
                specifications are verified for each actual product batch and supplier prior to
                dispatch. Unverified values are never published or assumed on commercial contracts.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#252C29]/12 rounded-lg p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#123D2B]">
                Commercial &amp; Handling Notes
              </h3>
              <ul className="space-y-3 text-sm text-[#252C29]/85 leading-relaxed list-disc pl-5">
                {product.commercialNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#252C29]/10">
                <button
                  type="button"
                  onClick={() => onRequestQuoteForProduct(product.name)}
                  className="w-full py-2.5 px-4 rounded-md bg-[#123D2B] text-white text-sm font-semibold hover:bg-[#0C2A1E] transition-colors cursor-pointer"
                >
                  Enquire on This Specification
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Commodities */}
      <section className="py-12 bg-white border-t border-[#252C29]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-[#123D2B] mb-6">
            Additional Export Commodities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProducts.map((item) => (
              <a
                key={item.slug}
                href={`/products/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/products/${item.slug}`);
                }}
                className="p-5 bg-[#F7F7F2] border border-[#252C29]/10 rounded-lg hover:border-[#123D2B]/40 transition-colors space-y-1.5"
              >
                <p className="text-xs text-[#252C29]/65 font-mono-tabular">HS {item.hsCode}</p>
                <h3 className="font-display text-base font-bold text-[#123D2B]">{item.name}</h3>
                <p className="text-xs text-[#252C29]/75">{item.origin}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
