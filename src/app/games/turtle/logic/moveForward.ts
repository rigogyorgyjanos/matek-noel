import type {
    Direction,
    Position,
} from "../types/game.types";

interface MoveForwardParams {
    position: Position;
    direction: Direction;
    steps: number;
    gridSize: number;
}

export function moveForward({
    position,
    direction,
    steps,
    gridSize,
}: MoveForwardParams): Position {
    let { x, y } = position;

    for (let i = 0; i < steps; i++) {
        switch (direction) {
            case "up":
                y--;
                break;

            case "right":
                x++;
                break;

            case "down":
                y++;
                break;

            case "left":
                x--;
                break;
        }

        // pálya határ
        x = Math.max(
            0,
            Math.min(gridSize - 1, x)
        );

        y = Math.max(
            0,
            Math.min(gridSize - 1, y)
        );
    }

    return { x, y };
}