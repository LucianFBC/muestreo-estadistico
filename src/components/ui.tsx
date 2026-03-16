import React from "react";

// ─── Generic API response types ───────────────────────────────────────────────

export interface ApiSuccessResponse {
  rawSampleSize: number;
  adjustedSampleSize: number;
  finalSampleSize: number;
  formulaUsed: string;
  note?: string;
  details: Record<string, unknown>;
}

export interface ApiErrorResponse {
  error: string;
  details?: Record<string, string>;
}

// ─── Result Card ──────────────────────────────────────────────────────────────

interface ResultCardProps {
  result: ApiSuccessResponse;
}

const FORMULA_LABELS: Record<string, string> = {
  infinite_mean: "Mean — Infinite Population: n = (Z²σ²) / E²",
  finite_mean: "Mean — Finite Population: n = (Z²σ²N) / (E²(N−1) + Z²σ²)",
  infinite_proportion: "Proportion — Infinite Population: n = (Z²pq) / E²",
  finite_proportion: "Proportion — Finite Population: n = (Z²pqN) / (E²(N−1) + Z²pq)",
  two_means: "Two Means (per group): n = ((Zα+Zβ)²(σ₁²+σ₂²)) / δ²",
  two_proportions:
    "Two Proportions (per group): n = ((Zα+Zβ)²(p₁q₁+p₂q₂)) / (p₁−p₂)²",
};

export function ResultCard({ result }: ResultCardProps) {
  const formulaLabel =
    FORMULA_LABELS[result.formulaUsed] ?? result.formulaUsed;

  return (
    <div className="mt-8 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white shadow-lg overflow-hidden relative print:shadow-none print:border-gray-300 print:bg-white">
      {/* Header */}
      <div className="bg-indigo-600 px-6 py-4 flex justify-between items-center print:bg-gray-100 print:text-black">
        <div>
          <h2 className="text-lg font-semibold text-white print:text-black">Calculation Results</h2>
          {result.note && (
            <p className="text-indigo-200 text-sm mt-0.5 print:text-gray-600">{result.note}</p>
          )}
        </div>
        <button
          onClick={() => window.print()}
          className="print:hidden bg-white/20 hover:bg-white/30 text-white text-sm px-3 py-1.5 rounded-lg transition-colors flex items-center gap-2"
          title="Print or Save as PDF"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Export
        </button>
      </div>

      {/* Main metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-indigo-100">
        <Metric
          label="Raw Sample Size"
          value={result.rawSampleSize}
          sub="Before adjustments"
        />
        <Metric
          label="Adjusted Sample Size"
          value={result.adjustedSampleSize}
          sub="After non-response"
        />
        <Metric
          label="Final Sample Size"
          value={result.finalSampleSize}
          sub="After DEFF + ceiling"
          highlight
        />
      </div>

      {/* Formula */}
      <div className="px-6 py-4 bg-indigo-50 border-t border-indigo-100">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500 mb-1">
          Formula Applied
        </p>
        <p className="text-sm font-mono text-indigo-800">{formulaLabel}</p>
      </div>

      {/* Details accordion */}
      <details className="group border-t border-indigo-100">
        <summary className="cursor-pointer select-none px-6 py-3 text-sm text-indigo-600 hover:bg-indigo-50 flex items-center justify-between">
          <span>View calculation details</span>
          <span className="group-open:rotate-180 transition-transform">▾</span>
        </summary>
        <div className="px-6 pb-5 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
          {Object.entries(result.details).map(([key, val]) => (
            <div key={key} className="bg-white rounded-lg border border-indigo-100 p-2">
              <p className="text-xs text-gray-400 font-medium truncate">{key}</p>
              <p className="font-semibold text-gray-800 truncate">
                {typeof val === "number"
                  ? Math.round((val as number) * 10000) / 10000
                  : String(val)}
              </p>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

interface MetricProps {
  label: string;
  value: number;
  sub: string;
  highlight?: boolean;
}

function Metric({ label, value, sub, highlight }: MetricProps) {
  return (
    <div className={`px-6 py-5 text-center ${highlight ? "bg-indigo-600" : ""}`}>
      <p className={`text-xs font-semibold uppercase tracking-wide ${highlight ? "text-indigo-200" : "text-gray-400"}`}>
        {label}
      </p>
      <p className={`text-4xl font-bold mt-1 ${highlight ? "text-white" : "text-indigo-700"}`}>
        {typeof value === "number" ? Math.round(value * 1000) / 1000 : value}
      </p>
      <p className={`text-xs mt-1 ${highlight ? "text-indigo-300" : "text-gray-400"}`}>{sub}</p>
    </div>
  );
}

// ─── Error display ────────────────────────────────────────────────────────────

interface ErrorCardProps {
  error: ApiErrorResponse;
}

export function ErrorCard({ error }: ErrorCardProps) {
  return (
    <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4">
      <p className="font-semibold text-red-700">{error.error}</p>
      {error.details && (
        <ul className="mt-2 space-y-1">
          {Object.entries(error.details).map(([field, msg]) => (
            <li key={field} className="text-sm text-red-600">
              <span className="font-medium">{field}:</span> {msg}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ─── Form Field ───────────────────────────────────────────────────────────────

interface FormFieldProps {
  label: string;
  id: string;
  error?: string;
  hint?: string;
  tooltip?: string;
  children: React.ReactNode;
}

export function FormField({ label, id, error, hint, tooltip, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1.5">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
        </label>
        {tooltip && (
          <div className="group relative flex items-center">
            <svg className="w-4 h-4 text-gray-400 hover:text-indigo-500 cursor-help transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-900 text-white text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 pointer-events-none text-center">
              {tooltip}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        )}
      </div>
      {children}
      {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ error, className = "", ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-lg border px-3 py-2 text-sm shadow-sm outline-none transition focus:ring-2 focus:ring-indigo-400 ${
        error
          ? "border-red-400 bg-red-50 focus:border-red-500"
          : "border-gray-300 bg-white focus:border-indigo-400"
      } ${className}`}
      {...props}
    />
  );
}

// ─── Submit button ────────────────────────────────────────────────────────────

interface SubmitButtonProps {
  loading: boolean;
  label?: string;
}

export function SubmitButton({ loading, label = "Calculate" }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? "Calculating…" : label}
    </button>
  );
}
