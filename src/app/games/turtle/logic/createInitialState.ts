import { GRID_SIZE } from "../constants/game.constants";

import type {
    TurtleGameState,
    TurtleLevel,
} from "../types/game.types";

import { generateLevel1 } from "./generateLevel1";

import { generateLevel2 } from "./generateLevel2";

interface CreateInitialStateParams {
    level: TurtleLevel;
}

export function createInitialState({
    level,
}: CreateInitialStateParams): TurtleGameState {
    let walkableTiles = [];

    switch (level) {
        case 1:
            walkableTiles =
                generateLevel1(
                    GRID_SIZE
                );
            break;

        case 2:
            walkableTiles =
                generateLevel2(
                    GRID_SIZE
                );
            break;

        default:
            walkableTiles =
                generateLevel1(
                    GRID_SIZE
                );
    }

    const targetPosition =
        walkableTiles[
        walkableTiles.length - 1
        ];

    return {
        turtlePosition: {
            x: 0,
            y: 0,
        },

        turtleDirection: "right",

        targetPosition,

        walkableTiles,

        blockedTiles: [],

        level,

        gridSize: GRID_SIZE,

        moves: 0,

        isWon: false,

        errorMessage: null,
    };
}