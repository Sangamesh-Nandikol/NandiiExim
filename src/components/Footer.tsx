import React from 'react';
import {
  BullHornsLogo,
  DownloadCompanyProfileButton,
  DownloadProductCatalogueButton,
} from './BrandMark';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS } from '../data/products';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#123D2B] text-[#F7F7F2] border-t border-[#0C2A1E] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Registered Business Details */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <BullHornsLogo className="w-7 h-7" strokeColor="#F7F7F2" />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {COMPANY_INFO.name}
              </span>
            </div>
            <p className="text-sm text-[#F7F7F2]/80 leading-relaxed">
              {COMPANY_INFO.tagline} Merchant exporter and international trading house sourcing
              verified Indian agricultural and commercial commodities.
            </p>
            <div className="text-sm space-y-1 text-[#F7F7F2]/85">
              <p>{COMPANY_INFO.location}</p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#E99A26] hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>Website: {COMPANY_INFO.website}</p>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Company & Trade</h3>
            <ul className="space-y-2.5 text-sm text-[#F7F7F2]/80">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="hover:text-white"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleNav(e, '/services')}
                  className="hover:text-white"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/quality"
                  onClick={(e) => handleNav(e, '/quality')}
                  className="hover:text-white"
                >
                  Quality & Compliance
                </a>
              </li>
              <li>
                <a
                  href="/markets"
                  onClick={(e) => handleNav(e, '/markets')}
                  className="hover:text-white"
                >
                  Export Markets
                </a>
              </li>
              <li>
                <a
                  href="/insights"
                  onClick={(e) => handleNav(e, '/insights')}
                  className="hover:text-white"
                >
                  Export Insights
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="hover:text-white"
                >
                  Contact Us & RFQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Portfolio */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Product Portfolio
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F7F2]/80">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <a
                    href={`/products/${product.slug}`}
                    onClick={(e) => handleNav(e, `/products/${product.slug}`)}
                    className="hover:text-white"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Buyer Dossiers & Direct Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Buyer Resources
            </h3>
            <div className="flex flex-col items-start gap-2.5">
              <DownloadCompanyProfileButton variant="ghost" />
              <DownloadProductCatalogueButton variant="ghost" />
            </div>
            <div className="pt-2 border-t border-white/15 space-y-2 text-sm text-[#F7F7F2]/80">
              <p>Direct Trade Enquiries:</p>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello NANDII EXIM, I would like to discuss an international B2B trade enquiry.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-medium text-[#E99A26] hover:underline"
              >
                Connect via WhatsApp Business
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#F7F7F2]/70">
          <p>
            © {new Date().getFullYear()} NANDII EXIM, Sangli, Maharashtra, India. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/legal/privacy"
              onClick={(e) => handleNav(e, '/legal/privacy')}
              className="hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/legal/terms"
              onClick={(e) => handleNav(e, '/legal/terms')}
              className="hover:text-white"
            >
              Terms and Conditions
            </a>
            <a
              href="/legal/shipping-payment"
              onClick={(e) => handleNav(e, '/legal/shipping-payment')}
              className="hover:text-white"
            >
              Shipping & Payment Terms
            </a>
            <a
              href="/legal/disclaimer"
              onClick={(e) => handleNav(e, '/legal/disclaimer')}
              className="hover:text-white"
            >
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
