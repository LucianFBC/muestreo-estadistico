
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const MeanForm = dynamic(() => import("@/components/forms/MeanForm"), { ssr: false });
const ProportionForm = dynamic(() => import("@/components/forms/ProportionForm"), { ssr: false });
const TwoMeansForm = dynamic(() => import("@/components/forms/TwoMeansForm"), { ssr: false });
const TwoProportionsForm = dynamic(
  () => import("@/components/forms/TwoProportionsForm"),
  { ssr: false }
);

type CalcType = "mean" | "proportion" | "two-means" | "two-proportions";

interface Tab {
  id: CalcType;
  label: string;
  shortLabel: string;
  description: string;
}

const TABS: Tab[] = [
  {
    id: "mean",
    label: "Mean",
    shortLabel: "Mean",
    description: "Estimate population mean",
  },
  {
    id: "proportion",
    label: "Proportion",
    shortLabel: "Proportion",
    description: "Estimate population proportion",
  },
  {
    id: "two-means",
    label: "Two Means",
    shortLabel: "2 Means",
    description: "Compare two independent means",
  },
  {
    id: "two-proportions",
    label: "Two Proportions",
    shortLabel: "2 Props",
    description: "Compare two independent proportions",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<CalcType>("mean");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-white">
      {/* ── Header ── */}
      <header className="border-b border-indigo-100 bg-white/80 backdrop-blur sticky top-0 z-10 shadow-sm print:hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">n</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">
              Sample Size Calculator
            </h1>
            <p className="text-xs text-gray-400 leading-tight hidden sm:block">
              Statistically rigorous · Finite & infinite populations · Non-response &amp; DEFF adjustments
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 print:py-0">
        {/* ── Hero text ── */}
        <div className="mb-8 text-center print:hidden">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Calculate Your Sample Size
          </h2>
          <p className="mt-2 text-gray-500 text-base max-w-xl mx-auto">
            Choose a calculation type below to get a precise, formula-driven
            sample size estimate — ready for surveys, clinical trials, and
            research studies.
          </p>
        </div>

        {/* ── Type selector cards ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 print:hidden">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-2xl border-2 p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                activeTab === tab.id
                  ? "border-indigo-500 bg-indigo-600 shadow-lg shadow-indigo-200"
                  : "border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md"
              }`}
            >
              <p
                className={`text-sm font-bold ${
                  activeTab === tab.id ? "text-white" : "text-gray-800"
                }`}
              >
                {tab.label}
              </p>
              <p
                className={`text-xs mt-0.5 leading-tight ${
                  activeTab === tab.id ? "text-indigo-200" : "text-gray-400"
                }`}
              >
                {tab.description}
              </p>
            </button>
          ))}
        </div>

        {/* ── Form panel ── */}
        <div className="rounded-3xl bg-white border border-gray-200 shadow-xl shadow-gray-100 overflow-hidden">
          {/* Panel header */}
          <div className="px-6 sm:px-8 pt-7 pb-0">
            <h3 className="text-xl font-bold text-gray-900">
              {TABS.find((t) => t.id === activeTab)?.label} Sample Size
            </h3>
            <p className="text-sm text-gray-500 mt-0.5 mb-6">
              {TABS.find((t) => t.id === activeTab)?.description}
            </p>
            <hr className="border-gray-100" />
          </div>

          {/* Form content */}
          <div className="px-6 sm:px-8 py-7">
            {activeTab === "mean" && <MeanForm />}
            {activeTab === "proportion" && <ProportionForm />}
            {activeTab === "two-means" && <TwoMeansForm />}
            {activeTab === "two-proportions" && <TwoProportionsForm />}
          </div>
        </div>

        {/* ── Formula reference ── */}
        <details className="mt-8 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden group">
          <summary className="cursor-pointer select-none px-6 py-4 font-semibold text-gray-700 hover:bg-gray-50 flex justify-between items-center">
            <span>Formula Reference</span>
            <span className="group-open:rotate-180 transition-transform text-gray-400">▾</span>
          </summary>
          <div className="px-6 pb-6 grid gap-4 sm:grid-cols-2">
            <FormulaCard title="Mean — Infinite" formula="n = (Z² × σ²) / E²" />
            <FormulaCard title="Mean — Finite" formula="n = (Z² × σ² × N) / (E²(N−1) + Z²σ²)" />
            <FormulaCard title="Proportion — Infinite" formula="n = (Z² × p × q) / E²  [p=0.5 if unknown]" />
            <FormulaCard title="Proportion — Finite" formula="n = (Z² × p × q × N) / (E²(N−1) + Z²pq)" />
            <FormulaCard title="Two Means (per group)" formula="n = ((Zα+Zβ)² × (σ₁²+σ₂²)) / δ²" />
            <FormulaCard title="Two Proportions (per group)" formula="n = ((Zα+Zβ)² × (p₁q₁+p₂q₂)) / (p₁−p₂)²" />
          </div>
          <div className="px-6 pb-5 rounded-xl mx-6 mb-2 bg-amber-50 border border-amber-200 text-sm text-amber-800">
            <strong>Adjustment pipeline:</strong>
            &nbsp;n_adjusted = n / (1 − r) &nbsp;→&nbsp; n_final = ⌈n_adjusted × DEFF⌉
          </div>
        </details>

        {/* ── Footer ── */}
        <footer className="mt-10 text-center text-xs text-gray-400 pb-6">
          Built with Next.js · TypeScript · TailwindCSS · Optimized for Vercel
        </footer>
      </main>
    </div>
  );
}

function FormulaCard({ title, formula }: { title: string; formula: string }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
      <p className="text-xs font-semibold text-indigo-600 mb-1">{title}</p>
      <p className="font-mono text-sm text-gray-700 leading-relaxed break-words">{formula}</p>
    </div>
  );
}
