import type { Towers } from "../types/game.types";

export function canMoveDisk(
    towers: Towers,
    fromTowerIndex: number,
    toTowerIndex: number
): boolean {
    if (fromTowerIndex === toTowerIndex) {
        return false;
    }

    const fromTower = towers[fromTowerIndex];
    const toTower = towers[toTowerIndex];

    if (fromTower.length === 0) {
        return false;
    }

    const movingDisk = fromTower[fromTower.length - 1];

    const targetDisk = toTower[toTower.length - 1];

    if (!targetDisk) {
        return true;
    }

    return movingDisk < targetDisk;
}