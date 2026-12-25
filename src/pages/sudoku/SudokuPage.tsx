import { Link } from "react-router-dom";

import { SUDOKU_LEVELS } from "../../app/games/sudoku/constants/sudoku.constants";
import { BackLink } from "../../app/shared/components/BackLink";

export function SudokuPage() {
    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <BackLink to="/games" label="Játékok" />

            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Sudoku
            </h1>

            <div className="space-y-2 rounded-3xl bg-white p-6 text-lg shadow-md">
                <p className="text-xl font-bold">
                    Töltsd ki az üres mezőket számokkal!
                </p>
                <p>1) Egy sorban minden szám csak egyszer szerepelhet.</p>
                <p>
                    2) Egy oszlopban is minden szám csak egyszer
                    szerepelhet.
                </p>
                <p>
                    3) A vastag vonallal körülvett részekben is minden
                    szám csak egyszer szerepelhet.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                {SUDOKU_LEVELS.map((level) => (
                    <Link
                        key={level.slug}
                        to={`/games/sudoku/${level.slug}`}
                        className={`rounded-3xl p-6 text-center text-white shadow-md transition hover:brightness-110 active:scale-95 ${level.color}`}
                    >
                        <span className="block text-3xl font-bold">
                            {level.label}
                        </span>

                        <span className="text-lg">
                            {level.description}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
