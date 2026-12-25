import { Link } from "react-router-dom";

import { WRITING_LEVELS } from "../../app/games/writing/constants/writing.constants";

export function WritingPage() {
    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Mit szeretnél leírni?
            </h1>

            <div className="grid gap-6">
                {WRITING_LEVELS.map((level) => (
                    <Link
                        key={level.slug}
                        to={`/writing/${level.slug}`}
                        className={`flex flex-col items-center gap-2 rounded-3xl p-6 text-center text-white shadow-md transition hover:brightness-110 active:scale-95 ${level.color}`}
                    >
                        <span className="text-3xl font-bold">
                            {level.label}
                        </span>

                        <span className="text-xl">
                            {level.example}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
