import { useState } from "react";

import { createInitialState } from "../logic/createInitialState";
import { moveDisk } from "../logic/moveDisk";
import { checkWin } from "../logic/checkWin";
import { canMoveDisk } from "../logic/canMoveDisk";

import {
  DEFAULT_DISK_COUNT,
  MIN_DISKS,
  MAX_DISKS,
} from "../constants/game.contants";

export function useHanoiGame() {
  const [gameState, setGameState] = useState(
    createInitialState(DEFAULT_DISK_COUNT)
  );

  function selectTower(towerIndex: number) {
    setGameState((previous) => {
      if (previous.selectedTower === null) {
        return {
          ...previous,
          selectedTower: towerIndex,
        };
      }

      const canMove = canMoveDisk(
        previous.towers,
        previous.selectedTower,
        towerIndex
      );

      if (!canMove) {
        return {
          ...previous,
          selectedTower: null,
        };
      }

      const updatedTowers = moveDisk(
        previous.towers,
        previous.selectedTower,
        towerIndex
      );

      return {
        ...previous,
        towers: updatedTowers,
        selectedTower: null,
        moves: previous.moves + 1,
        isWon: checkWin(
          updatedTowers,
          previous.diskCount
        ),
      };
    });
  }

  function resetGame() {
    setGameState(
      createInitialState(gameState.diskCount)
    );
  }

  function setDiskCount(
    diskCount: number
  ) {
    if (
      diskCount < MIN_DISKS ||
      diskCount > MAX_DISKS
    ) {
      return;
    }

    setGameState(
      createInitialState(diskCount)
    );
  }

  return {
    gameState,
    selectTower,
    resetGame,
    setDiskCount,
  };
}