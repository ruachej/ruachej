import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CategoryFilter } from '../types';

interface HeaderProps {
  onNavigateSection: (sectionId: string, category?: CategoryFilter) => void;
  onOpenWriteStory: () => void;
}

const NAV_ITEMS: Array<{
  label: string;
  sectionId: string;
  category?: CategoryFilter;
}> = [
  { label: '홈', sectionId: 'home' },
  { label: '오늘의 책', sectionId: 'today-book' },
  { label: '매일 배움', sectionId: 'latest-stories', category: 'daily-learning' },
  { label: '하루 생활', sectionId: 'latest-stories', category: 'daily-life' },
  { label: '디지털판', sectionId: 'latest-stories', category: 'digital-board' },
  { label: '홈페이지 소개', sectionId: 'about' },
];

export function Header({ onNavigateSection, onOpenWriteStory }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string, category?: CategoryFilter) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId, category);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E4DBD0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-xl font-bold tracking-tight text-[#273440] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#273440]"
        >
          세상참견
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#556370]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.sectionId, item.category);
              }}
              className="py-1 border-b border-transparent hover:border-[#273440] hover:text-[#273440] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#273440]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenWriteStory}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273440]"
          >
            이야기 쓰기
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#273440] hover:bg-[#EFE8DC] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#273440]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="모바일 메뉴"
          className="md:hidden bg-[#FAF7F2] border-b border-[#E4DBD0] px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.sectionId, item.category);
              }}
              className="block px-3 py-2.5 text-base font-medium text-[#273440] rounded-lg hover:bg-[#EFE8DC] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#E4DBD0]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWriteStory();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors cursor-pointer"
            >
              이야기 쓰기
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
