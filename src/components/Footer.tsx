import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#08090D] py-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.18em] text-[#F4F4F4]">
            {PROFILE_DATA.brandName} // {PROFILE_DATA.designerName.toUpperCase()}
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-[#8B909C]">
            {PROFILE_DATA.demoNotice}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex w-fit items-center gap-2 border border-white/15 bg-[#10131B] px-4 py-2 font-mono text-xs tracking-[0.16em] text-[#F4F4F4] transition-colors hover:border-[#A6FF4D] hover:text-[#A6FF4D]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>BACK TO TOP</span>
        </button>
      </div>
    </footer>
  );
};
