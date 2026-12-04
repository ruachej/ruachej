import { ArrowRight, Plus } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/initialData';
import { CategoryFilter, StoryItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface LatestStoriesSectionProps {
  stories: StoryItem[];
  activeCategory: CategoryFilter;
  activeSubTopic: string | null;
  onChangeFilter: (category: CategoryFilter, subTopic?: string | null) => void;
  onSelectStory: (story: StoryItem) => void;
  onOpenWriteStory: () => void;
}

const FILTER_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: '전체' },
  { id: 'daily-learning', label: '매일 배움' },
  { id: 'daily-life', label: '하루 생활' },
  { id: 'digital-board', label: '디지털판' },
];

export function LatestStoriesSection({
  stories,
  activeCategory,
  activeSubTopic,
  onChangeFilter,
  onSelectStory,
  onOpenWriteStory,
}: LatestStoriesSectionProps) {
  const filteredStories = stories.filter((story) => {
    if (activeCategory !== 'all' && story.category !== activeCategory) {
      return false;
    }
    if (activeSubTopic && story.subTopic !== activeSubTopic) {
      return false;
    }
    return true;
  });

  return (
    <section id="latest-stories" className="py-14 sm:py-18 border-t border-[#E4DBD0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#7C654F] mb-2">
              최근 기록
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#273440]">
              최신 이야기
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Functional Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="이야기 분류 선택"
              className="inline-flex items-center gap-1 p-1 bg-[#EFE8DC] rounded-lg"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onChangeFilter(tab.id, null)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#273440] ${
                      isActive
                        ? 'bg-white text-[#273440] shadow-xs'
                        : 'text-[#556370] hover:text-[#273440]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenWriteStory}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-[#273440] bg-white border border-[#DFD5C7] rounded-lg hover:border-[#273440] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#273440]"
            >
              <Plus className="w-4 h-4" />
              새 글 남기기
            </button>
          </div>
        </div>

        {/* Active sub-topic indicator */}
        {activeSubTopic && (
          <div className="mb-6 flex items-center justify-between gap-4 px-4 py-3 bg-white border border-[#E4DBD0] rounded-xl text-sm">
            <p className="text-[#556370]">
              선택한 주제: <strong className="font-medium text-[#273440]">{activeSubTopic}</strong>
            </p>
            <button
              type="button"
              onClick={() => onChangeFilter(activeCategory, null)}
              className="text-xs font-medium text-[#7C654F] hover:text-[#273440] underline cursor-pointer whitespace-nowrap"
            >
              주제 필터 해제
            </button>
          </div>
        )}

        {filteredStories.length === 0 ? (
          <div className="bg-white border border-[#E4DBD0] rounded-2xl p-10 text-center">
            <p className="font-serif text-lg text-[#273440]">
              선택한 주제에 아직 등록된 이야기가 없습니다.
            </p>
            <p className="mt-2 text-sm text-[#556370]">
              첫 번째 이야기를 직접 작성해 보시거나, 전체 글을 살펴보실 수 있습니다.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenWriteStory}
                className="px-4 py-2 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] cursor-pointer"
              >
                이야기 작성하기
              </button>
              <button
                type="button"
                onClick={() => onChangeFilter('all', null)}
                className="px-4 py-2 text-sm font-medium text-[#273440] bg-[#FAF7F2] border border-[#E4DBD0] rounded-lg hover:bg-[#EFE8DC] cursor-pointer"
              >
                전체 이야기 보기
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredStories.map((story) => (
              <article
                key={story.id}
                onClick={() => onSelectStory(story)}
                className="group bg-white border border-[#E4DBD0] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#BEB2A0] transition-colors duration-150 cursor-pointer"
              >
                <div>
                  <ResilientImage
                    src={story.imageUrl}
                    alt={story.title}
                    fallbackTitle={story.title}
                    containerClassName="aspect-[4/3] w-full"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />

                  <div className="p-6">
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#788490] tabular-nums">
                      <span className="font-medium text-[#7C654F]">
                        {CATEGORY_LABELS[story.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{story.subTopic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.date}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-lg sm:text-xl font-bold text-[#273440] leading-snug group-hover:text-[#7C654F] transition-colors">
                      {story.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#556370] leading-relaxed line-clamp-3">
                      {story.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#F0E9DF] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectStory(story);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#273440] group-hover:text-[#7C654F] transition-colors cursor-pointer"
                  >
                    자세히 보기
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
