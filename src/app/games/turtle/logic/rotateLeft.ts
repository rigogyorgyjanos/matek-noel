import type { Direction } from "../types/game.types";

const rotationMap: Record<
    Direction,
    Direction
> = {
    up: "left",
    left: "down",
    down: "right",
    right: "up",
};

export function rotateLeft(
    direction: Direction
): Direction {
    return rotationMap[direction];
}