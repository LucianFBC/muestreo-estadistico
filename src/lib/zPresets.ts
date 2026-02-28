/**
 * Common Z-score presets for confidence levels.
 * For two-group comparisons, also includes power-related Z values.
 */

export const CONFIDENCE_PRESETS = [
  { label: "90% (Z = 1.645)", Z: 1.645 },
  { label: "95% (Z = 1.96)", Z: 1.96 },
  { label: "99% (Z = 2.576)", Z: 2.576 },
  { label: "Custom", Z: null },
] as const;

export const ALPHA_PRESETS = [
  { label: "α = 0.10, one-tailed (Z = 1.282)", Z: 1.282 },
  { label: "α = 0.05, two-tailed (Z = 1.96)", Z: 1.96 },
  { label: "α = 0.05, one-tailed (Z = 1.645)", Z: 1.645 },
  { label: "α = 0.01, two-tailed (Z = 2.576)", Z: 2.576 },
  { label: "Custom", Z: null },
] as const;

export const BETA_PRESETS = [
  { label: "Power 80% (Z = 0.842)", Z: 0.842 },
  { label: "Power 85% (Z = 1.036)", Z: 1.036 },
  { label: "Power 90% (Z = 1.282)", Z: 1.282 },
  { label: "Power 95% (Z = 1.645)", Z: 1.645 },
  { label: "Custom", Z: null },
] as const;
