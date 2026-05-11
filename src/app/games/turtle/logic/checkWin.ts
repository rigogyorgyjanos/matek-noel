import type { Position } from "../types/game.types";

export function checkWin(
    turtle: Position,
    target: Position
): boolean {
    return (
        turtle.x === target.x &&
        turtle.y === target.y
    );
}