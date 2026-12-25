import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import { HomePage } from "../../pages/home/HomePage";
import { HanoiPage } from "../../pages/hanoi/HanoiPage";
import { TurtlePage } from "../../pages/turtle/TurtlePage";
import { ArithmeticPage } from "../../pages/arithmetic/AritmeticPage";
import { PracticePage } from "../../pages/practice/PracticePage";
import { PracticeRangePage } from "../../pages/practice/PracticeRangePage";
import { PracticeGamePage } from "../../pages/practice/PracticeGamePage";
import { WritingPage } from "../../pages/writing/WritingPage";
import { WritingGamePage } from "../../pages/writing/WritingGamePage";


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
        ],
    },
]);