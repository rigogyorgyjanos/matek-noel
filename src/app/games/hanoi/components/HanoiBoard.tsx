import { HanoiTower } from "./HanoiTower";
import { HanoiControls } from "./HanoiControls";
import { HanoiLevelSelector } from "./HanoiLevelSector";

import { useHanoiGame } from "../hooks/useHanoiGame";

import { getMinimumMoves } from "../utils/getMinimumMoves";

export function HanoiBoard() {
    const {
        gameState,
        selectTower,
        resetGame,
        setDiskCount,
    } = useHanoiGame();

    const minimumMoves =
        getMinimumMoves(
            gameState.diskCount
        );

    return (
        <div className="space-y-6">
            <HanoiLevelSelector
                currentLevel={
                    gameState.diskCount
                }
                onSelectLevel={
                    setDiskCount
                }
            />

            <HanoiControls
                moves={gameState.moves}
                minimumMoves={minimumMoves}
                onReset={resetGame}
            />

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
            animate-bounce
          "
                >
                    🎉 Ügyes vagy! 🎉

                    <div className="mt-2 text-lg">
                        {gameState.moves === minimumMoves
                            ? "Tökéletes megoldás!"
                            : `${gameState.moves} lépésből oldottad meg`}
                    </div>
                </div>
            )}

            <div className="flex justify-center gap-2 sm:gap-8">
                {gameState.towers.map(
                    (tower, index) => (
                        <HanoiTower
                            key={index}
                            disks={tower}
                            isSelected={
                                gameState.selectedTower === index
                            }
                            onClick={() =>
                                selectTower(index)
                            }
                        />
                    )
                )}
            </div>
        </div>
    );
}