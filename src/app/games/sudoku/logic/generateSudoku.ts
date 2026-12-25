import { randomNumber } from "../../arithmetic/utils/random";
import type { SudokuLevel, SudokuValues } from "../types/sudoku.types";
import { arePeers } from "./sudokuRules";

const shuffle = <T,>(items: T[]): T[] => {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
        const j = randomNumber(0, i);
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
};

// Legfeljebb `limit` megoldást keres. Mindig azzal az üres mezővel
// folytatja, ahová a legkevesebb szám írható, így gyors marad.
export const findSolutions = (
    values: SudokuValues,
    level: SudokuLevel,
    limit: number,
): SudokuValues[] => {
    const board = [...values];
    const solutions: SudokuValues[] = [];
    const digits = Array.from({ length: level.size }, (_, i) => i + 1);
    const peers = board.map((_, index) =>
        board
            .map((_, other) => other)
            .filter((other) => arePeers(index, other, level)),
    );

    const search = () => {
        let bestCell = -1;
        let bestOptions: number[] = [];

        for (let cell = 0; cell < board.length; cell++) {
            if (board[cell] !== 0) {
                continue;
            }

            const used = new Set(
                peers[cell].map((peer) => board[peer]),
            );
            const options = digits.filter(
                (digit) => !used.has(digit),
            );

            if (
                bestCell === -1 ||
                options.length < bestOptions.length
            ) {
                bestCell = cell;
                bestOptions = options;
            }
        }

        if (bestCell === -1) {
            solutions.push([...board]);
            return;
        }

        for (const digit of shuffle(bestOptions)) {
            board[bestCell] = digit;
            search();
            board[bestCell] = 0;

            if (solutions.length >= limit) {
                return;
            }
        }
    };

    search();

    return solutions;
};

// Kitöltött táblából vesz el számokat, amíg pontosan egy megoldás marad
export const generateSudoku = (level: SudokuLevel): SudokuValues => {
    const cellCount = level.size * level.size;
    const empty: SudokuValues = Array(cellCount).fill(0);
    const [solution] = findSolutions(empty, level, 1);
    const clues = [...solution];
    let remaining = cellCount;

    for (const cell of shuffle(clues.map((_, index) => index))) {
        if (remaining <= level.clues) {
            break;
        }

        clues[cell] = 0;

        if (findSolutions(clues, level, 2).length === 1) {
            remaining--;
        } else {
            clues[cell] = solution[cell];
        }
    }

    return clues;
};
