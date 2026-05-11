import type { Direction } from "../types/game.types";

const rotationMap: Record<
    Direction,
    Direction
> = {
    up: "right",
    right: "down",
    down: "left",
    left: "up",
};

export function rotateRight(
    direction: Direction
): Direction {
    return rotationMap[direction];
}