import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import { HomePage } from "../../pages/home/HomePage";
import { GamesPage } from "../../pages/games/GamesPage";
import { SudokuPage } from "../../pages/sudoku/SudokuPage";
import { SudokuGamePage } from "../../pages/sudoku/SudokuGamePage";
import { HanoiPage } from "../../pages/hanoi/HanoiPage";
import { TurtlePage } from "../../pages/turtle/TurtlePage";
import { ArithmeticPage } from "../../pages/arithmetic/AritmeticPage";
import { PracticePage } from "../../pages/practice/PracticePage";
import { PracticeRangePage } from "../../pages/practice/PracticeRangePage";
import { PracticeGamePage } from "../../pages/practice/PracticeGamePage";
import { WritingPage } from "../../pages/writing/WritingPage";
import { WritingGamePage } from "../../pages/writing/WritingGamePage";
import { NotebookPage } from "../../pages/notebook/NotebookPage";
import { NotebookMathPage } from "../../pages/notebook/NotebookMathPage";
import { NotebookDictationPage } from "../../pages/notebook/NotebookDictationPage";
import { NotebookSheetPage } from "../../pages/notebook/NotebookSheetPage";
import { NotebookCheckPage } from "../../pages/notebook/NotebookCheckPage";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "games",
                element: <GamesPage />,
            },
            {
                path: "games/sudoku",
                element: <SudokuPage />,
            },
            {
                path: "games/sudoku/:level",
                element: <SudokuGamePage />,
            },
            {
                path: "games/hanoi",
                element: <HanoiPage />,
            },
            {
                path: "games/turtle",
                element: <TurtlePage />,
            },
            {
                path: "games/arithmetic",
                element: <ArithmeticPage />,

            },
            {
                path: "practice",
                element: <PracticePage />,
            },
            {
                path: "practice/:operation",
                element: <PracticeRangePage />,
            },
            {
                path: "practice/:operation/:max",
                element: <PracticeGamePage />,
            },
            {
                path: "writing",
                element: <WritingPage />,
            },
            {
                path: "writing/:level",
                element: <WritingGamePage />,
            },
            {
                path: "notebook",
                element: <NotebookPage />,
            },
            {
                path: "notebook/szamolas",
                element: <NotebookMathPage />,
            },
            {
                path: "notebook/tollbamondas",
                element: <NotebookDictationPage />,
            },
            {
                path: "notebook/feladat/:id",
                element: <NotebookSheetPage />,
            },
            {
                path: "notebook/ellenorzes",
                element: <NotebookCheckPage />,
            },
        ],
    },
]);