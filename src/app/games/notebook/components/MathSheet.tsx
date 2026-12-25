import type { NotebookSheet } from "../types/notebook.types";

interface Props {
    sheet: NotebookSheet;
    onDone: () => void;
}

export function MathSheet({ sheet, onDone }: Props) {
    return (
        <>
            <p className="text-center text-xl text-slate-600">
                Írd le a feladatokat a füzetedbe, és számold ki őket!
            </p>

            <ol className="grid gap-x-10 gap-y-4 rounded-3xl bg-white p-6 shadow-md sm:grid-cols-2">
                {sheet.lines.map((line, index) => (
                    <li
                        key={line.question}
                        className="flex items-baseline gap-4 text-3xl font-bold sm:text-4xl"
                    >
                        <span className="w-10 text-right text-xl text-slate-500">
                            {index + 1}.
                        </span>
                        {line.question}
                    </li>
                ))}
            </ol>

            <button
                type="button"
                className="h-20 w-full rounded-3xl bg-green-700 text-3xl font-bold text-white active:scale-95"
                onClick={onDone}
            >
                Kész vagyok
            </button>
        </>
    );
}
