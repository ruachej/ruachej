import { useState } from 'react';
import { BookOpen, Check, Pencil, Trash2, X } from 'lucide-react';
import { TODAY_BOOK_IMAGE } from '../data/initialData';
import { BookNote } from '../types';
import { ResilientImage } from './ResilientImage';

interface TodayBookSectionProps {
  books: BookNote[];
  onAddBook: (title: string, memo: string) => void;
  onUpdateBook: (id: string, title: string, memo: string) => void;
  onDeleteBook: (id: string) => void;
}

export function TodayBookSection({
  books,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
}: TodayBookSectionProps) {
  const [title, setTitle] = useState('');
  const [memo, setMemo] = useState('');
  const [formError, setFormError] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editMemo, setEditMemo] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedMemo = memo.trim();

    if (!trimmedTitle) {
      setFormError('책 제목을 입력해 주세요.');
      return;
    }

    onAddBook(
      trimmedTitle,
      trimmedMemo || '책상 위에 올려두고 천천히 읽어 나가려는 책입니다.'
    );
    setTitle('');
    setMemo('');
    setFormError('');
  };

  const startEdit = (book: BookNote) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditMemo(book.memo);
    setConfirmDeleteId(null);
  };

  const saveEdit = (id: string) => {
    if (!editTitle.trim()) return;
    onUpdateBook(id, editTitle.trim(), editMemo.trim());
    setEditingId(null);
  };

  return (
    <section id="today-book" className="py-14 sm:py-18 border-t border-[#E4DBD0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#273440]">
            오늘의 책
          </h2>
        </div>

        {/* Input Panel + Visual Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-white border border-[#E4DBD0] rounded-2xl overflow-hidden flex flex-col">
            <ResilientImage
              src={TODAY_BOOK_IMAGE}
              alt="책상 위에 놓인 책과 오후의 햇살"
              fallbackTitle="오늘의 책"
              containerClassName="aspect-[4/3] lg:aspect-auto lg:h-60 w-full"
            />
            <div className="p-6 flex-1 flex flex-col justify-between bg-[#FAF7F2]/60">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#273440]">
                  읽고, 멈추고, 적어 두는 시간
                </h3>
                <p className="mt-2 text-sm text-[#556370] leading-relaxed">
                  다 읽은 책이 아니어도 좋습니다. 오늘 펼친 책의 제목과 마음에 걸린 짧은 생각 한 줄을 기록해 보세요.
                </p>
              </div>
              <p className="mt-4 pt-4 border-t border-[#E4DBD0] text-xs text-[#788490] tabular-nums">
                기록된 책 {books.length}권 · 브라우저에 자동 저장됨
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white border border-[#E4DBD0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="book-title-input"
                  className="block text-sm font-medium text-[#273440] mb-2"
                >
                  책 제목
                </label>
                <input
                  id="book-title-input"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="예: 오늘 펼쳐 본 책의 제목을 입력하세요"
                  className="w-full px-4 py-3 text-sm sm:text-base text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl placeholder:text-[#96A0AA] focus:outline-none focus:border-[#273440] focus:bg-white transition-colors"
                />
                {formError && (
                  <p className="mt-1.5 text-xs text-[#9A3412]" role="alert">
                    {formError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="book-memo-input"
                  className="block text-sm font-medium text-[#273440] mb-2"
                >
                  독서 메모
                </label>
                <textarea
                  id="book-memo-input"
                  rows={4}
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="기억하고 싶은 문장이나 책을 읽으며 든 개인적인 생각을 자유롭게 적어 주세요."
                  className="w-full px-4 py-3 text-sm sm:text-base text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl placeholder:text-[#96A0AA] focus:outline-none focus:border-[#273440] focus:bg-white transition-colors resize-y"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273440]"
              >
                <BookOpen className="w-4 h-4" />
                책 기록하기
              </button>
            </div>
          </form>
        </div>

        {/* Recorded Book Notes List */}
        <div className="mt-8">
          {books.length === 0 ? (
            <div className="bg-white border border-[#E4DBD0] rounded-2xl p-8 text-center text-sm text-[#556370]">
              아직 기록된 책이 없습니다. 위 입력창에 오늘의 책과 메모를 남겨 보세요.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {books.map((book) => {
                const isEditing = editingId === book.id;
                const isConfirmingDelete = confirmDeleteId === book.id;

                return (
                  <article
                    key={book.id}
                    className="bg-white border border-[#E4DBD0] rounded-2xl p-6 flex flex-col justify-between"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          aria-label="책 제목 수정"
                          className="w-full px-3 py-2 text-sm font-medium text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-lg focus:outline-none focus:border-[#273440]"
                        />
                        <textarea
                          rows={3}
                          value={editMemo}
                          onChange={(e) => setEditMemo(e.target.value)}
                          aria-label="독서 메모 수정"
                          className="w-full px-3 py-2 text-sm text-[#273440] bg-[#FAF7F2] border border-[#DFD5C7] rounded-lg focus:outline-none focus:border-[#273440]"
                        />
                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#556370] hover:text-[#273440] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            취소
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEdit(book.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#273440] rounded-lg hover:bg-[#1E2933] cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            저장
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <div className="flex items-center justify-between gap-3 text-xs text-[#788490] tabular-nums">
                            <span>
                              {book.isSample ? '예시 독서 기록' : '나의 독서 기록'} · {book.createdAt}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => startEdit(book)}
                                aria-label={`${book.title} 수정`}
                                className="p-1.5 text-[#788490] hover:text-[#273440] rounded transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              {isConfirmingDelete ? (
                                <span className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onDeleteBook(book.id);
                                      setConfirmDeleteId(null);
                                    }}
                                    className="text-xs font-medium text-[#9A3412] hover:underline cursor-pointer"
                                  >
                                    삭제 확인
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="text-xs text-[#788490] hover:text-[#273440] cursor-pointer"
                                  >
                                    취소
                                  </button>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(book.id)}
                                  aria-label={`${book.title} 삭제`}
                                  className="p-1.5 text-[#788490] hover:text-[#9A3412] rounded transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          <h3 className="mt-2 font-serif text-lg font-semibold text-[#273440]">
                            {book.title}
                          </h3>
                          <p className="mt-2.5 text-sm text-[#556370] leading-relaxed whitespace-pre-line">
                            {book.memo}
                          </p>
                        </div>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
