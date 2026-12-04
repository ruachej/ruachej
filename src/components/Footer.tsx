interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenContact: () => void;
}

export function Footer({ onNavigateSection, onOpenContact }: FooterProps) {
  return (
    <footer className="bg-[#EFE8DC]/70 border-t border-[#E4DBD0] py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('home');
            }}
            className="font-serif text-lg font-bold text-[#273440] whitespace-nowrap"
          >
            세상참견
          </a>
          <span className="hidden sm:inline text-[#CBBFAD]" aria-hidden="true">
            |
          </span>
          <p className="text-xs sm:text-sm text-[#556370] text-center sm:text-left">
            無用과 有用의 境界를 游泳 · 관심 갖고 알아가는 세상살기
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#556370]">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('about');
            }}
            className="hover:text-[#273440] transition-colors whitespace-nowrap"
          >
            홈페이지 소개
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="hover:text-[#273440] transition-colors cursor-pointer whitespace-nowrap"
          >
            연락처
          </button>
          <span className="text-xs text-[#788490] whitespace-nowrap">
            Copyright © 세상참견
          </span>
        </div>
      </div>
    </footer>
  );
}
