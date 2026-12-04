import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LatestStoriesSection } from './components/LatestStoriesSection';
import {
  ContactModal,
  QuestionDetailModal,
  StoryDetailModal,
  StoryEditorModal,
} from './components/Modals';
import { StoryMenuSection } from './components/StoryMenuSection';
import { StrengthsAndVisionSection } from './components/StrengthsAndVisionSection';
import { TodayBookSection } from './components/TodayBookSection';
import { WorldQuestionsSection } from './components/WorldQuestionsSection';
import {
  INITIAL_BOOK_NOTES,
  INITIAL_PROFILE_IMAGE,
  INITIAL_STORIES,
} from './data/initialData';
import {
  BookNote,
  CategoryFilter,
  StoryCategoryId,
  StoryItem,
  WorldQuestionItem,
} from './types';

const STORAGE_KEYS = {
  PROFILE_IMAGE: 'sesangchamgyeon_profile_image_v1',
  BOOKS: 'sesangchamgyeon_books_v1',
  STORIES: 'sesangchamgyeon_stories_v1',
};

function formatKoreanDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [profileImage, setProfileImage] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.PROFILE_IMAGE) || INITIAL_PROFILE_IMAGE;
    } catch {
      return INITIAL_PROFILE_IMAGE;
    }
  });

  const [books, setBooks] = useState<BookNote[]>(() =>
    loadFromStorage<BookNote[]>(STORAGE_KEYS.BOOKS, INITIAL_BOOK_NOTES)
  );

  const [stories, setStories] = useState<StoryItem[]>(() =>
    loadFromStorage<StoryItem[]>(STORAGE_KEYS.STORIES, INITIAL_STORIES)
  );

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeSubTopic, setActiveSubTopic] = useState<string | null>(null);

  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<WorldQuestionItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<StoryItem | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROFILE_IMAGE, profileImage);
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [profileImage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [books]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [stories]);

  const scrollToSection = (sectionId: string, category?: CategoryFilter, subTopic?: string | null) => {
    if (category !== undefined) {
      setActiveCategory(category);
      setActiveSubTopic(subTopic ?? null);
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddBook = (title: string, memo: string) => {
    const newBook: BookNote = {
      id: `book-${Date.now()}`,
      title,
      memo,
      createdAt: formatKoreanDate(new Date()),
      isSample: false,
    };
    setBooks((prev) => [newBook, ...prev]);
  };

  const handleUpdateBook = (id: string, title: string, memo: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, title, memo, isSample: false } : book
      )
    );
  };

  const handleDeleteBook = (id: string) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  const handleSelectCategoryFromMenu = (category: StoryCategoryId, subTopic?: string) => {
    scrollToSection('latest-stories', category, subTopic ?? null);
  };

  const handleSaveStory = (
    storyData: Omit<StoryItem, 'id' | 'date'>,
    existingId?: string
  ) => {
    if (existingId) {
      setStories((prev) =>
        prev.map((item) =>
          item.id === existingId ? { ...item, ...storyData } : item
        )
      );
      if (selectedStory?.id === existingId) {
        setSelectedStory((prev) => (prev ? { ...prev, ...storyData } : null));
      }
    } else {
      const created: StoryItem = {
        ...storyData,
        id: `story-${Date.now()}`,
        date: formatKoreanDate(new Date()),
      };
      setStories((prev) => [created, ...prev]);
      setActiveCategory(storyData.category);
      setActiveSubTopic(null);
      scrollToSection('latest-stories');
    }
  };

  const handleDeleteStory = (id: string) => {
    setStories((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#273440]">
      <Header
        onNavigateSection={(sectionId, category) =>
          scrollToSection(sectionId, category)
        }
        onOpenWriteStory={() => {
          setEditingStory(null);
          setIsEditorOpen(true);
        }}
      />

      <main className="flex-1">
        <HeroSection
          profileImage={profileImage}
          onChangeProfileImage={setProfileImage}
          onNavigateSection={(sectionId) => scrollToSection(sectionId)}
        />

        <TodayBookSection
          books={books}
          onAddBook={handleAddBook}
          onUpdateBook={handleUpdateBook}
          onDeleteBook={handleDeleteBook}
        />

        <StoryMenuSection
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategoryFromMenu}
        />

        <LatestStoriesSection
          stories={stories}
          activeCategory={activeCategory}
          activeSubTopic={activeSubTopic}
          onChangeFilter={(category, subTopic) => {
            setActiveCategory(category);
            setActiveSubTopic(subTopic ?? null);
          }}
          onSelectStory={setSelectedStory}
          onOpenWriteStory={() => {
            setEditingStory(null);
            setIsEditorOpen(true);
          }}
        />

        <StrengthsAndVisionSection />

        <WorldQuestionsSection onSelectQuestion={setSelectedQuestion} />
      </main>

      <Footer
        onNavigateSection={(sectionId) => scrollToSection(sectionId)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <StoryDetailModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onEdit={(story) => {
          setSelectedStory(null);
          setEditingStory(story);
          setIsEditorOpen(true);
        }}
        onDelete={handleDeleteStory}
      />

      <QuestionDetailModal
        question={selectedQuestion}
        onClose={() => setSelectedQuestion(null)}
        onExploreCategory={(category, subTopic) =>
          scrollToSection('latest-stories', category, subTopic)
        }
      />

      <StoryEditorModal
        isOpen={isEditorOpen}
        editingStory={editingStory}
        onClose={() => {
          setIsEditorOpen(false);
          setEditingStory(null);
        }}
        onSave={handleSaveStory}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
