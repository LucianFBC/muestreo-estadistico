/**
 * Sample size calculations for estimating a population mean.
 */

export interface MeanParams {
  Z: number;       // Z-score for desired confidence level
  sigma: number;   // Population standard deviation
  E: number;       // Margin of error (desired precision)
  N?: number;      // Population size (omit for infinite population)
}

export interface MeanResult {
  rawSampleSize: number;
  formulaUsed: "infinite_mean" | "finite_mean";
  details: {
    Z: number;
    sigma: number;
    E: number;
    N?: number;
    numerator: number;
    denominator: number;
  };
}

/**
 * n = (Z² × σ²) / E²
 */
export function calculateMeanInfinite(params: MeanParams): MeanResult {
  const { Z, sigma, E } = params;
  const numerator = Z ** 2 * sigma ** 2;
  const denominator = E ** 2;
  const rawSampleSize = numerator / denominator;

  return {
    rawSampleSize,
    formulaUsed: "infinite_mean",
    details: { Z, sigma, E, numerator, denominator },
  };
}

/**
 * n = (Z² × σ² × N) / (E² × (N − 1) + Z² × σ²)
 */
export function calculateMeanFinite(params: Required<MeanParams>): MeanResult {
  const { Z, sigma, E, N } = params;
  const z2s2 = Z ** 2 * sigma ** 2;
  const numerator = z2s2 * N;
  const denominator = E ** 2 * (N - 1) + z2s2;
  const rawSampleSize = numerator / denominator;

  return {
    rawSampleSize,
    formulaUsed: "finite_mean",
    details: { Z, sigma, E, N, numerator, denominator },
  };
}

/**
 * Dispatcher: chooses finite or infinite formula based on whether N is provided.
 */
export function calculateMean(params: MeanParams): MeanResult {
  if (params.N !== undefined && params.N > 0) {
    return calculateMeanFinite(params as Required<MeanParams>);
  }
  return calculateMeanInfinite(params);
}
