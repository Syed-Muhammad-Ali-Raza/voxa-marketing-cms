import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, CornerDownLeft, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { useChatMutation } from '../../hooks/useContent';
import { apiErrorMessage } from '../../lib/api';
import { cn } from '../../lib/cn';
import type { ChatResponse } from '../../types';

const suggestions = ['What does Voxa do?', 'How much does Voxa cost?', 'Does Voxa handle support calls?'];

interface Message {
  role: 'user' | 'assistant';
  content: string;
  error?: boolean;
  sources?: ChatResponse['sources'];
}

function SourceLinks({ sources }: { sources?: ChatResponse['sources'] }) {
  if (!sources || sources.length === 0) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {sources.slice(0, 3).map((source) => (
        <span
          key={`${source.url}-${source.title}`}
          className="rounded-full border border-violet-500/20 bg-violet-500/10 px-2 py-0.5 text-[11px] text-violet-300"
        >
          {source.title}
        </span>
      ))}
    </div>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const chat = useChatMutation();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || chat.isPending) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);
    chat.mutate(trimmed, {
      onSuccess: (result) =>
        setMessages((prev) => [...prev, { role: 'assistant', content: result.answer, sources: result.sources }]),
      onError: (error) =>
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: apiErrorMessage(error, "I couldn't answer that right now. Try again shortly."), error: true },
        ]),
    });
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-4 z-50 flex h-[480px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/95 shadow-2xl shadow-violet-950/40 backdrop-blur sm:right-6"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                <Sparkles size={17} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">Voxa Assistant</p>
                <p className="text-xs text-zinc-400">Answers from our docs & FAQs</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300">
                    Hi! Ask me anything about Voxa — pricing, features, how it handles calls.
                  </div>
                  <div className="flex flex-col gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => ask(s)}
                        className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-left text-xs text-zinc-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
                      >
                        <Bot size={13} className="shrink-0 text-violet-400" />
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed',
                    message.role === 'user'
                      ? 'ml-auto bg-gradient-to-r from-violet-600 to-indigo-600 text-white'
                      : message.error
                        ? 'border border-red-500/30 bg-red-500/10 text-red-200'
                        : 'border border-white/10 bg-white/5 text-zinc-200',
                  )}
                >
                  <span className="whitespace-pre-wrap">{message.content}</span>
                  {message.role === 'assistant' && <SourceLinks sources={message.sources} />}
                </div>
              ))}

              {chat.isPending && (
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500/20 text-violet-300">
                    <Bot size={12} />
                  </span>
                  Typing
                  <span className="flex gap-0.5">
                    <span className="h-1 w-1 animate-bounce rounded-full bg-zinc-500" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-zinc-500 [animation-delay:0.1s]" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-zinc-500 [animation-delay:0.2s]" />
                  </span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="border-t border-white/10 p-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-800/80 px-3 py-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question…"
                  className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || chat.isPending}
                  className="rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 p-2 text-white transition-all hover:from-violet-500 hover:to-indigo-500 disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={15} />
                </button>
              </div>
              <p className="mt-2 flex items-center justify-center gap-1 text-[11px] text-zinc-500">
                <CornerDownLeft size={11} /> Press Enter to send
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        onClick={() => setOpen((value) => !value)}
        className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xl shadow-violet-950/50 transition-transform hover:scale-105 sm:right-6"
        aria-label="Open chat assistant"
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
      </motion.button>
    </>
  );
}