import { useState } from "react";

import { createInitialState } from "../logic/createInitialState";

import { rotateLeft } from "../logic/rotateLeft";
import { rotateRight } from "../logic/rotateRight";

import { checkWin } from "../logic/checkWin";

import { getNextPosition } from "../logic/getNextPosition";
import { isPathTile } from "../utils/isPathTile";
import { isWalkableTile } from "../utils/isWalkableTile";



export function useTurtleGame() {
    const [gameState, setGameState] =
        useState(
            createInitialState({
                level: 1,
            })
        );
    function turnLeft() {
        setGameState((previous) => ({
            ...previous,

            turtleDirection: rotateLeft(
                previous.turtleDirection
            ),

            moves: previous.moves + 1,
        }));
    }

    function turnRight() {
        setGameState((previous) => ({
            ...previous,

            turtleDirection: rotateRight(
                previous.turtleDirection
            ),

            moves: previous.moves + 1,
        }));
    }

    function clearError() {
        setTimeout(() => {
            setGameState((previous) => ({
                ...previous,
                errorMessage: null,
            }));
        }, 1500);
    }

    function forward() {
        setGameState((previous) => {
            const nextPosition =
                getNextPosition({
                    position:
                        previous.turtlePosition,

                    direction:
                        previous.turtleDirection,
                });

            const canMove =
                isWalkableTile(
                    nextPosition,
                    previous.walkableTiles
                );

            if (!canMove) {
                clearError();

                return {
                    ...previous,

                    errorMessage:
                        "❌ Erre nincs út!",
                };
            }

            return {
                ...previous,

                turtlePosition: nextPosition,

                moves: previous.moves + 1,

                errorMessage: null,

                isWon: checkWin(
                    nextPosition,
                    previous.targetPosition
                ),
            };
        });
    }

    function resetGame() {
        setGameState(
            createInitialState({
                level:
                    gameState.level,
            })
        );
    }

    function changeLevel(
        level: 1 | 2 | 3
    ) {
        setGameState(
            createInitialState({
                level,
            })
        );
    }

    return {
        gameState,

        turnLeft,
        turnRight,
        forward,

        resetGame,
        changeLevel,
    };
}