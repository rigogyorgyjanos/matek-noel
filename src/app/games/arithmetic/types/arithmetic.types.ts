export type Operation = "+" | "-" | "·" | ":";

export type GamePhase =
    | "SETTINGS"
    | "PLAYING"
    | "RESULT";

export interface ArithmeticTask {
    id: string;
    left: number;
    right: number;
    operation: Operation;
    answer: number;
}

export interface ArithmeticSettings {
    min: number;
    max: number;
    operations: Operation[];
    questionCount: number;
    allowNegative: boolean;
}