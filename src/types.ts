export interface Entry {
  id: string;
  word: string;
  translation: string;
  context?: string;
  level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  theme?: string;
  notes?: string;
  lastReviewed?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
}
