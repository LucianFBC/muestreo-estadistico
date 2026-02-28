/**
 * Sample size calculation for comparing two independent means.
 */

export interface TwoMeansParams {
  Z_alpha: number;  // Z-score for significance level (e.g. 1.96 for α=0.05 two-tailed)
  Z_beta: number;   // Z-score for desired power (e.g. 0.842 for 80% power)
  sigma1: number;   // Standard deviation of group 1
  sigma2: number;   // Standard deviation of group 2
  delta: number;    // Minimum detectable difference between means
}

export interface TwoMeansResult {
  rawSampleSize: number; // Per group
  formulaUsed: "two_means";
  details: {
    Z_alpha: number;
    Z_beta: number;
    sigma1: number;
    sigma2: number;
    delta: number;
    zSum: number;
    varianceSum: number;
    numerator: number;
    denominator: number;
  };
}

/**
 * n = ((Z_α + Z_β)² × (σ1² + σ2²)) / δ²
 *
 * Returns the required sample size PER GROUP.
 */
export function calculateTwoMeans(params: TwoMeansParams): TwoMeansResult {
  const { Z_alpha, Z_beta, sigma1, sigma2, delta } = params;
  const zSum = Z_alpha + Z_beta;
  const varianceSum = sigma1 ** 2 + sigma2 ** 2;
  const numerator = zSum ** 2 * varianceSum;
  const denominator = delta ** 2;
  const rawSampleSize = numerator / denominator;

  return {
    rawSampleSize,
    formulaUsed: "two_means",
    details: {
      Z_alpha,
      Z_beta,
      sigma1,
      sigma2,
      delta,
      zSum,
      varianceSum,
      numerator,
      denominator,
    },
  };
}
