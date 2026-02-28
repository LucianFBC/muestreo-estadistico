import { z } from "zod";

// ─── Shared adjustment fields ────────────────────────────────────────────────

const adjustmentFields = {
  nonResponseRate: z
    .number()
    .min(0, "Non-response rate must be ≥ 0")
    .max(0.9999, "Non-response rate must be < 1")
    .optional(),
  designEffect: z
    .number()
    .min(1, "Design effect must be ≥ 1")
    .optional(),
};

// ─── Confidence level / Z helpers ────────────────────────────────────────────

const zScore = z.number().positive("Z must be positive");
const zAlpha = z.number().positive("Z_alpha must be positive");
const zBeta  = z.number().positive("Z_beta must be positive");

// ─── Mean ─────────────────────────────────────────────────────────────────────

export const meanSchema = z.object({
  Z: zScore,
  sigma: z.number().positive("sigma must be > 0"),
  E: z.number().positive("E must be > 0"),
  N: z
    .number()
    .int("N must be an integer")
    .positive("N must be > 0")
    .optional(),
  ...adjustmentFields,
});

export type MeanInput = z.infer<typeof meanSchema>;

// ─── Proportion ───────────────────────────────────────────────────────────────

export const proportionSchema = z.object({
  Z: zScore,
  p: z
    .number()
    .gt(0, "p must be > 0")
    .lt(1, "p must be < 1")
    .optional(),
  E: z.number().positive("E must be > 0"),
  N: z
    .number()
    .int("N must be an integer")
    .positive("N must be > 0")
    .optional(),
  ...adjustmentFields,
});

export type ProportionInput = z.infer<typeof proportionSchema>;

// ─── Two Means ────────────────────────────────────────────────────────────────

export const twoMeansSchema = z.object({
  Z_alpha: zAlpha,
  Z_beta:  zBeta,
  sigma1:  z.number().positive("sigma1 must be > 0"),
  sigma2:  z.number().positive("sigma2 must be > 0"),
  delta:   z
    .number()
    .refine((v) => v !== 0, "delta must not be 0"),
  ...adjustmentFields,
});

export type TwoMeansInput = z.infer<typeof twoMeansSchema>;

// ─── Two Proportions ──────────────────────────────────────────────────────────

export const twoProportionsSchema = z
  .object({
    Z_alpha: zAlpha,
    Z_beta:  zBeta,
    p1: z.number().gt(0, "p1 must be > 0").lt(1, "p1 must be < 1"),
    p2: z.number().gt(0, "p2 must be > 0").lt(1, "p2 must be < 1"),
    ...adjustmentFields,
  })
  .refine((data) => data.p1 !== data.p2, {
    message: "p1 and p2 must be different (delta ≠ 0)",
    path: ["p2"],
  });

export type TwoProportionsInput = z.infer<typeof twoProportionsSchema>;

// ─── Utility: format Zod errors into a flat record ───────────────────────────

export function formatZodErrors(
  errors: z.ZodError
): Record<string, string> {
  return errors.issues.reduce<Record<string, string>>((acc, issue) => {
    const key = issue.path.join(".") || "root";
    acc[key] = issue.message;
    return acc;
  }, {});
}
