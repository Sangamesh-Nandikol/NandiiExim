import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BullHornsLogo } from './BrandMark';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const TOP_NAV_LINKS = [
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Quality', path: '/quality' },
  { label: 'Markets', path: '/markets' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Our Services', path: '/services' },
  { label: 'Quality & Compliance', path: '/quality' },
  { label: 'Export Markets', path: '/markets' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact Us', path: '/contact' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/products' && currentPath.startsWith('/products')) return true;
    return currentPath === path;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#252C29]/10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="inline-flex items-center gap-2.5 text-[#123D2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E99A26]"
        >
          <BullHornsLogo className="w-7 h-7 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight">NANDII EXIM</span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {TOP_NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E99A26] ${
                  active
                    ? 'text-[#123D2B] border-[#E99A26]'
                    : 'text-[#252C29]/75 border-transparent hover:text-[#123D2B] hover:border-[#123D2B]/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-md bg-[#123D2B] text-[#F7F7F2] hover:bg-[#0C2A1E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E99A26]"
          >
            Request Quote
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#123D2B] hover:bg-[#F7F7F2] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#252C29]/12 px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {MOBILE_ALL_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNav(e, item.path)}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#123D2B] text-white'
                      : 'text-[#252C29] hover:bg-[#F7F7F2]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#252C29]/10">
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-md bg-[#E99A26] text-[#123D2B]"
              >
                Request a Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
