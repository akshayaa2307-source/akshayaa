import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useChatStore, Message, Conversation } from '../store/useChatStore';
import { api } from '../services/api';
import { getSocket, disconnectSocket } from '../services/socket';
import {
  Bot, LogOut, Settings as SettingsIcon, ShieldAlert, Plus, Send, RefreshCw, Trash2, Edit3, Check, Copy, User, Sparkles, Terminal
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, clearAuth } = useAuthStore();
  const {
    conversations, activeConversationId, messages, streamingText, isStreaming, theme, typingUsers,
    setConversations, setActiveConversationId, setMessages, addMessage, setStreamingText, setIsStreaming, toggleTheme
  } = useChatStore();

  const [input, setInput] = useState('');
  const [editingConvId, setEditingConvId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<any>(null);

  // Initialize socket and fetch active conversations
  useEffect(() => {
    fetchConversations();
    const sock = getSocket();
    if (sock) {
      socketRef.current = sock;
      sock.emit('typing:stop', { conversationId: activeConversationId || 'global' });
    }
    return () => {
      disconnectSocket();
    };
  }, []);

  // Fetch messages when conversation selection changes
  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
    }
  }, [activeConversationId]);

  // Scroll to bottom whenever messages or streaming updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingText, typingUsers]);

  const fetchConversations = async () => {
    try {
      const res = await api.get('/chat/conversations');
      setConversations(res.data);
    } catch (err) {
      console.error('Failed to load sessions list:', err);
    }
  };

  const fetchMessages = async (id: string) => {
    try {
      const res = await api.get(`/chat/messages/${id}`);
      setMessages(res.data);
    } catch (err) {
      console.error('Failed to load message history:', err);
    }
  };

  const handleStartNewChat = async () => {
    try {
      const res = await api.post('/chat/conversations', { title: 'New Conversation' });
      const newConv = res.data;
      setConversations([newConv, ...conversations]);
      setActiveConversationId(newConv.id);
    } catch (err) {
      console.error('Failed to spin up new session:', err);
    }
  };

  const handleRenameSession = async (id: string) => {
    if (!editingTitle.trim()) return;
    try {
      await api.put(`/chat/conversations/${id}`, { title: editingTitle });
      setConversations(conversations.map(c => c.id === id ? { ...c, title: editingTitle } : c));
      setEditingConvId(null);
    } catch (err) {
      console.error('Failed to rename session:', err);
    }
  };

  const handleDeleteSession = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await api.delete(`/chat/conversations/${id}`);
      setConversations(conversations.filter(c => c.id !== id));
      if (activeConversationId === id) {
        setActiveConversationId(null);
      }
    } catch (err) {
      console.error('Failed to delete session:', err);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;

    const userQuery = input.trim();
    setInput('');
    setIsStreaming(true);

    // Stop socket typing emitter
    if (socketRef.current) {
      socketRef.current.emit('typing:stop', { conversationId: activeConversationId || 'global' });
    }

    try {
      // 1. Trigger live Server-Sent Events stream using native fetch
      const response = await fetch('/api/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${useAuthStore.getState().accessToken}`,
        },
        body: JSON.stringify({
          conversationId: activeConversationId,
          content: userQuery,
        }),
      });

      if (!response.body) return;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantTextBuffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        // Process potential multiple SSE events in one chunk
        const lines = chunk.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6);
            if (!dataStr.trim()) continue;

            try {
              const data = JSON.parse(dataStr);
              if (data.type === 'meta') {
                if (!activeConversationId) {
                  // Switch to new conversation automatically
                  setActiveConversationId(data.conversationId);
                  fetchConversations();
                }
                addMessage(data.userMessage);
              } else if (data.type === 'chunk') {
                assistantTextBuffer += data.text;
                setStreamingText(assistantTextBuffer);
              } else if (data.type === 'done') {
                addMessage(data.assistantMessage);
                setStreamingText('');
              }
            } catch (pErr) {
              // Ignore empty parsing chunks
            }
          }
        }
      }
    } catch (err) {
      console.error('Streaming error caught:', err);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleInputKeyDown = () => {
    if (socketRef.current) {
      socketRef.current.emit('typing:start', { conversationId: activeConversationId || 'global' });
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <div className="h-screen flex bg-[#0c101b] text-slate-100 font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-80 shrink-0 bg-[#070b13] border-r border-white/5 flex flex-col justify-between hidden md:flex">
        
        {/* Navigation & Header */}
        <div className="p-4 space-y-4 flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center">
                <Bot className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-extrabold text-md tracking-tight">Antigravity</span>
            </div>
            
            <button
              onClick={handleStartNewChat}
              className="p-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 hover:text-white transition-all shadow-sm"
              title="New Chat"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Conversations sessions list */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 mt-2">Chat Sessions</h3>
            
            {conversations.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-600 font-medium">No sessions found. Start a new chat!</div>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => !isStreaming && setActiveConversationId(conv.id)}
                  className={`group w-full p-3 rounded-xl flex items-center justify-between text-left text-xs font-semibold border transition-all cursor-pointer ${
                    activeConversationId === conv.id
                      ? 'bg-indigo-500/10 border-indigo-500/20 text-white'
                      : 'bg-transparent border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate flex-1">
                    <Terminal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    {editingConvId === conv.id ? (
                      <input
                        type="text"
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onBlur={() => handleRenameSession(conv.id)}
                        onKeyDown={(e) => e.key === 'Enter' && handleRenameSession(conv.id)}
                        autoFocus
                        className="bg-slate-900 border border-indigo-500/30 rounded px-1.5 py-0.5 text-xs text-white focus:outline-none w-full"
                      />
                    ) : (
                      <span className="truncate">{conv.title}</span>
                    )}
                  </div>

                  {/* Actions */}
                  {editingConvId !== conv.id && (
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingConvId(conv.id);
                          setEditingTitle(conv.title);
                        }}
                        className="p-1 rounded text-slate-500 hover:text-slate-200"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleDeleteSession(conv.id, e)}
                        className="p-1 rounded text-slate-500 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer profile & actions */}
        <div className="p-4 border-t border-white/5 space-y-3">
          {user?.role === 'ADMIN' && (
            <Link
              to="/admin"
              className="w-full py-2.5 px-3.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-2 border border-indigo-500/10"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Admin Panel</span>
            </Link>
          )}

          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-slate-400" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-200 truncate">{user?.name}</div>
                <div className="text-[10px] text-slate-500 truncate">{user?.email}</div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Link to="/settings" className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all">
                <SettingsIcon className="w-4 h-4" />
              </Link>
              <button onClick={handleLogout} className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-white/5 transition-all">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* CHAT CONTAINER */}
      <main className="flex-1 flex flex-col h-full bg-[#0c101b] min-w-0 relative">
        
        {/* Header toolbar */}
        <header className="h-16 shrink-0 border-b border-white/5 flex items-center justify-between px-6 z-10 glass-panel">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-indigo-400 md:hidden" />
            <h2 className="text-sm font-bold text-slate-200 truncate">
              {activeConversationId ? conversations.find(c => c.id === activeConversationId)?.title : 'New Conversations Workspace'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Typing activity notify */}
            {activeConversationId && typingUsers[activeConversationId]?.length > 0 && (
              <span className="text-[10px] text-indigo-400 animate-pulse font-medium bg-indigo-500/5 px-2.5 py-1 rounded-full border border-indigo-500/10">
                {typingUsers[activeConversationId][0]} is typing...
              </span>
            )}
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg glass-panel hover:bg-white/5 border-white/5 text-slate-400 hover:text-white text-xs font-semibold transition-all"
            >
              {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </header>

        {/* WORKSPACE CHAT PANEL */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          
          {/* Welcome Screen when no chats are active */}
          {!activeConversationId && messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center shadow-inner">
                <Sparkles className="w-8 h-8 text-indigo-400" />
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-extrabold tracking-tight text-white">How can I assist your coding today?</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Antigravity provides lightning-fast latency streaming, precise system completions, and visual Markdown render configurations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full pt-4">
                <button
                  onClick={() => { setInput('Explain PostgreSQL replication strategies.'); handleStartNewChat(); }}
                  className="glass-panel p-4 rounded-2xl text-left border-white/5 hover:border-indigo-500/20 hover:bg-white/5 transition-all space-y-1.5"
                >
                  <div className="text-xs font-bold text-indigo-400">Database Scaling</div>
                  <div className="text-[10px] text-slate-400">PostgreSQL clustering, master-slave replicas</div>
                </button>
                <button
                  onClick={() => { setInput('Design a Prisma database model.'); handleStartNewChat(); }}
                  className="glass-panel p-4 rounded-2xl text-left border-white/5 hover:border-indigo-500/20 hover:bg-white/5 transition-all space-y-1.5"
                >
                  <div className="text-xs font-bold text-indigo-400">ORM Schema</div>
                  <div className="text-[10px] text-slate-400">Prisma indexes, cascade deletes models</div>
                </button>
              </div>
            </div>
          )}

          {/* Active dialogue logs */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-4 p-4 rounded-2xl border ${
                msg.role === 'user'
                  ? 'bg-slate-900/40 border-white/5'
                  : 'bg-indigo-950/15 border-indigo-500/5'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-slate-800 text-slate-300' : 'bg-indigo-600 text-white'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4.5 h-4.5" />}
              </div>

              <div className="flex-1 space-y-2 overflow-x-auto min-w-0">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                    {msg.role === 'user' ? 'User Instruction' : 'Antigravity LLM'}
                  </span>
                  <div className="flex items-center gap-2">
                    {msg.tokensUsed > 0 && (
                      <span className="text-[9px] text-slate-600 font-mono">
                        {msg.tokensUsed} tokens
                      </span>
                    )}
                    <button
                      onClick={() => copyToClipboard(msg.content, msg.id)}
                      className="p-1 rounded text-slate-500 hover:text-slate-300 transition-colors"
                      title="Copy message"
                    >
                      {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-wrap">
                  {msg.content}
                </div>
              </div>
            </div>
          ))}

          {/* Streaming chunk buffer mockup */}
          {isStreaming && streamingText && (
            <div className="flex items-start gap-4 p-4 rounded-2xl border bg-indigo-950/15 border-indigo-500/5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4.5 h-4.5" />
              </div>
              <div className="flex-1 space-y-2 overflow-x-auto min-w-0">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-400">Generating Stream...</span>
                </div>
                <div className="text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-wrap">
                  {streamingText}
                  <span className="inline-block w-1.5 h-4 bg-indigo-400 animate-pulse ml-0.5" />
                </div>
              </div>
            </div>
          )}

          {/* Typing activity loader dots */}
          {isStreaming && !streamingText && (
            <div className="flex items-center gap-1.5 pl-14">
              <div className="w-2 h-2 rounded-full bg-indigo-500/60 typing-dot" />
              <div className="w-2 h-2 rounded-full bg-indigo-500/60 typing-dot" />
              <div className="w-2 h-2 rounded-full bg-indigo-500/60 typing-dot" />
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT BOX CONTROL */}
        <footer className="p-6 shrink-0 border-t border-white/5 bg-[#0c101b]">
          <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => { setInput(e.target.value); handleInputKeyDown(); }}
              placeholder={isStreaming ? 'AI is processing...' : 'Ask Antigravity anything...'}
              disabled={isStreaming}
              className="w-full pl-5 pr-14 py-4 rounded-2xl text-sm glass-input text-white focus:outline-none placeholder:text-slate-600 disabled:opacity-50"
            />
            
            <button
              type="submit"
              disabled={!input.trim() || isStreaming}
              className="absolute right-3.5 p-2 rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 transition-colors shadow shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isStreaming ? <RefreshCw className="w-4.5 h-4.5 animate-spin" /> : <Send className="w-4.5 h-4.5" />}
            </button>
          </form>
          <div className="text-center text-[10px] text-slate-600 mt-2.5 font-medium">
            AI completions are fully calculated. Rate throttling active. Built using React + Node.js.
          </div>
        </footer>
      </main>
    </div>
  );
}
