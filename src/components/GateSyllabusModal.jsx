import React, { useState } from 'react';
import {
  X,
  FileSpreadsheet,
  Download,
  Printer,
  Search,
} from 'lucide-react';
import { GATE_ECE_SYLLABUS } from '../data/gateSyllabus';

export function GateSyllabusModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredSections = GATE_ECE_SYLLABUS.filter((sec) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const text = [
      sec.section,
      sec.title,
      ...sec.topics.map((t) => `${t.label} ${t.detail}`),
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(q);
  });

  const handleDownloadTxt = () => {
    const lines = [
      'GATE EC — Electronics and Communication Engineering Syllabus',
      'Shared by MYSTIC EDITS (@__mystic__edits) | GATE 2028 ECE Study Hub',
      '====================================================================',
      '',
    ];

    GATE_ECE_SYLLABUS.forEach((sec) => {
      lines.push(`${sec.section}: ${sec.title}`);
      lines.push('-'.repeat(sec.section.length + sec.title.length + 2));
      sec.topics.forEach((t) => {
        lines.push(`• ${t.label}: ${t.detail}`);
      });
      lines.push('');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'GATE-ECE-Syllabus-MysticEdits.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="animate-modal-in printable-notes flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] text-white">
              <FileSpreadsheet className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-display text-base font-extrabold text-[#0F172A] sm:text-lg">
                GATE EC — Complete Syllabus
              </h3>
              <p className="text-xs text-slate-500">
                Electronics &amp; Communication Engineering (Sections 1–8)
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

        {/* Search + Download Bar */}
        <div className="flex flex-col gap-2.5 border-b border-slate-100 bg-white px-5 py-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search syllabus topic (e.g., Thevenin, MOSFET, Bode)..."
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs text-[#0F172A] outline-none focus:border-[#1D4ED8] focus:bg-white sm:text-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0D655E]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Syllabus</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>Save PDF</span>
            </button>
          </div>
        </div>

        {/* Sections List */}
        <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto p-5">
          {filteredSections.map((sec) => (
            <section
              key={sec.section}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC]/70 p-4"
            >
              <div className="mb-2.5 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#1D4ED8] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  {sec.section}
                </span>
                <h4 className="font-display text-sm font-bold text-[#0F172A] sm:text-base">
                  {sec.title}
                </h4>
              </div>

              <div className="space-y-2">
                {sec.topics.map((t) => (
                  <div
                    key={t.label}
                    className="rounded-lg border border-slate-200/80 bg-white p-3 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                  >
                    <span className="font-semibold text-[#0F766E]">{t.label}: </span>
                    <span>{t.detail}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
