import { ArrowUpRight } from 'lucide-react';
import { STORY_CATEGORIES } from '../data/initialData';
import { StoryCategoryId } from '../types';

interface StoryMenuSectionProps {
  activeCategory: 'all' | StoryCategoryId;
  onSelectCategory: (category: StoryCategoryId, subTopic?: string) => void;
}

export function StoryMenuSection({
  activeCategory,
  onSelectCategory,
}: StoryMenuSectionProps) {
  return (
    <section id="story-menu" className="py-14 sm:py-18 border-t border-[#E4DBD0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#7C654F] mb-2">
              주제별 공간
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#273440]">
              이야기 메뉴
            </h2>
          </div>
          <p className="text-sm text-[#556370]">
            관심 있는 주제를 선택하면 아래 최신 이야기 공간으로 바로 이동합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;

            return (
              <div
                key={category.id}
                className={`bg-white rounded-2xl p-6 sm:p-7 border transition-colors duration-150 flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#273440]'
                    : 'border-[#E4DBD0] hover:border-[#BEB2A0]'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#273440] rounded-lg"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-sm font-semibold text-[#7C654F] tabular-nums">
                        {category.indexLabel}.
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#788490] group-hover:text-[#273440] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    <h3 className="mt-3 font-serif text-xl sm:text-2xl font-bold text-[#273440] group-hover:text-[#7C654F] transition-colors">
                      {category.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#556370] leading-relaxed">
                      {category.description}
                    </p>
                  </button>

                  <div className="mt-6 pt-4 border-t border-[#EAE3D8]">
                    <p className="text-xs font-medium text-[#788490] mb-2.5">
                      세부 주제
                    </p>
                    <ul className="divide-y divide-[#F0E9DF]">
                      {category.subTopics.map((subTopic) => (
                        <li key={subTopic}>
                          <button
                            type="button"
                            onClick={() => onSelectCategory(category.id, subTopic)}
                            className="w-full py-2 text-left text-sm text-[#273440] hover:text-[#7C654F] flex items-center justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#273440]"
                          >
                            <span>{subTopic}</span>
                            <span className="text-xs text-[#96A0AA]" aria-hidden="true">
                              →
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAE3D8]">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="w-full py-2.5 px-4 text-sm font-medium text-[#273440] bg-[#FAF7F2] border border-[#E4DBD0] rounded-lg hover:bg-[#EFE8DC] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    {category.title} 글 모아보기
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
