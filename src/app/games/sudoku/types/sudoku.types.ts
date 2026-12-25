export interface SudokuLevel {
    slug: string;
    label: string;
    description: string;
    color: string;
    size: number;
    boxRows: number;
    boxCols: number;
    // Ennyi szám látszik induláskor (legalább)
    clues: number;
}

// A tábla soronként egymás után, a 0 az üres mező
export type SudokuValues = number[];
