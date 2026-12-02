import React, { useState } from 'react';
import { Package } from 'lucide-react';
import type { ProductItem } from '../data/products';

export function ProductVisual({
  product,
  aspectClass = 'aspect-[4/3]',
}: {
  product: ProductItem;
  aspectClass?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (product.visualKind === 'pulses-spec') {
    return (
      <div
        className={`${aspectClass} w-full bg-[#123D2B] text-[#F7F7F2] p-6 flex flex-col justify-between border-b border-[#252C29]/10`}
      >
        <div className="flex items-center justify-between text-xs text-[#F7F7F2]/75">
          <span>HS {product.hsCode}</span>
          <span>Sortex Export Grade</span>
        </div>
        <div className="my-auto py-2">
          <svg
            viewBox="0 0 180 64"
            className="w-full max-w-[180px] h-14 text-[#E99A26]"
            aria-hidden="true"
          >
            <circle cx="28" cy="32" r="16" fill="currentColor" fillOpacity="0.9" />
            <path d="M28 16 A16 16 0 0 1 28 48 Z" fill="#123D2B" fillOpacity="0.35" />
            <circle cx="76" cy="32" r="14" stroke="#F7F7F2" strokeWidth="1.5" fill="none" />
            <circle cx="76" cy="32" r="8" fill="#E99A26" fillOpacity="0.65" />
            <rect x="112" y="18" width="54" height="28" rx="4" stroke="#F7F7F2" strokeWidth="1.5" fill="none" />
            <line x1="122" y1="28" x2="156" y2="28" stroke="#E99A26" strokeWidth="2" />
            <line x1="122" y1="36" x2="148" y2="36" stroke="#F7F7F2" strokeOpacity="0.65" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="text-xs text-[#F7F7F2]/85 flex items-center justify-between border-t border-white/15 pt-3">
          <span>Toor · Chana · Kabuli · Moong</span>
          <span className="font-mono-tabular">25 / 50 kg</span>
        </div>
      </div>
    );
  }

  if (product.visualKind === 'custom-sourcing') {
    return (
      <div
        className={`${aspectClass} w-full bg-[#EFEFE8] text-[#123D2B] p-6 flex flex-col justify-between border-b border-[#252C29]/10`}
      >
        <div className="flex items-center justify-between text-xs text-[#252C29]/70">
          <span>Multi-Category Sourcing</span>
          <span>B2B Consolidation</span>
        </div>
        <div className="my-auto space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white border border-[#252C29]/10 p-2.5 rounded text-xs font-medium text-[#123D2B]">
              Dehydrated Foods
            </div>
            <div className="bg-white border border-[#252C29]/10 p-2.5 rounded text-xs font-medium text-[#123D2B]">
              Jaggery & Spices
            </div>
            <div className="bg-white border border-[#252C29]/10 p-2.5 rounded text-xs font-medium text-[#123D2B]">
              General Trade
            </div>
          </div>
        </div>
        <div className="text-xs text-[#252C29]/75 flex items-center justify-between border-t border-[#252C29]/10 pt-3">
          <span>Verified Indian Manufacturers</span>
          <span>FCL / LCL</span>
        </div>
      </div>
    );
  }

  if (!product.image || imgError) {
    return (
      <div
        className={`${aspectClass} w-full bg-[#EFEFE8] text-[#123D2B] flex flex-col items-center justify-center gap-2 p-6`}
      >
        <Package className="w-8 h-8 text-[#123D2B]/70" />
        <span className="text-sm font-medium">{product.name}</span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#EFEFE8]`}>
      <img
        src={product.image}
        alt={`${product.name} — ${product.origin}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}
