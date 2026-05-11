import type { Towers } from "../types/game.types";

export function checkWin(
    towers: Towers,
    diskCount: number
): boolean {
    return (
        towers[2].length === diskCount
    );
}