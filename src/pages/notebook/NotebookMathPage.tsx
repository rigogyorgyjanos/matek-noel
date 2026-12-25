import { useState } from "react";
import { useNavigate } from "react-router-dom";

import type { Operation } from "../../app/games/arithmetic/types/arithmetic.types";
import { BackLink } from "../../app/games/notebook/components/BackLink";
import { createMathLines } from "../../app/games/notebook/logic/createMathLines";
import { saveSheet } from "../../app/games/notebook/logic/sheetStorage";
import {
    PRACTICE_OPERATIONS,
    PRACTICE_QUESTION_COUNT,
    PRACTICE_RANGES,
} from "../../app/games/practice/constants/practice.constants";

export function NotebookMathPage() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState<Operation[]>(["+"]);

    const toggle = (symbol: Operation) => {
        setSelected((prev) => {
            if (!prev.includes(symbol)) {
                return [...prev, symbol];
            }

            // Legalább egy művelet mindig maradjon
            return prev.length > 1
                ? prev.filter((item) => item !== symbol)
                : prev;
        });
    };

    const start = (max: number) => {
        const names = PRACTICE_OPERATIONS.filter((item) =>
            selected.includes(item.symbol),
        ).map((item) => item.label);

        const sheet = saveSheet({
            kind: "MATH",
            title: `${names.join(", ")} 1 - ${max}`,
            lines: createMathLines(
                selected,
                max,
                PRACTICE_QUESTION_COUNT,
            ),
        });

        navigate(`/notebook/feladat/${sheet.id}`);
    };

    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <BackLink to="/notebook" label="Füzetbe írás" />

            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Mit számoljunk?
            </h1>

            <div className="grid grid-cols-2 gap-4">
                {PRACTICE_OPERATIONS.map((operation) => {
                    const isSelected = selected.includes(
                        operation.symbol,
                    );

                    return (
                        <button
                            key={operation.slug}
                            type="button"
                            aria-pressed={isSelected}
                            className={`rounded-3xl py-5 text-xl font-bold shadow-md active:scale-95 sm:text-2xl ${isSelected ? `${operation.color} text-white` : "bg-white text-slate-700"}`}
                            onClick={() => toggle(operation.symbol)}
                        >
                            {isSelected && "✓ "}
                            {operation.label}
                        </button>
                    );
                })}
            </div>

            <h2 className="text-center text-2xl font-bold sm:text-3xl">
                Meddig számoljunk?
            </h2>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {PRACTICE_RANGES.map((max) => (
                    <button
                        key={max}
                        type="button"
                        className="rounded-3xl bg-blue-600 py-5 text-2xl font-bold text-white shadow-md hover:brightness-110 active:scale-95"
                        onClick={() => start(max)}
                    >
                        1 - {max}
                    </button>
                ))}
            </div>
        </div>
    );
}
