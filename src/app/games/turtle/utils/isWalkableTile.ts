import type { Position } from "../types/game.types";

import { isSamePosition } from "./isSamePosition";

export function isWalkableTile(
    position: Position,
    walkableTiles: Position[]
): boolean {
    return walkableTiles.some((tile) =>
        isSamePosition(tile, position)
    );
}