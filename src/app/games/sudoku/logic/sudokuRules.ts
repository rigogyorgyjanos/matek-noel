import type { SudokuLevel, SudokuValues } from "../types/sudoku.types";

// Két mező akkor zavarja egymást, ha közös a soruk, oszlopuk vagy részük
export const arePeers = (
    a: number,
    b: number,
    { size, boxRows, boxCols }: SudokuLevel,
): boolean => {
    if (a === b) {
        return false;
    }

    const rowA = Math.floor(a / size);
    const rowB = Math.floor(b / size);
    const colA = a % size;
    const colB = b % size;

    return (
        rowA === rowB ||
        colA === colB ||
        (Math.floor(rowA / boxRows) === Math.floor(rowB / boxRows) &&
            Math.floor(colA / boxCols) === Math.floor(colB / boxCols))
    );
};

export const findConflicts = (
    values: SudokuValues,
    level: SudokuLevel,
): Set<number> => {
    const conflicts = new Set<number>();

    values.forEach((value, index) => {
        if (
            value !== 0 &&
            values.some(
                (other, otherIndex) =>
                    other === value &&
                    arePeers(index, otherIndex, level),
            )
        ) {
            conflicts.add(index);
        }
    });

    return conflicts;
};

export const isSolved = (
    values: SudokuValues,
    level: SudokuLevel,
): boolean =>
    values.every((value) => value !== 0) &&
    findConflicts(values, level).size === 0;
