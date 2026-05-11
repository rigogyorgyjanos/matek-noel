export type Direction =
    | "up"
    | "right"
    | "down"
    | "left";

export type TurtleLevel =
    | 1
    | 2
    | 3;

export interface Position {
    x: number;
    y: number;
}

export interface TurtleGameState {
    turtlePosition: Position;

    turtleDirection: Direction;

    targetPosition: Position;

    walkableTiles: Position[];

    blockedTiles: Position[];

    level: TurtleLevel;

    gridSize: number;

    moves: number;

    isWon: boolean;

    errorMessage: string | null;
}