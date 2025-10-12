import { Entry, ChatMessage } from '../types';

const ENTRIES_KEY = 'german_learning_entries';
const CHAT_KEY = 'german_learning_chat';

export const storage = {
  getEntries: (): Entry[] => {
    try {
      const data = localStorage.getItem(ENTRIES_KEY);
      if (!data) return [];
      const entries = JSON.parse(data);
      return entries.map((e: any) => ({
        ...e,
        createdAt: new Date(e.createdAt),
        updatedAt: new Date(e.updatedAt),
        lastReviewed: e.lastReviewed ? new Date(e.lastReviewed) : undefined,
      }));
    } catch {
      return [];
    }
  },

  saveEntries: (entries: Entry[]) => {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  },

  getChatHistory: (): ChatMessage[] => {
    try {
      const data = localStorage.getItem(CHAT_KEY);
      if (!data) return [];
      const messages = JSON.parse(data);
      return messages.map((m: any) => ({
        ...m,
        createdAt: new Date(m.createdAt),
      }));
    } catch {
      return [];
    }
  },

  saveChatHistory: (messages: ChatMessage[]) => {
    localStorage.setItem(CHAT_KEY, JSON.stringify(messages));
  },

  clearChatHistory: () => {
    localStorage.removeItem(CHAT_KEY);
  },
};
