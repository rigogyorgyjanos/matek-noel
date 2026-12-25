import type { ArithmeticSettings } from "../types/arithmetic.types";

export const DEFAULT_SETTINGS: ArithmeticSettings = {
    min: 0,
    max: 10,
    operations: ["+"],
    questionCount: 10,
    allowNegative: false,
};