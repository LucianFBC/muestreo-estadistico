import { NextRequest, NextResponse } from "next/server";
import { twoProportionsSchema, formatZodErrors } from "@/schemas/validation";
import { calculateTwoProportions } from "@/lib/statistics/twoProportions";
import { applyAdjustments } from "@/lib/statistics/adjustments";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = twoProportionsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: formatZodErrors(parsed.error) },
        { status: 400 }
      );
    }

    const { Z_alpha, Z_beta, p1, p2, nonResponseRate, designEffect } = parsed.data;

    // Statistical calculation
    const calcResult = calculateTwoProportions({ Z_alpha, Z_beta, p1, p2 });

    // Adjustments
    const adjResult = applyAdjustments({
      rawSampleSize: calcResult.rawSampleSize,
      nonResponseRate,
      designEffect,
    });

    return NextResponse.json({
      rawSampleSize: Math.round(calcResult.rawSampleSize * 1000) / 1000,
      adjustedSampleSize: Math.round(adjResult.adjustedSampleSize * 1000) / 1000,
      finalSampleSize: adjResult.finalSampleSize,
      formulaUsed: calcResult.formulaUsed,
      note: "Sample size is per group",
      details: {
        ...calcResult.details,
        appliedNonResponseRate: adjResult.appliedNonResponseRate,
        appliedDesignEffect: adjResult.appliedDesignEffect,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }
}
