import type { Operation } from "../../arithmetic/types/arithmetic.types";

export interface PracticeOperation {
    slug: string;
    label: string;
    symbol: Operation;
    color: string;
}

export const PRACTICE_OPERATIONS: PracticeOperation[] = [
    {
        slug: "osszeadas",
        label: "Összeadás",
        symbol: "+",
        color: "bg-blue-600",
    },
    {
        slug: "kivonas",
        label: "Kivonás",
        symbol: "-",
        color: "bg-rose-600",
    },
    {
        slug: "szorzas",
        label: "Szorzás",
        symbol: "·",
        color: "bg-violet-600",
    },
    {
        slug: "osztas",
        label: "Osztás",
        symbol: ":",
        color: "bg-emerald-700",
    },
];

export const PRACTICE_RANGES = [
    10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
];

export const PRACTICE_QUESTION_COUNT = 10;

export const findPracticeOperation = (slug?: string) =>
    PRACTICE_OPERATIONS.find((item) => item.slug === slug);
