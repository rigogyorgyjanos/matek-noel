import { useEffect, useMemo, useState } from "react";

import { BackLink } from "../../../shared/components/BackLink";
import { generateSudoku } from "../logic/generateSudoku";
import { findConflicts, isSolved } from "../logic/sudokuRules";
import type { SudokuLevel } from "../types/sudoku.types";
import { SudokuBoard } from "./SudokuBoard";

interface Props {
    level: SudokuLevel;
}

export function SudokuGame({ level }: Props) {
    const [clues, setClues] = useState(() => generateSudoku(level));
    const [values, setValues] = useState(clues);
    const [selected, setSelected] = useState<number | null>(null);

    const { size } = level;
    const digits = Array.from({ length: size }, (_, i) => i + 1);
    const conflicts = useMemo(
        () => findConflicts(values, level),
        [values, level],
    );
    const isWon = isSolved(values, level);

    const setDigit = (digit: number) => {
        // Az induló számokat nem lehet átírni
        if (selected === null || clues[selected] !== 0 || isWon) {
            return;
        }

        setValues((prev) =>
            prev.map((value, index) =>
                index === selected ? digit : value,
            ),
        );
    };

    const restart = () => {
        setValues(clues);
        setSelected(null);
    };

    const startNew = () => {
        const next = generateSudoku(level);
        setClues(next);
        setValues(next);
        setSelected(null);
    };

    const moveSelection = (rowStep: number, colStep: number) => {
        const current = selected ?? 0;
        const row = Math.floor(current / size) + rowStep;
        const col = (current % size) + colStep;

        if (row < 0 || row >= size || col < 0 || col >= size) {
            return;
        }

        // A fókusz a kijelölést is átállítja
        document
            .querySelector<HTMLElement>(
                `[data-cell="${row * size + col}"]`,
            )
            ?.focus();
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.ctrlKey || event.metaKey || event.altKey) {
                return;
            }

            const steps: Record<string, [number, number]> = {
                ArrowUp: [-1, 0],
                ArrowDown: [1, 0],
                ArrowLeft: [0, -1],
                ArrowRight: [0, 1],
            };
            const step = steps[event.key];

            if (step) {
                event.preventDefault();
                moveSelection(...step);
            } else if (
                /^[1-9]$/.test(event.key) &&
                Number(event.key) <= size
            ) {
                setDigit(Number(event.key));
            } else if (
                event.key === "Backspace" ||
                event.key === "Delete"
            ) {
                setDigit(0);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () =>
            window.removeEventListener("keydown", handleKeyDown);
    });

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex flex-wrap items-center gap-6">
                <BackLink to="/games/sudoku" label="Szintek" />

                <h1 className="text-3xl font-bold">
                    Sudoku {size} × {size}
                </h1>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-2">
                <SudokuBoard
                    level={level}
                    clues={clues}
                    values={values}
                    conflicts={conflicts}
                    selected={isWon ? null : selected}
                    onSelect={setSelected}
                />

                <div className="mx-auto w-full max-w-lg space-y-4">
                    <p
                        role="status"
                        className={`min-h-14 text-center text-xl font-bold ${isWon ? "text-green-700" : conflicts.size > 0 ? "text-red-700" : "text-slate-600"}`}
                    >
                        {isWon
                            ? "Ügyes voltál! Megoldottad!"
                            : conflicts.size > 0
                              ? "A piros számok ismétlődnek. Javítsd ki!"
                              : "Válassz egy üres mezőt, aztán egy számot!"}
                    </p>

                    {!isWon && (
                        <>
                            <div className="grid grid-cols-3 gap-3">
                                {digits.map((digit) => (
                                    <button
                                        key={digit}
                                        type="button"
                                        className="h-16 rounded-2xl bg-blue-600 text-3xl font-bold text-white active:scale-95"
                                        onClick={() => setDigit(digit)}
                                    >
                                        {digit}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                className="h-16 w-full rounded-2xl bg-red-600 text-2xl font-bold text-white active:scale-95"
                                onClick={() => setDigit(0)}
                            >
                                Törlés
                            </button>
                        </>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            className="h-16 rounded-2xl bg-slate-600 text-xl font-bold text-white active:scale-95"
                            onClick={restart}
                        >
                            Újrakezdés
                        </button>

                        <button
                            type="button"
                            className="h-16 rounded-2xl bg-green-700 text-xl font-bold text-white active:scale-95"
                            onClick={startNew}
                        >
                            Új Sudoku
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
