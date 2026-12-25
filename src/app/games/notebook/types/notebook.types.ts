export type SheetKind = "MATH" | "DICTATION";

export interface SheetLine {
    // Amit a gyerek lát. Tollbamondásnál üres, mert azt csak hallja.
    question: string;
    // Amit az ellenőrzésnél a felnőtt lát
    solution: string;
}

export interface NotebookSheet {
    id: string;
    kind: SheetKind;
    title: string;
    createdAt: number;
    lines: SheetLine[];
}
