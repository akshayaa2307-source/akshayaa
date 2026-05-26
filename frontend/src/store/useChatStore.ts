import { create } from 'zustand';

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  tokensUsed: number;
  createdAt: string;
}

interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  messages: Message[];
  streamingText: string;
  isStreaming: boolean;
  theme: 'dark' | 'light';
  typingUsers: { [convId: string]: string[] };
  setConversations: (conversations: Conversation[]) => void;
  setActiveConversationId: (id: string | null) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  setStreamingText: (text: string) => void;
  setIsStreaming: (isStreaming: boolean) => void;
  toggleTheme: () => void;
  setTypingStatus: (conversationId: string, name: string, isTyping: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  conversations: [],
  activeConversationId: null,
  messages: [],
  streamingText: '',
  isStreaming: false,
  theme: 'dark',
  typingUsers: {},

  setConversations: (conversations) => set({ conversations }),
  setActiveConversationId: (activeConversationId) => set({ activeConversationId, messages: [], streamingText: '' }),
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setStreamingText: (streamingText) => set({ streamingText }),
  setIsStreaming: (isStreaming) => set({ isStreaming }),
  
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { theme: newTheme };
  }),

  setTypingStatus: (conversationId, name, isTyping) => set((state) => {
    const activeList = state.typingUsers[conversationId] || [];
    let updatedList = [...activeList];
    if (isTyping) {
      if (!updatedList.includes(name)) {
        updatedList.push(name);
      }
    } else {
      updatedList = updatedList.filter(n => n !== name);
    }
    return {
      typingUsers: {
        ...state.typingUsers,
        [conversationId]: updatedList,
      }
    };
  }),
}));
