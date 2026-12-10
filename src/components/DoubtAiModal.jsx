import React, { useState, useRef, useEffect } from 'react';
import { X, Bot, Send, Sparkles, Loader2 } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const INTRO_MESSAGES = [
  'Hi Aspirant',
  "I'm MYSTIC AI",
  'What is your doubt?',
];

const QUICK_PROMPTS = [
  'KCL equation-ah derive panni real time example sollunga',
  'Nodal vs Mesh: which is faster in GATE?',
  'Derive RC charging transient v_C(t) step by step',
  'Explain Early effect in BJT with real example',
  'Sampling theorem & Nyquist rate',
  'VSWR & quarter-wave transformer',
];

function renderFormattedContent(text) {
  if (!text) return null;

  // Split by display math $$...$$ first
  const blocks = text.split(/(\$\$[\s\S]+?\$\$)/g);

  return blocks.map((block, bIdx) => {
    if (block.startsWith('$$') && block.endsWith('$$')) {
      const math = block.slice(2, -2).trim();
      const html = katex.renderToString(math, {
        displayMode: true,
        throwOnError: false,
      });
      return (
        <div
          key={bIdx}
          className="my-2 overflow-x-auto rounded-lg bg-[#F8FAFC] px-2.5 py-1.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    // Split inline math $...$
    const parts = block.split(/(\$[^$\n]+?\$)/g);
    return (
      <span key={bIdx}>
        {parts.map((part, pIdx) => {
          if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
            const math = part.slice(1, -1).trim();
            const html = katex.renderToString(math, {
              displayMode: false,
              throwOnError: false,
            });
            return (
              <span
                key={pIdx}
                className="inline-block align-middle"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          }

          // Render **bold** and clean ### headings
          const cleaned = part.replace(/^#{1,4}\s+/gm, '');
          const boldParts = cleaned.split(/(\*\*[^*]+\*\*)/g);
          return (
            <React.Fragment key={pIdx}>
              {boldParts.map((bp, bpIdx) =>
                bp.startsWith('**') && bp.endsWith('**') ? (
                  <strong key={bpIdx} className="font-bold text-[#0F172A]">
                    {bp.slice(2, -2)}
                  </strong>
                ) : (
                  <React.Fragment key={bpIdx}>{bp}</React.Fragment>
                )
              )}
            </React.Fragment>
          );
        })}
      </span>
    );
  });
}

export function DoubtAiModal({ isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [introStep, setIntroStep] = useState(0);
  const [inputReady, setInputReady] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setMessages([]);
      setIntroStep(0);
      setInputReady(false);
      return;
    }

    setMessages([]);
    setIntroStep(0);
    setInputReady(false);

    const timers = [];

    timers.push(
      setTimeout(() => {
        setMessages([{ role: 'assistant', text: INTRO_MESSAGES[0] }]);
        setIntroStep(1);
      }, 220)
    );

    timers.push(
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: INTRO_MESSAGES[1] },
        ]);
        setIntroStep(2);
      }, 820)
    );

    timers.push(
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: INTRO_MESSAGES[2] },
        ]);
        setIntroStep(3);
      }, 1450)
    );

    timers.push(
      setTimeout(() => {
        setInputReady(true);
      }, 1900)
    );

    return () => timers.forEach(clearTimeout);
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking, inputReady]);

  if (!isOpen) return null;

  const askQuestion = async (questionText) => {
    const clean = questionText.trim();
    if (!clean || isThinking) return;

    const nextMessages = [...messages, { role: 'user', text: clean }];
    setMessages(nextMessages);
    setInput('');
    setIsThinking(true);

    try {
      const res = await fetch('/api/ai-doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: clean,
          history: nextMessages.slice(-6),
        }),
      });
      const data = await res.json().catch(() => ({}));
      const answer =
        data.answer ||
        'Sorry, I could not process that right now. Please try again or DM @__mystic__edits on Instagram.';
      setMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Network error while reaching MYSTIC AI. Please check your connection and try again.',
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in flex h-[82vh] max-h-[640px] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#1D4ED8] to-[#0F766E] text-white shadow-sm">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display flex items-center gap-1.5 text-base font-bold text-[#0F172A]">
                <span>MYSTIC AI Tutor</span>
                <Sparkles className="h-3.5 w-3.5 text-[#0F766E]" />
              </h3>
              <p className="text-[11px] text-slate-500">
                English • Tanglish • Tamil • All ECE Subjects
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="custom-scrollbar flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] p-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`animate-fade-up flex ${
                m.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                  m.role === 'user'
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'border border-slate-200 bg-white font-medium text-[#0F172A] shadow-sm'
                }`}
              >
                {m.role === 'user' ? m.text : renderFormattedContent(m.text)}
              </div>
            </div>
          ))}

          {(introStep < 3 || isThinking) && (
            <div className="animate-fade-up flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-500 shadow-sm">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1D4ED8]" />
                <span>{isThinking ? 'Solving your doubt...' : 'Typing...'}</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Prompts + Typing Space (appears ONLY after "What is your doubt?") */}
        {inputReady && (
          <div className="animate-fade-up border-t border-slate-200 bg-white">
            <div className="flex gap-1.5 overflow-x-auto border-b border-slate-100 px-4 py-2">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => askQuestion(qp)}
                  className="shrink-0 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8]"
                >
                  {qp}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask in English, Tanglish, Tamil, or any language..."
                autoFocus
                className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#0F172A] outline-none focus:border-[#1D4ED8] focus:bg-white sm:text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8] text-white shadow-sm hover:bg-[#1E40AF] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
