import type { NotebookSheet } from "../types/notebook.types";

const STORAGE_KEY = "matek-noel:notebook-sheets";
const MAX_SHEETS = 30;

// Ha a böngésző nem enged menteni, legalább az oldal bezárásáig megmarad
let memorySheets: NotebookSheet[] = [];

export const loadSheets = (): NotebookSheet[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const parsed: unknown = stored ? JSON.parse(stored) : null;

        return Array.isArray(parsed)
            ? (parsed as NotebookSheet[])
            : memorySheets;
    } catch {
        return memorySheets;
    }
};

export const findSheet = (id?: string) =>
    loadSheets().find((sheet) => sheet.id === id);

export const saveSheet = (
    data: Pick<NotebookSheet, "kind" | "title" | "lines">,
): NotebookSheet => {
    const sheet: NotebookSheet = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
    };

    memorySheets = [sheet, ...loadSheets()].slice(0, MAX_SHEETS);

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(memorySheets),
        );
    } catch {
        // A memóriában lévő másolat ilyenkor is használható
    }

    return sheet;
};
