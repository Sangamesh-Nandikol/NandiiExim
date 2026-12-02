import React from 'react';
import { createCompanyProfilePdf, createProductCataloguePdf } from '../utils/pdfGenerator';
import { PRODUCTS } from '../data/products';

export function BullHornsLogo({
  className = 'w-7 h-7',
  accentColor = '#E99A26',
  strokeColor = 'currentColor',
}: {
  className?: string;
  accentColor?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stylized Bull Horns & Head Crest */}
      <path
        d="M7 10C7 17.5 12.2 21.5 20 21.5C27.8 21.5 33 17.5 33 10"
        stroke={accentColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M12.5 18.5L15.2 29.5L20 33.5L24.8 29.5L27.5 18.5"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M17 24.5H23"
        stroke={accentColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="14" r="2" fill={accentColor} />
    </svg>
  );
}

export function triggerPdfDownload(bytes: Uint8Array, filename: string): void {
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function DownloadCompanyProfileButton({
  variant = 'outline',
  className = '',
}: {
  variant?: 'outline' | 'solid' | 'ghost';
  className?: string;
}) {
  const handleDownload = () => {
    const bytes = createCompanyProfilePdf();
    triggerPdfDownload(bytes, 'NANDII-EXIM-Company-Profile.pdf');
  };

  const base =
    'inline-flex items-center justify-center gap-2 text-sm font-medium rounded-md px-4 py-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E99A26]';
  const styles =
    variant === 'solid'
      ? 'bg-[#123D2B] text-[#F7F7F2] hover:bg-[#0C2A1E]'
      : variant === 'ghost'
        ? 'text-[#F7F7F2]/90 hover:text-white underline-offset-4 hover:underline px-0 py-1'
        : 'border border-[#123D2B]/30 bg-white text-[#123D2B] hover:border-[#123D2B] hover:bg-[#F7F7F2]';

  return (
    <button type="button" onClick={handleDownload} className={`${base} ${styles} ${className}`}>
      <span>Download Company Profile (PDF)</span>
    </button>
  );
}

export function DownloadProductCatalogueButton({
  variant = 'outline',
  className = '',
}: {
  variant?: 'outline' | 'solid' | 'ghost';
  className?: string;
}) {
  const handleDownload = () => {
    const bytes = createProductCataloguePdf(PRODUCTS);
    triggerPdfDownload(bytes, 'NANDII-EXIM-Product-Catalogue.pdf');
  };

  const base =
    'inline-flex items-center justify-center gap-2 text-sm font-medium rounded-md px-4 py-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E99A26]';
  const styles =
    variant === 'solid'
      ? 'bg-[#E99A26] text-[#123D2B] font-semibold hover:bg-[#D48616]'
      : variant === 'ghost'
        ? 'text-[#F7F7F2]/90 hover:text-white underline-offset-4 hover:underline px-0 py-1'
        : 'border border-[#123D2B]/30 bg-white text-[#123D2B] hover:border-[#123D2B] hover:bg-[#F7F7F2]';

  return (
    <button type="button" onClick={handleDownload} className={`${base} ${styles} ${className}`}>
      <span>Download Product Catalogue (PDF)</span>
    </button>
  );
}
