import { Link } from "react-router-dom";

const games = [
    {
        path: "/games/hanoi",
        label: "Hanoi torony",
        description: "Rakd át a korongokat a másik oldalra!",
        color: "bg-blue-600",
    },
    {
        path: "/games/turtle",
        label: "Kódold a teknőst",
        description: "Vezesd célba a teknőst!",
        color: "bg-emerald-700",
    },
    {
        path: "/games/sudoku",
        label: "Sudoku",
        description: "Minden szám csak egyszer szerepelhet!",
        color: "bg-violet-600",
    },
];

export function GamesPage() {
    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Mivel szeretnél játszani?
            </h1>

            <div className="grid gap-6">
                {games.map((game) => (
                    <Link
                        key={game.path}
                        to={game.path}
                        className={`flex flex-col items-center gap-2 rounded-3xl p-6 text-center text-white shadow-md transition hover:brightness-110 active:scale-95 ${game.color}`}
                    >
                        <span className="text-3xl font-bold">
                            {game.label}
                        </span>

                        <span className="text-xl">
                            {game.description}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
