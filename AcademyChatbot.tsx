// @ts-nocheck React and JSX runtime declarations are not installed in this project.
// @ts-ignore React declarations are not installed in this project.
import { ChangeEvent, FormEvent, KeyboardEvent, ReactElement, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, MessageCircle, Send, Sparkles, X, UserRound, LoaderCircle } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatApiResponse {
  reply?: string;
  error?: string;
}

interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatApiRequest {
  message: string;
  history: ChatHistoryEntry[];
}

const suggestions: readonly string[] = [
  'Which courses do you offer?',
  'Academy ka address kya hai?',
  'How can I apply for admission?',
];

const welcomeMessage: string =
  'Assalam-o-Alaikum! I’m Quest AI, your academy assistant. Ask me about our courses, faculty, admissions, timings or location. You can write in English or Roman Urdu.';

export default function AcademyChatbot(): ReactElement {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: welcomeMessage },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const close = () => setIsOpen(false);
    window.addEventListener('quest:navigate', close);
    return () => window.removeEventListener('quest:navigate', close);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 250);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  async function sendMessage(text = input) {
    const cleanText = text.trim();
    if (!cleanText || isSending) return;

    setMessages((current: ChatMessage[]) => [...current, { role: 'user', text: cleanText }]);
    setInput('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: cleanText,
          history: messages.slice(-8).map(({ role, text: messageText }) => ({ role, text: messageText })),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'The assistant is temporarily unavailable.');
      setMessages((current: ChatMessage[]) => [...current, {
        role: 'assistant',
        text: data.reply || 'Sorry, I could not prepare a response. Please try again.',
      }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong. Please try again.';
      setMessages((current: ChatMessage[]) => [...current, {
        role: 'assistant',
        text: `${message} You can also contact the academy on WhatsApp: 0304 2256745.`,
      }]);
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            role="dialog"
            aria-label="Quest AI academy assistant"
            className="fixed bottom-20 right-4 sm:right-8 z-80 flex h-[min(650px,calc(100dvh-96px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden border border-gold/30 bg-[#FBFAF7] shadow-[0_24px_80px_rgba(8,20,49,0.28)]"
          >
            <header className="relative overflow-hidden bg-navy px-5 pb-5 pt-5 text-white">
              <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full border border-gold/20" />
              <div className="absolute -right-5 -top-9 h-28 w-28 rounded-full border border-gold/20" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center border border-gold/60 bg-white/5 text-[#D8B875]">
                    <Bot size={23} strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="font-serif text-xl leading-none">Quest AI</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60">Academy Assistant</span>
                    </div>
                  </div>
                </div>
                <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/75 transition hover:border-gold hover:text-[#D8B875]">
                  <X size={18} />
                </button>
              </div>
              <p className="relative mt-5 max-w-72.5 text-xs leading-relaxed text-white/65">Ask us anything about courses, admissions and visiting the academy.</p>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
              <div className="flex items-center justify-center gap-2 pb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9B8B6C]">
                <Sparkles size={12} /> Here to help you learn
              </div>
              {messages.map((message, index) => (
                <div key={`${index}-${message.role}`} className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {message.role === 'assistant' && <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center bg-navy text-[#D8B875]"><Bot size={15} /></div>}
                  <div className={`max-w-[82%] whitespace-pre-wrap px-4 py-3 text-[12px] leading-[1.75] shadow-sm ${message.role === 'user' ? 'bg-navy text-white' : 'border border-navy/6 bg-white text-[#26314D]'}`}>
                    {message.text}
                  </div>
                  {message.role === 'user' && <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center bg-[#E9E4D9] text-navy"><UserRound size={14} /></div>}
                </div>
              ))}
              {isSending && (
                <div className="flex items-end gap-2">
                  <div className="flex h-7 w-7 items-center justify-center bg-navy text-[#D8B875]"><Bot size={15} /></div>
                  <div className="flex items-center gap-2 border border-navy/6 bg-white px-4 py-3 text-xs text-[#7D8290]"><LoaderCircle size={14} className="animate-spin" /> Quest AI is typing...</div>
                </div>
              )}
              {messages.length === 1 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <button key={suggestion} type="button" onClick={() => void sendMessage(suggestion)} disabled={isSending} className="border border-gold/50 bg-white px-3 py-2 text-left text-[10px] leading-relaxed text-[#26314D] transition hover:border-navy hover:bg-[#F2EFE8] disabled:opacity-50">{suggestion}</button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-navy/10 bg-white px-4 pb-4 pt-3">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} placeholder="Type in English or Roman Urdu..." aria-label="Write your message" maxLength={1200} className="h-12 min-w-0 flex-1 border border-navy/10 bg-[#FBFAF7] px-3 text-xs text-navy outline-none transition placeholder:text-[#9A9BA1] focus:border-gold" />
                <button type="submit" disabled={!input.trim() || isSending} aria-label="Send message" className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy text-[#D8B875] transition hover:bg-[#263D75] disabled:cursor-not-allowed disabled:opacity-40"><Send size={17} /></button>
              </form>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[9px] text-[#92939A]">English · Urdu · Roman Urdu</p>
                <a href="https://wa.me/923042256745" target="_blank" rel="noreferrer" className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#92713C] hover:text-navy">Talk on WhatsApp</a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button type="button" onClick={() => setIsOpen((open) => !open)} whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} aria-label={isOpen ? 'Close Quest AI chat' : 'Chat with Quest AI'} aria-expanded={isOpen} className="dock-item fixed right-3 sm:right-8 z-40 h-12 flex items-center gap-2 sm:gap-3 border border-[#D7B66F]/60 bg-navy px-1.5 sm:px-3 text-white shadow-[0_12px_35px_rgba(16,28,69,0.28)] transition hover:bg-[#1A2C60]">
        <span className="relative flex h-9 w-9 items-center justify-center border border-[#D7B66F]/50 text-[#D7B66F]">
          {isOpen ? <X size={18} /> : <><Bot size={22} className="sm:hidden" /><MessageCircle size={19} className="hidden sm:block" /></>}
          {!isOpen && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-navy bg-emerald-400" />}
        </span>
        <span className="hidden sm:block text-left"><span className="block font-serif text-base leading-none">Quest AI</span><span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.18em] text-white/55">Ask us anything</span></span>
      </motion.button>
    </>
  );
}
