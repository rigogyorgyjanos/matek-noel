import type { Towers } from "../types/game.types";
import { canMoveDisk } from "./canMoveDisk";

export function moveDisk(
    towers: Towers,
    fromTowerIndex: number,
    toTowerIndex: number
): Towers {
    const isValidMove = canMoveDisk(
        towers,
        fromTowerIndex,
        toTowerIndex
    );

    if (!isValidMove) {
        return towers;
    }

    const newTowers = towers.map((tower) => [...tower]);

    const disk = newTowers[fromTowerIndex].pop();

    if (!disk) {
        return towers;
    }

    newTowers[toTowerIndex].push(disk);

    return newTowers;
}