import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, ImagePlus, Mail, Pencil, Trash2, X } from 'lucide-react';
import {
  CATEGORY_DEFAULT_IMAGES,
  CATEGORY_LABELS,
  STORY_CATEGORIES,
} from '../data/initialData';
import { StoryCategoryId, StoryItem, WorldQuestionItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface StoryDetailModalProps {
  story: StoryItem | null;
  onClose: () => void;
  onEdit: (story: StoryItem) => void;
  onDelete: (id: string) => void;
}

export function StoryDetailModal({
  story,
  onClose,
  onEdit,
  onDelete,
}: StoryDetailModalProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [story?.id]);

  useEffect(() => {
    if (!story) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2933]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#E4DBD0] rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF7F2]/95 backdrop-blur-xs border-b border-[#E4DBD0]">
          <div className="flex items-center gap-2 text-xs text-[#788490] tabular-nums">
            <span className="font-medium text-[#7C654F]">
              {CATEGORY_LABELS[story.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{story.subTopic}</span>
            <span aria-hidden="true">·</span>
            <span>{story.date}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 text-[#556370] hover:text-[#273440] hover:bg-[#EFE8DC] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-10 bg-white">
          <h2
            id="story-modal-title"
            className="font-serif text-2xl sm:text-3xl font-bold text-[#273440] leading-snug"
          >
            {story.title}
          </h2>
          <p className="mt-3 text-base text-[#556370] leading-relaxed">
            {story.summary}
          </p>

          <ResilientImage
            src={story.imageUrl}
            alt={story.title}
            fallbackTitle={story.title}
            containerClassName="mt-6 aspect-[16/10] w-full rounded-xl"
          />

          <div className="mt-8 space-y-5 max-w-prose text-base text-[#273440] leading-[1.85]">
            {story.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 bg-[#FAF7F2] border-t border-[#E4DBD0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(story)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#273440] bg-white border border-[#DFD5C7] rounded-lg hover:border-[#273440] transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              내용 수정
            </button>

            {confirmDelete ? (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#9A3412]/30 rounded-lg">
                <span className="text-xs text-[#9A3412]">정말 삭제할까요?</span>
                <button
                  type="button"
                  onClick={() => {
                    onDelete(story.id);
                    onClose();
                  }}
                  className="text-xs font-semibold text-[#9A3412] hover:underline cursor-pointer"
                >
                  삭제
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="text-xs text-[#556370] hover:text-[#273440] cursor-pointer"
                >
                  취소
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#788490] hover:text-[#9A3412] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                삭제
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors cursor-pointer"
          >
            목록으로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}

interface QuestionDetailModalProps {
  question: WorldQuestionItem | null;
  onClose: () => void;
  onExploreCategory: (category: StoryCategoryId, subTopic: string) => void;
}

export function QuestionDetailModal({
  question,
  onClose,
  onExploreCategory,
}: QuestionDetailModalProps) {
  useEffect(() => {
    if (!question) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, onClose]);

  if (!question) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2933]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E4DBD0] rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF7F2] border-b border-[#E4DBD0]">
          <span className="text-xs font-medium text-[#7C654F]">
            세상 질문 · {CATEGORY_LABELS[question.category]} · {question.subTopic}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 text-[#556370] hover:text-[#273440] hover:bg-[#EFE8DC] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-10">
          <h2
            id="question-modal-title"
            className="font-serif text-2xl sm:text-3xl font-bold text-[#273440] leading-snug"
          >
            {question.question}
          </h2>
          <p className="mt-4 text-base text-[#556370] leading-relaxed">
            {question.lead}
          </p>

          <div className="my-6 h-px bg-[#E4DBD0]" aria-hidden="true" />

          <div className="space-y-5 text-base text-[#273440] leading-[1.85]">
            {question.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8 p-5 bg-[#FAF7F2] border border-[#E4DBD0] rounded-xl">
            <p className="text-xs font-medium text-[#7C654F] mb-1.5">
              오늘의 생각 메모
            </p>
            <p className="text-sm sm:text-base text-[#273440] leading-relaxed">
              {question.closingThought}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#FAF7F2] border-t border-[#E4DBD0] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onExploreCategory(question.category, question.subTopic);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#273440] bg-white border border-[#DFD5C7] rounded-lg hover:border-[#273440] transition-colors cursor-pointer"
          >
            {CATEGORY_LABELS[question.category]} 이야기 더 보기
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

interface StoryEditorModalProps {
  isOpen: boolean;
  editingStory: StoryItem | null;
  onClose: () => void;
  onSave: (storyData: Omit<StoryItem, 'id' | 'date'>, existingId?: string) => void;
}

export function StoryEditorModal({
  isOpen,
  editingStory,
  onClose,
  onSave,
}: StoryEditorModalProps) {
  const [category, setCategory] = useState<StoryCategoryId>('daily-learning');
  const [subTopic, setSubTopic] = useState<string>(STORY_CATEGORIES[0].subTopics[0]);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingStory) {
      setCategory(editingStory.category);
      setSubTopic(editingStory.subTopic);
      setTitle(editingStory.title);
      setSummary(editingStory.summary);
      setBodyText(editingStory.content.join('\n\n'));
      setImageUrl(editingStory.imageUrl);
    } else {
      setCategory('daily-learning');
      setSubTopic(STORY_CATEGORIES[0].subTopics[0]);
      setTitle('');
      setSummary('');
      setBodyText('');
      setImageUrl('');
    }
    setError('');
  }, [isOpen, editingStory]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentCategoryInfo =
    STORY_CATEGORIES.find((c) => c.id === category) ?? STORY_CATEGORIES[0];

  const handleCategoryChange = (nextCategory: StoryCategoryId) => {
    setCategory(nextCategory);
    const info = STORY_CATEGORIES.find((c) => c.id === nextCategory);
    if (info) {
      setSubTopic(info.subTopics[0]);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setError('글 제목을 입력해 주세요.');
      return;
    }
    if (!bodyText.trim()) {
      setError('본문 내용을 입력해 주세요.');
      return;
    }

    const paragraphs = bodyText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    const finalSummary =
      summary.trim() ||
      (paragraphs[0].length > 90
        ? `${paragraphs[0].slice(0, 90)}...`
        : paragraphs[0]);

    onSave(
      {
        category,
        subTopic,
        title: title.trim(),
        summary: finalSummary,
        content: paragraphs,
        imageUrl: imageUrl || CATEGORY_DEFAULT_IMAGES[category],
        isSample: false,
      },
      editingStory?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2933]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E4DBD0] rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF7F2] border-b border-[#E4DBD0]">
          <h2 id="editor-modal-title" className="font-serif text-lg font-bold text-[#273440]">
            {editingStory ? '이야기 수정하기' : '새 이야기 작성하기'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 text-[#556370] hover:text-[#273440] hover:bg-[#EFE8DC] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="story-category-select"
                className="block text-sm font-medium text-[#273440] mb-1.5"
              >
                이야기 분류
              </label>
              <select
                id="story-category-select"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as StoryCategoryId)}
                className="w-full px-3.5 py-2.5 text-sm text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl focus:outline-none focus:border-[#273440]"
              >
                {STORY_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="story-subtopic-select"
                className="block text-sm font-medium text-[#273440] mb-1.5"
              >
                세부 주제
              </label>
              <select
                id="story-subtopic-select"
                value={subTopic}
                onChange={(e) => setSubTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl focus:outline-none focus:border-[#273440]"
              >
                {currentCategoryInfo.subTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="story-title-input"
              className="block text-sm font-medium text-[#273440] mb-1.5"
            >
              제목
            </label>
            <input
              id="story-title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="이야기 제목을 입력하세요"
              className="w-full px-4 py-2.5 text-sm sm:text-base text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl focus:outline-none focus:border-[#273440] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="story-summary-input"
              className="block text-sm font-medium text-[#273440] mb-1.5"
            >
              간단한 설명
            </label>
            <input
              id="story-summary-input"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="목록 카드에 보일 한두 줄 소개 (비워 두면 본문 첫 문단으로 채워집니다)"
              className="w-full px-4 py-2.5 text-sm text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl focus:outline-none focus:border-[#273440] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="story-body-input"
              className="block text-sm font-medium text-[#273440] mb-1.5"
            >
              본문 내용
            </label>
            <textarea
              id="story-body-input"
              rows={6}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              placeholder="따뜻하고 차분한 생각을 자유롭게 적어 주세요. 줄바꿈으로 문단이 나뉩니다."
              className="w-full px-4 py-3 text-sm sm:text-base text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl focus:outline-none focus:border-[#273440] focus:bg-white resize-y"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-[#273440] mb-1.5">
              대표 이미지
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-lg hover:border-[#273440] transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                이미지 선택
              </button>
              {imageUrl ? (
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="text-xs text-[#788490] hover:text-[#273440] cursor-pointer"
                >
                  기본 이미지 사용으로 되돌리기
                </button>
              ) : (
                <span className="text-xs text-[#788490]">
                  선택하지 않으면 ‘{currentCategoryInfo.title}’ 기본 이미지가 적용됩니다.
                </span>
              )}
            </div>
          </div>

          {error && (
            <p className="text-xs text-[#9A3412]" role="alert">
              {error}
            </p>
          )}

          <div className="pt-4 border-t border-[#E4DBD0] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#556370] hover:text-[#273440] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors cursor-pointer"
            >
              {editingStory ? '수정 저장하기' : '이야기 등록하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const contactEmail = 'sesangchamgyeon@example.com';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2933]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-[#E4DBD0] rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF7F2] border-b border-[#E4DBD0]">
          <h2 id="contact-modal-title" className="font-serif text-lg font-bold text-[#273440]">
            연락처 안내
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 text-[#556370] hover:text-[#273440] hover:bg-[#EFE8DC] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-[#556370] leading-relaxed">
            세상참견의 글과 기록에 대한 생각이나 나누고 싶은 책 이야기가 있다면 아래 이메일로 편하게 안부를 전해 주세요.
          </p>

          <div className="p-4 bg-[#FAF7F2] border border-[#E4DBD0] rounded-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-[#7C654F] shrink-0" />
              <span className="text-sm font-medium text-[#273440] truncate">
                {contactEmail}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#273440] bg-white border border-[#DFD5C7] rounded-lg hover:border-[#273440] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14532D]" />
                  복사됨
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  주소 복사
                </>
              )}
            </button>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#FAF7F2] border-t border-[#E4DBD0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors cursor-pointer"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
