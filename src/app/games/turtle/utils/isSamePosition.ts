import type { Position } from "../types/game.types";

export function isSamePosition(
    first: Position,
    second: Position
): boolean {
    return (
        first.x === second.x &&
        first.y === second.y
    );
}