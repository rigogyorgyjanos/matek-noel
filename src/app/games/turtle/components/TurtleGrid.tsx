import { isWalkableTile } from "../utils/isWalkableTile";

import type {
    Direction,
    Position,
} from "../types/game.types";

interface TurtleGridProps {
    turtlePosition: Position;

    turtleDirection: Direction;

    targetPosition: Position;

    walkableTiles: Position[];

    blockedTiles: Position[];

    gridSize: number;
}

const directionMap: Record<
    Direction,
    string
> = {
    up: "⬆️",
    right: "➡️",
    down: "⬇️",
    left: "⬅️",
};

export function TurtleGrid({
    turtlePosition,
    turtleDirection,
    targetPosition,
    walkableTiles,
    blockedTiles,
    gridSize,
}: TurtleGridProps) {
    return (
        <div
            className="
                grid
                gap-1
                rounded-3xl
                bg-white
                p-3
                shadow-xl
            "
            style={{
                gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            }}
        >
            {Array.from({
                length: gridSize * gridSize,
            }).map((_, index) => {
                const x = index % gridSize;

                const y = Math.floor(
                    index / gridSize
                );

                const currentTile = {
                    x,
                    y,
                };

                const isTurtle =
                    turtlePosition.x === x &&
                    turtlePosition.y === y;

                const isTarget =
                    targetPosition.x === x &&
                    targetPosition.y === y;

                const isWalkable =
                    isWalkableTile(
                        currentTile,
                        walkableTiles
                    );

                const isBlocked =
                    blockedTiles.some(
                        (tile) =>
                            tile.x === x &&
                            tile.y === y
                    );

                return (
                    <div
                        key={index}
                        className={`
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-2xl
                            text-2xl
                            transition-all
                            duration-200

                            sm:h-16
                            sm:w-16

                            ${isWalkable
                                ? `
                                        bg-green-200
                                        shadow-inner
                                      `
                                : `
                                        bg-slate-100
                                        opacity-40
                                      `
                            }

                            ${isBlocked
                                ? `
                                        bg-red-400
                                        opacity-100
                                      `
                                : ""
                            }

                            ${isTurtle
                                ? `
                                        scale-110
                                        bg-green-400
                                        shadow-lg
                                      `
                                : ""
                            }

                            ${isTarget
                                ? `
                                        ring-4
                                        ring-yellow-300
                                      `
                                : ""
                            }
                        `}
                    >
                        {isTurtle ? (
                            directionMap[
                            turtleDirection
                            ]
                        ) : isTarget ? (
                            "🏁"
                        ) : isBlocked ? (
                            "🪨"
                        ) : isWalkable ? (
                            "🟩"
                        ) : (
                            ""
                        )}
                    </div>
                );
            })}
        </div>
    );
}