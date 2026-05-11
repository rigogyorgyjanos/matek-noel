import { TOWER_COUNT } from "../constants/game.contants";
import type { HanoiGameState } from "../types/game.types";


export function createInitialState(
    diskCount: number
): HanoiGameState {
    const firstTower = Array.from(
        { length: diskCount },
        (_, index) => diskCount - index
    );

    const towers = Array.from(
        { length: TOWER_COUNT },
        (_, index) => {
            if (index === 0) {
                return firstTower;
            }

            return [];
        }
    );

    return {
        towers,
        selectedTower: null,
        moves: 0,
        diskCount,
        isWon: false,
    };
}