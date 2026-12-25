import { Link } from "react-router-dom";

import { PRACTICE_OPERATIONS } from "../../app/games/practice/constants/practice.constants";

export function PracticePage() {
    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Mit szeretnél gyakorolni?
            </h1>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {PRACTICE_OPERATIONS.map((operation) => (
                    <Link
                        key={operation.slug}
                        to={`/practice/${operation.slug}`}
                        className={`flex flex-col items-center gap-2 rounded-3xl p-6 text-white shadow-md transition hover:brightness-110 active:scale-95 ${operation.color}`}
                    >
                        <span
                            aria-hidden="true"
                            className="text-7xl leading-none font-bold"
                        >
                            {operation.symbol}
                        </span>

                        <span className="text-3xl font-bold">
                            {operation.label}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
