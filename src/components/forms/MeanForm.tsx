"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { meanSchema, type MeanInput } from "@/schemas/validation";
import {
  FormField,
  Input,
  SubmitButton,
  ResultCard,
  ErrorCard,
  type ApiSuccessResponse,
  type ApiErrorResponse,
} from "@/components/ui";
import { CONFIDENCE_PRESETS } from "@/lib/zPresets";

export default function MeanForm() {
  const [result, setResult] = useState<ApiSuccessResponse | null>(null);
  const [apiError, setApiError] = useState<ApiErrorResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<MeanInput>({
    resolver: zodResolver(meanSchema),
    defaultValues: { Z: 1.96 },
  });

  const onSubmit = async (data: MeanInput) => {
    setLoading(true);
    setResult(null);
    setApiError(null);
    try {
      const res = await fetch("/api/sample-size/mean", {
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
        Estimates the sample size needed to measure a <strong>population mean</strong> within a
        specified margin of error.
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Z preset selector */}
        <FormField label="Confidence Level" id="Z-preset" hint="Select a preset or enter a custom Z-score below.">
          <select
            id="Z-preset"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
            onChange={(e) => {
              const val = e.target.value;
              if (val !== "custom") setValue("Z", parseFloat(val));
            }}
            defaultValue="1.96"
          >
            {CONFIDENCE_PRESETS.map((p) => (
              <option key={p.label} value={p.Z ?? "custom"}>
                {p.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Z-score" id="Z" error={errors.Z?.message} hint="Critical Z value for the desired confidence level.">
          <Input id="Z" type="number" step="any" error={!!errors.Z} {...register("Z", { valueAsNumber: true })} />
        </FormField>

        <FormField label="Standard Deviation (σ)" id="sigma" error={errors.sigma?.message} hint="Population or estimated standard deviation." tooltip="If unknown, you can use a pilot study estimate or (Max - Min) / 4.">
          <Input id="sigma" type="number" step="any" min="0.0001" placeholder="e.g. 10" error={!!errors.sigma} {...register("sigma", { valueAsNumber: true })} />
        </FormField>

        <FormField label="Margin of Error (E)" id="E" error={errors.E?.message} hint="Maximum acceptable error around the estimate." tooltip="The maximum distance you are willing to allow from the true population mean.">
          <Input id="E" type="number" step="any" min="0.0001" placeholder="e.g. 2" error={!!errors.E} {...register("E", { valueAsNumber: true })} />
        </FormField>

        <FormField label="Population Size (N) — optional" id="N" error={errors.N?.message} hint="Leave blank for infinite population assumption." tooltip="Required only if the total population is small enough that sampling without replacement affects variance (surveying >5% of N).">
          <Input id="N" type="number" step="1" min="1" placeholder="e.g. 500 (leave blank for infinite)" error={!!errors.N} {...register("N", { valueAsNumber: true })} />
        </FormField>

        <hr className="border-gray-200" />
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Adjustments (optional)</p>

        <FormField label="Non-response Rate (r)" id="nonResponseRate" error={errors.nonResponseRate?.message} hint="Expected proportion of non-responses, e.g. 0.1 = 10%." tooltip="Increases initial sample size to guarantee you end up with enough valid responses.">
          <Input id="nonResponseRate" type="number" step="any" min="0" max="0.9999" placeholder="e.g. 0.1" error={!!errors.nonResponseRate} {...register("nonResponseRate", { valueAsNumber: true })} />
        </FormField>

        <FormField label="Design Effect (DEFF)" id="designEffect" error={errors.designEffect?.message} hint="Cluster or complex sampling multiplier, ≥ 1." tooltip="Used for complex designs (e.g. cluster sampling) to compensate for loss of variance compared to simple random sampling (SRS).">
          <Input id="designEffect" type="number" step="any" min="1" placeholder="e.g. 1.2" error={!!errors.designEffect} {...register("designEffect", { valueAsNumber: true })} />
        </FormField>

        <SubmitButton loading={loading} />
      </form>

      {apiError && <ErrorCard error={apiError} />}
      {result && <ResultCard result={result} />}
    </div>
  );
}
