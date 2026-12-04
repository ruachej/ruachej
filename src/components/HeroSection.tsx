import { useRef } from 'react';
import { Camera, RotateCcw } from 'lucide-react';
import { INITIAL_PROFILE_IMAGE } from '../data/initialData';

interface HeroSectionProps {
  profileImage: string;
  onChangeProfileImage: (newImageUrl: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function HeroSection({
  profileImage,
  onChangeProfileImage,
  onNavigateSection,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isCustomImage = profileImage !== INITIAL_PROFILE_IMAGE;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeProfileImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <section id="home" className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E4DBD0] rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Circular Profile Image Area (Replaceable) */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative group">
                <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full p-2 bg-[#FAF7F2] border border-[#DFD5C7]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#EFE8DC]">
                    <img
                      src={profileImage}
                      alt="세상참견 운영자 프로필 사진"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = INITIAL_PROFILE_IMAGE;
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label="프로필 사진 파일 선택"
              />

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#556370] bg-[#FAF7F2] border border-[#E4DBD0] rounded-lg hover:text-[#273440] hover:border-[#CBBFAD] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#273440]"
                >
                  <Camera className="w-3.5 h-3.5" />
                  프로필 사진 교체
                </button>

                {isCustomImage && (
                  <button
                    type="button"
                    onClick={() => onChangeProfileImage(INITIAL_PROFILE_IMAGE)}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#788490] hover:text-[#273440] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#273440]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    기본 사진
                  </button>
                )}
              </div>
            </div>

            {/* Right: Editorial Introduction */}
            <div className="md:col-span-7 text-center md:text-left">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#273440] leading-tight">
                세상참견
              </h1>

              <p className="mt-4 font-serif text-xl sm:text-2xl font-medium text-[#465462] tracking-wide">
                無用과 有用의 境界를 游泳
              </p>

              <div className="mt-8 pt-6 border-t border-[#E4DBD0]">
                <p className="text-sm sm:text-base text-[#556370] leading-relaxed max-w-xl mx-auto md:mx-0">
                  책과 역사, 문화와 생활, 그리고 디지털 기술까지.
                  <br />
                  거창한 전문 지식보다 일상에서 건져 올린 다정한 호기심을 차분하게 기록하고 나눕니다.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <button
                  type="button"
                  onClick={() => onNavigateSection('today-book')}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273440]"
                >
                  오늘의 책 기록하기
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('story-menu')}
                  className="px-4 py-2.5 text-sm font-medium text-[#273440] hover:text-[#7C654F] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#273440]"
                >
                  이야기 살펴보기 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
