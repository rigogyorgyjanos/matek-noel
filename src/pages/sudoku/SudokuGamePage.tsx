import { Navigate, useParams } from "react-router-dom";

import { SudokuGame } from "../../app/games/sudoku/components/SudokuGame";
import { findSudokuLevel } from "../../app/games/sudoku/constants/sudoku.constants";

export function SudokuGamePage() {
    const params = useParams();
    const level = findSudokuLevel(params.level);

    if (!level) {
        return <Navigate to="/games/sudoku" replace />;
    }

    return <SudokuGame key={level.slug} level={level} />;
}
