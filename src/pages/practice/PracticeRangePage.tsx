import { Link, Navigate, useParams } from "react-router-dom";

import {
    PRACTICE_RANGES,
    findPracticeOperation,
} from "../../app/games/practice/constants/practice.constants";

export function PracticeRangePage() {
    const params = useParams();
    const operation = findPracticeOperation(params.operation);

    if (!operation) {
        return <Navigate to="/practice" replace />;
    }

    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <Link
                to="/practice"
                className="inline-block rounded-xl bg-white px-4 py-3 text-lg font-bold shadow-md hover:bg-blue-100"
            >
                ← Műveletek
            </Link>

            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                {operation.label}: meddig számoljunk?
            </h1>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {PRACTICE_RANGES.map((max) => (
                    <Link
                        key={max}
                        to={`/practice/${operation.slug}/${max}`}
                        className={`rounded-3xl py-6 text-center text-3xl font-bold text-white shadow-md transition hover:brightness-110 active:scale-95 ${operation.color}`}
                    >
                        1 - {max}
                    </Link>
                ))}
            </div>
        </div>
    );
}
