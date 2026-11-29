import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bot, CornerDownLeft, MessageSquare, Send, X } from 'lucide-react';
import { useChatMutation } from '../../hooks/useContent';
import { apiErrorMessage } from '../../lib/api';
import { cn } from '../../lib/cn';
import type { ChatResponse } from '../../types';

const suggestions = ['What does Voxa cost?', 'How fast can we go live?', 'Can it hand off to a person?'];

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  error?: boolean;
  sources?: ChatResponse['sources'];
}

function SourceLinks({ sources }: { sources?: ChatResponse['sources'] }) {
  if (!sources || sources.length === 0) return null;
  return (
    <div className="mt-2 border-t border-line pt-2">
      <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Sources</p>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {sources.slice(0, 3).map((source, index) => (
          <Link
            key={`${index}-${source.url}-${source.title}`}
            to={source.url}
            className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-line bg-paper px-2 py-1 text-[10px] text-deep transition-colors hover:border-navy hover:text-navy"
          >
            <span className="truncate font-semibold">{source.title}</span>
            <span className="font-mono uppercase tracking-wide text-muted">{source.source}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextMessageId = useRef(0);
  const chat = useChatMutation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || chat.isPending) return;
    const history = messages
      .filter((message) => !message.error)
      .slice(-6)
      .map(({ role, content }) => ({ role, content: content.trim().slice(0, 2000) }))
      .filter((turn) => turn.content.length > 0);

    const userId = nextMessageId.current++;
    setInput('');
    setMessages((prev) => [...prev, { id: userId, role: 'user', content: trimmed }]);
    chat.mutate(
      { message: trimmed, history },
      {
        onSuccess: (result) =>
          setMessages((prev) => [
            ...prev,
            {
              id: nextMessageId.current++,
              role: 'assistant',
              content: result.answer,
              sources: result.sources,
            },
          ]),
        onError: (error) =>
          setMessages((prev) => [
            ...prev,
            {
              id: nextMessageId.current++,
              role: 'assistant',
              content: apiErrorMessage(error, "I couldn't answer that right now. Try again shortly."),
              error: true,
            },
          ]),
      },
    );
  };

  const panelMotion = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 16, scale: 0.98 },
        transition: { duration: 0.18 },
      };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            {...panelMotion}
            role="dialog"
            aria-label="Voxa assistant"
            className="fixed bottom-24 right-4 z-50 flex h-[480px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-line-strong bg-paper sm:right-6"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-paper">
                <Bot size={17} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-deep">Voxa Assistant</p>
                <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Pricing &amp; setup</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-mist/50 hover:text-deep"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="card-muted px-4 py-3 text-sm leading-relaxed text-deep">
                    Hi there. Ask me about pricing, setup, handoff, or how Voxa handles a real call.
                  </div>
                  <div className="flex flex-col gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => ask(suggestion)}
                        disabled={chat.isPending}
                        className="flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-left text-xs text-muted transition-colors hover:border-navy hover:text-deep disabled:opacity-50"
                      >
                        <Bot size={13} className="shrink-0 text-navy" />
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed',
                    message.role === 'user'
                      ? 'ml-auto bg-navy text-paper'
                      : message.error
                        ? 'border border-danger/30 bg-danger/5 text-danger'
                        : 'card-muted text-deep',
                  )}
                >
                  <span className="whitespace-pre-wrap">{message.content}</span>
                  {message.role === 'assistant' && <SourceLinks sources={message.sources} />}
                </div>
              ))}

              {chat.isPending && (
                <div className="flex items-center gap-2 text-sm text-muted">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mist text-navy">
                    <Bot size={12} />
                  </span>
                  Typing
                  <span className="flex gap-0.5">
                    <span className="h-1 w-1 animate-bounce rounded-full bg-navy" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-navy [animation-delay:0.1s]" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-navy [animation-delay:0.2s]" />
                  </span>
                </div>
              )}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                ask(input);
              }}
              className="border-t border-line p-3"
            >
              <div className="flex items-center gap-2 rounded-lg border border-line-strong bg-mist/30 px-3 py-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask a question…"
                  className="flex-1 bg-transparent text-sm text-deep placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || chat.isPending}
                  className="rounded-md bg-navy p-2 text-paper transition-colors hover:bg-deep disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={15} />
                </button>
              </div>
              <p className="mt-2 flex items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-wide text-muted">
                <CornerDownLeft size={11} /> Enter to send
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? undefined : { delay: 0.4 }}
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-paper transition-colors hover:bg-deep sm:right-6"
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
      </motion.button>
    </>
  );
}
