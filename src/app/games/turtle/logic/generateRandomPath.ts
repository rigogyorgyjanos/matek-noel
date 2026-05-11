import type { Position } from "../types/game.types";

export function generateRandomPath(
    gridSize: number
): Position[] {
    const path: Position[] = [];

    let current = {
        x: 0,
        y: 0,
    };

    path.push(current);

    while (
        current.x < gridSize - 1 ||
        current.y < gridSize - 1
    ) {
        const canMoveRight =
            current.x < gridSize - 1;

        const canMoveDown =
            current.y < gridSize - 1;

        const shouldMoveRight =
            Math.random() > 0.5;

        if (
            shouldMoveRight &&
            canMoveRight
        ) {
            current = {
                x: current.x + 1,
                y: current.y,
            };
        } else if (canMoveDown) {
            current = {
                x: current.x,
                y: current.y + 1,
            };
        } else {
            current = {
                x: current.x + 1,
                y: current.y,
            };
        }

        path.push(current);
    }

    return path;
}