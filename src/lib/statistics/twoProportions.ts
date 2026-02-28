/**
 * Sample size calculation for comparing two independent proportions.
 */

export interface TwoProportionsParams {
  Z_alpha: number; // Z-score for significance level
  Z_beta: number;  // Z-score for desired power
  p1: number;      // Proportion in group 1
  p2: number;      // Proportion in group 2
}

export interface TwoProportionsResult {
  rawSampleSize: number; // Per group
  formulaUsed: "two_proportions";
  details: {
    Z_alpha: number;
    Z_beta: number;
    p1: number;
    q1: number;
    p2: number;
    q2: number;
    zSum: number;
    varianceSum: number;
    numerator: number;
    denominator: number;
  };
}

/**
 * q1 = 1 − p1
 * q2 = 1 − p2
 * n = ((Z_α + Z_β)² × (p1×q1 + p2×q2)) / (p1 − p2)²
 *
 * Returns the required sample size PER GROUP.
 */
export function calculateTwoProportions(
  params: TwoProportionsParams
): TwoProportionsResult {
  const { Z_alpha, Z_beta, p1, p2 } = params;
  const q1 = 1 - p1;
  const q2 = 1 - p2;
  const zSum = Z_alpha + Z_beta;
  const varianceSum = p1 * q1 + p2 * q2;
  const numerator = zSum ** 2 * varianceSum;
  const denominator = (p1 - p2) ** 2;
  const rawSampleSize = numerator / denominator;

  return {
    rawSampleSize,
    formulaUsed: "two_proportions",
    details: {
      Z_alpha,
      Z_beta,
      p1,
      q1,
      p2,
      q2,
      zSum,
      varianceSum,
      numerator,
      denominator,
    },
  };
}
