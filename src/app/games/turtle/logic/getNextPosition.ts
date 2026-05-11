import type {
    Direction,
    Position,
} from "../types/game.types";

interface GetNextPositionParams {
    position: Position;

    direction: Direction;
}

export function getNextPosition({
    position,
    direction,
}: GetNextPositionParams): Position {
    switch (direction) {
        case "up":
            return {
                x: position.x,
                y: position.y - 1,
            };

        case "right":
            return {
                x: position.x + 1,
                y: position.y,
            };

        case "down":
            return {
                x: position.x,
                y: position.y + 1,
            };

        case "left":
            return {
                x: position.x - 1,
                y: position.y,
            };
    }
}