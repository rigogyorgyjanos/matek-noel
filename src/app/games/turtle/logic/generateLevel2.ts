import type { Position } from "../types/game.types";

import { generateLevel1 } from "./generateLevel1";

export function generateLevel2(
    gridSize: number
): Position[] {
    const mainPath =
        generateLevel1(gridSize);

    const walkableTiles = [
        ...mainPath,
    ];

    for (const tile of mainPath) {
        const shouldCreateBranch =
            Math.random() > 0.7;

        if (!shouldCreateBranch) {
            continue;
        }

        const branchDirection =
            Math.random() > 0.5
                ? "down"
                : "right";

        let branchTile: Position | null =
            null;

        if (
            branchDirection === "down" &&
            tile.y < gridSize - 1
        ) {
            branchTile = {
                x: tile.x,
                y: tile.y + 1,
            };
        }

        if (
            branchDirection === "right" &&
            tile.x < gridSize - 1
        ) {
            branchTile = {
                x: tile.x + 1,
                y: tile.y,
            };
        }

        if (!branchTile) {
            continue;
        }

        const alreadyExists =
            walkableTiles.some(
                (existingTile) =>
                    existingTile.x ===
                    branchTile.x &&
                    existingTile.y ===
                    branchTile.y
            );

        if (!alreadyExists) {
            walkableTiles.push(
                branchTile
            );
        }
    }

    return walkableTiles;
}