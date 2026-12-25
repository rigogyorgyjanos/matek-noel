import type {
    ArithmeticSettings,
    ArithmeticTask,
    Operation,
} from "../types/arithmetic.types";

import { randomNumber } from "../utils/random";

const getRandomOperation = (
    operations: Operation[],
): Operation => {
    const index = Math.floor(
        Math.random() * operations.length,
    );

    return operations[index];
};

// A kisegyszeregy tényezői: 1-10
const MAX_FACTOR = 10;

const getRandomFactors = (
    maxProduct: number,
): [number, number] => {
    const pairs: [number, number][] = [];

    for (let a = 1; a <= MAX_FACTOR; a++) {
        for (let b = 1; b <= MAX_FACTOR; b++) {
            if (a * b <= maxProduct) {
                pairs.push([a, b]);
            }
        }
    }

    return pairs[randomNumber(0, pairs.length - 1)];
};

export const generateTask = (
    settings: ArithmeticSettings,
): ArithmeticTask => {
    const operation = getRandomOperation(
        settings.operations,
    );

    if (operation === "·" || operation === ":") {
        const [a, b] = getRandomFactors(settings.max);
        const isMultiplication = operation === "·";

        return {
            id: crypto.randomUUID(),
            left: isMultiplication ? a : a * b,
            right: isMultiplication ? b : a,
            operation,
            answer: isMultiplication ? a * b : b,
        };
    }

    if (operation === "+") {
        const left = randomNumber(
            settings.min,
            settings.max - settings.min,
        );

        const maxRight = settings.max - left;

        const right = randomNumber(
            settings.min,
            maxRight,
        );

        return {
            id: crypto.randomUUID(),
            left,
            right,
            operation,
            answer: left + right,
        };
    }

    const left = randomNumber(
        settings.min,
        settings.max,
    );

    const right = settings.allowNegative
        ? randomNumber(
            settings.min,
            settings.max,
        )
        : randomNumber(settings.min, left);

    return {
        id: crypto.randomUUID(),
        left,
        right,
        operation,
        answer: left - right,
    };
};

// Új feladat, ami nem ugyanaz, mint az előző
export const generateNextTask = (
    settings: ArithmeticSettings,
    previous: ArithmeticTask,
): ArithmeticTask => {
    let next = generateTask(settings);

    for (
        let attempt = 0;
        attempt < 20 &&
        next.left === previous.left &&
        next.right === previous.right &&
        next.operation === previous.operation;
        attempt++
    ) {
        next = generateTask(settings);
    }

    return next;
};
