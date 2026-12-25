import type { SudokuLevel } from "../types/sudoku.types";

export const SUDOKU_LEVELS: SudokuLevel[] = [
    {
        slug: "kicsi",
        label: "Kicsi",
        description: "4 × 4, számok 1-től 4-ig",
        color: "bg-blue-600",
        size: 4,
        boxRows: 2,
        boxCols: 2,
        clues: 8,
    },
    {
        slug: "kozepes",
        label: "Közepes",
        description: "6 × 6, számok 1-től 6-ig",
        color: "bg-violet-600",
        size: 6,
        boxRows: 2,
        boxCols: 3,
        clues: 18,
    },
    {
        slug: "nagy",
        label: "Nagy",
        description: "9 × 9, az igazi Sudoku",
        color: "bg-emerald-700",
        size: 9,
        boxRows: 3,
        boxCols: 3,
        clues: 42,
    },
];

export const findSudokuLevel = (slug?: string) =>
    SUDOKU_LEVELS.find((item) => item.slug === slug);
