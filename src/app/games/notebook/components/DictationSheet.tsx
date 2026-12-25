import type { NotebookSheet } from "../types/notebook.types";

interface Props {
    sheet: NotebookSheet;
    onDone: () => void;
}

export function DictationSheet({ sheet, onDone }: Props) {
    return (
        <>
            <p className="text-center text-xl text-slate-600">
                Olvasd el a történetet, és írd le a füzetedbe!
            </p>

            <div className="space-y-3 rounded-3xl bg-white p-6 text-2xl leading-relaxed font-bold shadow-md sm:p-8 sm:text-4xl sm:leading-relaxed">
                {sheet.lines.map((line, index) => (
                    <p key={index}>{line.solution}</p>
                ))}
            </div>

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
