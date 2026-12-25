import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import { BackLink } from "../../app/games/notebook/components/BackLink";
import { DictationSheet } from "../../app/games/notebook/components/DictationSheet";
import { MathSheet } from "../../app/games/notebook/components/MathSheet";
import { findSheet } from "../../app/games/notebook/logic/sheetStorage";

export function NotebookSheetPage() {
    const { id } = useParams();
    const [sheet] = useState(() => findSheet(id));
    const [isDone, setIsDone] = useState(false);

    if (!sheet) {
        return <Navigate to="/notebook" replace />;
    }

    if (isDone) {
        return (
            <div className="mx-auto max-w-3xl space-y-8 text-center">
                <h1 className="text-5xl font-bold">Ügyes voltál!</h1>

                <p className="text-2xl">
                    Mutasd meg a füzetedet anyának!
                </p>

                <div className="grid gap-4">
                    <Link
                        to="/notebook/ellenorzes"
                        className="rounded-3xl bg-slate-600 p-6 text-2xl font-bold text-white active:scale-95"
                    >
                        Ellenőrzés anyának
                    </Link>

                    <Link
                        to="/notebook"
                        className="rounded-3xl bg-blue-600 p-6 text-2xl font-bold text-white active:scale-95"
                    >
                        Új feladat
                    </Link>
                </div>
            </div>
        );
    }

    const Sheet = sheet.kind === "MATH" ? MathSheet : DictationSheet;

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <BackLink to="/notebook" label="Füzetbe írás" />

            <h1 className="text-center text-3xl font-bold">
                {sheet.title}
            </h1>

            <Sheet sheet={sheet} onDone={() => setIsDone(true)} />
        </div>
    );
}
