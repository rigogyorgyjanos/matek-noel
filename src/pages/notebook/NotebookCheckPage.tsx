import { useState } from "react";

import { BackLink } from "../../app/games/notebook/components/BackLink";
import { loadSheets } from "../../app/games/notebook/logic/sheetStorage";

const dateFormat = new Intl.DateTimeFormat("hu-HU", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
});

export function NotebookCheckPage() {
    const [sheets] = useState(loadSheets);

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <BackLink to="/notebook" label="Füzetbe írás" />

            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Ellenőrzés anyának
            </h1>

            <p className="text-center text-lg text-slate-600">
                {sheets.length > 0
                    ? "Koppints egy feladatsorra, és hasonlítsd össze a füzettel! A legfrissebb van legfelül."
                    : "Még nincs elmentett feladat."}
            </p>

            {sheets.map((sheet) => (
                <details
                    key={sheet.id}
                    className="rounded-3xl bg-white p-6 shadow-md"
                >
                    <summary className="cursor-pointer text-xl font-bold">
                        {sheet.title}

                        <span className="block text-base font-normal text-slate-600">
                            {dateFormat.format(sheet.createdAt)}
                        </span>
                    </summary>

                    <ol className="mt-4 list-decimal space-y-2 pl-10 text-2xl">
                        {sheet.lines.map((line, index) => (
                            <li key={index}>{line.solution}</li>
                        ))}
                    </ol>
                </details>
            ))}
        </div>
    );
}
