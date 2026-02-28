/**
 * Sample size calculations for estimating a population proportion.
 */

export interface ProportionParams {
  Z: number;       // Z-score for desired confidence level
  p?: number;      // Expected proportion (defaults to 0.5 for maximum variance)
  E: number;       // Margin of error
  N?: number;      // Population size (omit for infinite population)
}

export interface ProportionResult {
  rawSampleSize: number;
  formulaUsed: "infinite_proportion" | "finite_proportion";
  details: {
    Z: number;
    p: number;
    q: number;
    E: number;
    N?: number;
    numerator: number;
    denominator: number;
  };
}

/**
 * n = (Z² × p × q) / E²
 * If p is not provided, uses p = 0.5 (maximum variance / conservative estimate).
 */
export function calculateProportionInfinite(params: ProportionParams): ProportionResult {
  const { Z, E } = params;
  const p = params.p ?? 0.5;
  const q = 1 - p;
  const numerator = Z ** 2 * p * q;
  const denominator = E ** 2;
  const rawSampleSize = numerator / denominator;

  return {
    rawSampleSize,
    formulaUsed: "infinite_proportion",
    details: { Z, p, q, E, numerator, denominator },
  };
}

/**
 * n = (Z² × p × q × N) / (E² × (N − 1) + Z² × p × q)
 */
export function calculateProportionFinite(
  params: ProportionParams & { N: number }
): ProportionResult {
  const { Z, E, N } = params;
  const p = params.p ?? 0.5;
  const q = 1 - p;
  const z2pq = Z ** 2 * p * q;
  const numerator = z2pq * N;
  const denominator = E ** 2 * (N - 1) + z2pq;
  const rawSampleSize = numerator / denominator;

  return {
    rawSampleSize,
    formulaUsed: "finite_proportion",
    details: { Z, p, q, E, N, numerator, denominator },
  };
}

/**
 * Dispatcher: chooses finite or infinite formula based on whether N is provided.
 */
export function calculateProportion(params: ProportionParams): ProportionResult {
  if (params.N !== undefined && params.N > 0) {
    return calculateProportionFinite(params as ProportionParams & { N: number });
  }
  return calculateProportionInfinite(params);
}
