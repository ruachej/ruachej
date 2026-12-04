import { ArrowRight, HelpCircle } from 'lucide-react';
import { CATEGORY_LABELS, WORLD_QUESTIONS } from '../data/initialData';
import { WorldQuestionItem } from '../types';

interface WorldQuestionsSectionProps {
  onSelectQuestion: (question: WorldQuestionItem) => void;
}

export function WorldQuestionsSection({
  onSelectQuestion,
}: WorldQuestionsSectionProps) {
  return (
    <section id="world-questions" className="py-14 sm:py-18 border-t border-[#E4DBD0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#7C654F] mb-2">
              궁금증에서 출발한 생각
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#273440]">
              세상 질문
            </h2>
          </div>
          <p className="text-sm text-[#556370]">
            정답을 단정하기보다, 작은 궁금증에서 출발해 생각을 넓혀 가는 탐구 공간입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORLD_QUESTIONS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectQuestion(item)}
              className="group text-left bg-white border border-[#E4DBD0] rounded-2xl p-6 sm:p-7 hover:border-[#273440] transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#273440]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#788490]">
                  <span className="font-medium text-[#7C654F] tabular-nums">
                    질문 0{idx + 1} · {CATEGORY_LABELS[item.category]}
                  </span>
                  <HelpCircle className="w-4 h-4 text-[#96A0AA] group-hover:text-[#273440] transition-colors" />
                </div>

                <h3 className="mt-4 font-serif text-xl font-bold text-[#273440] leading-snug group-hover:text-[#7C654F] transition-colors">
                  {item.question}
                </h3>

                <p className="mt-3 text-sm text-[#556370] leading-relaxed line-clamp-3">
                  {item.lead}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0E9DF] flex items-center justify-between text-sm font-medium text-[#273440] group-hover:text-[#7C654F] transition-colors">
                <span>관련 탐구 읽기</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
