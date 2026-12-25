import { generateTask } from "../../arithmetic/logic/generateTask";
import type { Operation } from "../../arithmetic/types/arithmetic.types";
import type { SheetLine } from "../types/notebook.types";

// Különböző feladatok a füzetbe. A legkisebb számkörben is van 27 féle.
export const createMathLines = (
    operations: Operation[],
    max: number,
    count: number,
): SheetLine[] => {
    const lines = new Map<string, SheetLine>();

    while (lines.size < count) {
        const task = generateTask({
            min: 1,
            max,
            operations,
            questionCount: count,
            allowNegative: false,
        });
        const question = `${task.left} ${task.operation} ${task.right} =`;

        lines.set(question, {
            question,
            solution: `${question} ${task.answer}`,
        });
    }

    return [...lines.values()];
};
