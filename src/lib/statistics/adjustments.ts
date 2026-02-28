/**
 * Post-calculation adjustments:
 *  1. Non-response adjustment
 *  2. Design effect (DEFF) adjustment
 *  3. Final ceiling (Math.ceil)
 */

export interface AdjustmentParams {
  rawSampleSize: number;
  nonResponseRate?: number; // r ∈ [0, 1)  — rate of expected non-response
  designEffect?: number;    // DEFF ≥ 1 — design effect multiplier
}

export interface AdjustmentResult {
  rawSampleSize: number;
  adjustedSampleSize: number; // After non-response correction
  finalSampleSize: number;    // After DEFF + ceiling
  appliedNonResponseRate: number;
  appliedDesignEffect: number;
}

/**
 * Step 1 — Non-response adjustment:
 *   n_adjusted = n / (1 − r)
 *
 * Step 2 — Design effect:
 *   n_final = n_adjusted × DEFF
 *
 * Step 3 — Always ceil.
 */
export function applyAdjustments(params: AdjustmentParams): AdjustmentResult {
  const { rawSampleSize } = params;
  const r = params.nonResponseRate ?? 0;
  const deff = params.designEffect ?? 1;

  // Non-response adjustment
  const adjustedSampleSize = r > 0 ? rawSampleSize / (1 - r) : rawSampleSize;

  // Design effect
  const finalSampleSize = Math.ceil(adjustedSampleSize * deff);

  return {
    rawSampleSize,
    adjustedSampleSize,
    finalSampleSize,
    appliedNonResponseRate: r,
    appliedDesignEffect: deff,
  };
}
