import { randomNumber } from "../../arithmetic/utils/random";

// Véletlenszerű szövegek ismétlődés nélkül
export const pickTexts = (
    texts: string[],
    count: number,
): string[] => {
    const shuffled = [...texts];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = randomNumber(0, i);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, count);
};
