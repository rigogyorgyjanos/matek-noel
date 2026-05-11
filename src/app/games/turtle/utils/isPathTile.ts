import type { Position } from "../types/game.types";

import { isSamePosition } from "./isSamePosition";

export function isPathTile(
    position: Position,
    path: Position[]
): boolean {
    return path.some((tile) =>
        isSamePosition(tile, position)
    );
}