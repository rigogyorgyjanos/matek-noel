export type Disk = number;

export type Tower = Disk[];

export type Towers = Tower[];

export type SelectedTower = number | null;

export interface HanoiGameState {
    towers: Towers;
    selectedTower: SelectedTower;
    moves: number;
    diskCount: number;
    isWon: boolean;
}