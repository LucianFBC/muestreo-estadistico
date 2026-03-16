"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { twoMeansSchema, type TwoMeansInput } from "@/schemas/validation";
import {
  FormField,
  Input,
  SubmitButton,
  ResultCard,
  ErrorCard,
  type ApiSuccessResponse,
  type ApiErrorResponse,
} from "@/components/ui";
import { ALPHA_PRESETS, BETA_PRESETS } from "@/lib/zPresets";

export default function TwoMeansForm() {
  const [result, setResult] = useState<ApiSuccessResponse | null>(null);
  const [apiError, setApiError] = useState<ApiErrorResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TwoMeansInput>({
    resolver: zodResolver(twoMeansSchema),
    defaultValues: { Z_alpha: 1.96, Z_beta: 0.842 },
  });

  const onSubmit = async (data: TwoMeansInput) => {
    setLoading(true);
    setResult(null);
    setApiError(null);
    try {
      const res = await fetch("/api/sample-size/two-means", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) setApiError(json);
      else setResult(json);
    } catch {
      setApiError({ error: "Network error — please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-5 rounded-xl bg-indigo-50 border border-indigo-200 px-4 py-3 text-sm text-indigo-700">
        Calculates the sample size <strong>per group</strong> required to detect a difference
        between two independent means with a given power.
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Z_alpha preset */}
        <FormField label="Significance Level (Zα)" id="Z_alpha-preset" hint="Select a significance level preset.">
          <select
            id="Z_alpha-preset"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
            onChange={(e) => {
              const val = e.target.value;
              if (val !== "custom") setValue("Z_alpha", parseFloat(val));
            }}
            defaultValue="1.96"
          >
            {ALPHA_PRESETS.map((p) => (
              <option key={p.label} value={p.Z ?? "custom"}>
                {p.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Zα (Z for significance)" id="Z_alpha" error={errors.Z_alpha?.message}>
          <Input id="Z_alpha" type="number" step="any" error={!!errors.Z_alpha} {...register("Z_alpha", { valueAsNumber: true })} />
        </FormField>

        {/* Z_beta preset */}
        <FormField label="Statistical Power (Zβ)" id="Z_beta-preset" hint="Select a power level preset.">
          <select
            id="Z_beta-preset"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
            onChange={(e) => {
              const val = e.target.value;
              if (val !== "custom") setValue("Z_beta", parseFloat(val));
            }}
            defaultValue="0.842"
          >
            {BETA_PRESETS.map((p) => (
              <option key={p.label} value={p.Z ?? "custom"}>
                {p.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Zβ (Z for power)" id="Z_beta" error={errors.Z_beta?.message}>
          <Input id="Z_beta" type="number" step="any" error={!!errors.Z_beta} {...register("Z_beta", { valueAsNumber: true })} />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Std Dev Group 1 (σ₁)" id="sigma1" error={errors.sigma1?.message}>
            <Input id="sigma1" type="number" step="any" min="0.0001" placeholder="e.g. 10" error={!!errors.sigma1} {...register("sigma1", { valueAsNumber: true })} />
          </FormField>
          <FormField label="Std Dev Group 2 (σ₂)" id="sigma2" error={errors.sigma2?.message}>
            <Input id="sigma2" type="number" step="any" min="0.0001" placeholder="e.g. 12" error={!!errors.sigma2} {...register("sigma2", { valueAsNumber: true })} />
          </FormField>
        </div>

        <FormField label="Minimum Detectable Difference (δ)" id="delta" error={errors.delta?.message} hint="The smallest meaningful difference between the two group means." tooltip="The effect size or delta you want the study to be able to detect reliably.">
          <Input id="delta" type="number" step="any" placeholder="e.g. 5" error={!!errors.delta} {...register("delta", { valueAsNumber: true })} />
        </FormField>

        <hr className="border-gray-200" />
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Adjustments (per group)</p>

        <FormField label="Non-response Rate (r)" id="nonResponseRate" error={errors.nonResponseRate?.message} hint="e.g. 0.1 = 10%">
          <Input id="nonResponseRate" type="number" step="any" min="0" max="0.9999" placeholder="e.g. 0.1" error={!!errors.nonResponseRate} {...register("nonResponseRate", { valueAsNumber: true })} />
        </FormField>

        <FormField label="Design Effect (DEFF)" id="designEffect" error={errors.designEffect?.message} hint="≥ 1">
          <Input id="designEffect" type="number" step="any" min="1" placeholder="e.g. 1.2" error={!!errors.designEffect} {...register("designEffect", { valueAsNumber: true })} />
        </FormField>

        <SubmitButton loading={loading} label="Calculate per group" />
      </form>

      {apiError && <ErrorCard error={apiError} />}
      {result && <ResultCard result={result} />}
    </div>
  );
}
