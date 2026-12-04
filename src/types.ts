export type StoryCategoryId = 'daily-learning' | 'daily-life' | 'digital-board';

export type CategoryFilter = 'all' | StoryCategoryId;

export interface BookNote {
  id: string;
  title: string;
  memo: string;
  createdAt: string;
  isSample?: boolean;
}

export interface CategoryInfo {
  id: StoryCategoryId;
  indexLabel: string;
  title: string;
  description: string;
  subTopics: string[];
}

export interface StoryItem {
  id: string;
  category: StoryCategoryId;
  subTopic: string;
  title: string;
  summary: string;
  content: string[];
  date: string;
  imageUrl: string;
  isSample?: boolean;
}

export interface StrengthItem {
  indexLabel: string;
  title: string;
  description: string;
}

export interface WorldQuestionItem {
  id: string;
  question: string;
  category: StoryCategoryId;
  subTopic: string;
  lead: string;
  paragraphs: string[];
  closingThought: string;
}
