import type { SudokuLevel, SudokuValues } from "../types/sudoku.types";
import { arePeers } from "../logic/sudokuRules";

const TEXT_SIZE: Record<number, string> = {
    4: "text-4xl sm:text-5xl",
    6: "text-3xl sm:text-4xl",
    9: "text-xl sm:text-3xl",
};

interface Props {
    level: SudokuLevel;
    clues: SudokuValues;
    values: SudokuValues;
    conflicts: Set<number>;
    selected: number | null;
    onSelect: (index: number) => void;
}

export function SudokuBoard({
    level,
    clues,
    values,
    conflicts,
    selected,
    onSelect,
}: Props) {
    const { size, boxRows, boxCols } = level;

    const getBackground = (index: number) => {
        if (index === selected) {
            return "bg-yellow-200";
        }

        if (conflicts.has(index)) {
            return "bg-red-100";
        }

        if (selected !== null && arePeers(index, selected, level)) {
            return "bg-blue-100";
        }

        return "bg-white";
    };

    const getTextColor = (index: number) => {
        if (conflicts.has(index)) {
            return "text-red-700";
        }

        return clues[index] !== 0 ? "text-black" : "text-blue-600";
    };

    return (
        <div
            className="mx-auto grid w-full max-w-lg overflow-hidden rounded-xl border-4 border-slate-800 shadow-md"
            style={{
                gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
            }}
        >
            {values.map((value, index) => {
                const row = Math.floor(index / size);
                const col = index % size;
                const right =
                    col === size - 1
                        ? ""
                        : (col + 1) % boxCols === 0
                          ? "border-r-4 border-r-slate-800"
                          : "border-r border-r-slate-400";
                const bottom =
                    row === size - 1
                        ? ""
                        : (row + 1) % boxRows === 0
                          ? "border-b-4 border-b-slate-800"
                          : "border-b border-b-slate-400";

                return (
                    <button
                        key={index}
                        type="button"
                        data-cell={index}
                        aria-label={`${row + 1}. sor, ${col + 1}. oszlop: ${value || "üres"}${conflicts.has(index) ? ", ismétlődik" : ""}`}
                        className={`flex aspect-square items-center justify-center font-bold outline-none focus-visible:ring-4 focus-visible:ring-blue-600 focus-visible:ring-inset ${TEXT_SIZE[size]} ${right} ${bottom} ${getBackground(index)} ${getTextColor(index)}`}
                        onClick={() => onSelect(index)}
                        onFocus={() => onSelect(index)}
                    >
                        {value || ""}
                    </button>
                );
            })}
        </div>
    );
}
