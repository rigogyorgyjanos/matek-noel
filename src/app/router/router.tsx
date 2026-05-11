import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import { HomePage } from "../../pages/home/HomePage";
import { HanoiPage } from "../../pages/hanoi/HanoiPage";
import { TurtlePage } from "../../pages/turtle/TurtlePage";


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
        ],
    },
]);