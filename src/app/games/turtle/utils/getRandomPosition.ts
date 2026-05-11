import type { Position } from "../types/game.types";


export function getRandomPosition(
    gridSize: number
): Position {
    return {
        x: Math.floor(
            Math.random() * gridSize
        ),
        y: Math.floor(
            Math.random() * gridSize
        ),
    };
}