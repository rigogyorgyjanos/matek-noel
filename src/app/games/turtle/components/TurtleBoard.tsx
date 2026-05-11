import { TurtleGrid } from "./TurtleGrid";

import { TurtleControls } from "./TurtleControls";

import { useTurtleGame } from "../hooks/useTurtleGame";

export function TurtleBoard() {
    const {
        gameState,

        turnLeft,
        turnRight,
        forward,

        resetGame,

        changeLevel,
    } = useTurtleGame();

    return (
        <div className="space-y-6">
            <div className="flex justify-center gap-3">
                <button
                    onClick={() =>
                        changeLevel(1)
                    }
                    className={`
                        rounded-2xl
                        px-4
                        py-2
                        font-bold
                        text-white
                        shadow-lg
                        transition-all

                        ${gameState.level === 1
                            ? "bg-green-600 scale-105"
                            : "bg-green-500"
                        }
                    `}
                >
                    Level 1
                </button>

                <button
                    onClick={() =>
                        changeLevel(2)
                    }
                    className={`
                        rounded-2xl
                        px-4
                        py-2
                        font-bold
                        text-white
                        shadow-lg
                        transition-all

                        ${gameState.level === 2
                            ? "bg-yellow-600 scale-105"
                            : "bg-yellow-500"
                        }
                    `}
                >
                    Level 2
                </button>

                <button
                    onClick={() =>
                        changeLevel(3)
                    }
                    className={`
                        rounded-2xl
                        px-4
                        py-2
                        font-bold
                        text-white
                        shadow-lg
                        transition-all

                        ${gameState.level === 3
                            ? "bg-red-600 scale-105"
                            : "bg-red-500"
                        }
                    `}
                >
                    Level 3
                </button>
            </div>

            <div
                className="
                    rounded-3xl
                    bg-white
                    p-4
                    text-center
                    shadow-md
                "
            >
                <div className="text-xl font-bold">
                    Lépések: {gameState.moves}
                </div>

                <div className="mt-2 text-slate-500">
                    Aktuális szint:
                    {" "}
                    <span className="font-bold">
                        {gameState.level}
                    </span>
                </div>
            </div>

            {gameState.errorMessage && (
                <div
                    className="
                        rounded-3xl
                        bg-red-500
                        p-4
                        text-center
                        text-xl
                        font-bold
                        text-white
                        shadow-lg
                    "
                >
                    {gameState.errorMessage}
                </div>
            )}

            {gameState.isWon && (
                <div
                    className="
                        rounded-3xl
                        bg-green-400
                        p-4
                        text-center
                        text-2xl
                        font-bold
                        text-white
                        shadow-xl
                    "
                >
                    🎉 Megtaláltad a célpontot! 🎉
                </div>
            )}

            <div className="flex justify-center">
                <TurtleGrid
                    turtlePosition={
                        gameState.turtlePosition
                    }
                    turtleDirection={
                        gameState.turtleDirection
                    }
                    targetPosition={
                        gameState.targetPosition
                    }
                    walkableTiles={
                        gameState.walkableTiles
                    }
                    blockedTiles={
                        gameState.blockedTiles
                    }
                    gridSize={
                        gameState.gridSize
                    }
                />
            </div>

            <TurtleControls
                onTurnLeft={turnLeft}
                onTurnRight={turnRight}
                onForward={forward}
                onReset={resetGame}
            />
        </div>
    );
}