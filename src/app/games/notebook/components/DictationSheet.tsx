import { useState } from "react";

import { ProgressBar } from "../../arithmetic/components/ProgressBar";
import { useHungarianSpeech } from "../hooks/useHungarianSpeech";
import type { NotebookSheet } from "../types/notebook.types";

const NORMAL_RATE = 0.8;
const SLOW_RATE = 0.5;

interface Props {
    sheet: NotebookSheet;
    onDone: () => void;
}

export function DictationSheet({ sheet, onDone }: Props) {
    const [index, setIndex] = useState(0);
    const [isTextVisible, setIsTextVisible] = useState(false);
    const { voiceStatus, speak, stop } = useHungarianSpeech();

    const sentence = sheet.lines[index].solution;
    const isLast = index === sheet.lines.length - 1;
    const hasVoice = voiceStatus !== "MISSING";

    const goTo = (nextIndex: number) => {
        stop();
        setIsTextVisible(false);
        setIndex(nextIndex);
    };

    return (
        <>
            <p className="text-center text-xl text-slate-600">
                Hallgasd meg a mondatot, és írd le a füzetedbe!
            </p>

            <ProgressBar
                progress={((index + 1) / sheet.lines.length) * 100}
            />

            <div className="space-y-6 rounded-3xl bg-white p-6 text-center shadow-md">
                <h2 className="text-3xl font-bold">
                    {index + 1}. mondat / {sheet.lines.length}
                </h2>

                {hasVoice ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                        <button
                            type="button"
                            className="h-24 rounded-3xl bg-blue-600 text-3xl font-bold text-white active:scale-95"
                            onClick={() =>
                                speak(sentence, NORMAL_RATE)
                            }
                        >
                            Felolvasás
                        </button>

                        <button
                            type="button"
                            className="h-24 rounded-3xl bg-violet-600 text-3xl font-bold text-white active:scale-95"
                            onClick={() => speak(sentence, SLOW_RATE)}
                        >
                            Lassabban
                        </button>
                    </div>
                ) : (
                    <p className="text-xl font-bold text-orange-700">
                        Ezen az eszközön nincs magyar felolvasó hang.
                        Kérj meg egy felnőttet, hogy olvassa fel a
                        mondatot!
                    </p>
                )}

                <button
                    type="button"
                    aria-expanded={isTextVisible}
                    className="rounded-xl px-4 py-3 text-lg text-slate-600 underline hover:bg-slate-100"
                    onClick={() => setIsTextVisible((prev) => !prev)}
                >
                    {isTextVisible
                        ? "Szöveg elrejtése"
                        : "Felnőtt olvassa fel: szöveg mutatása"}
                </button>

                {isTextVisible && (
                    <p className="text-2xl font-bold">{sentence}</p>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button
                    type="button"
                    disabled={index === 0}
                    className="h-20 rounded-3xl bg-slate-600 text-2xl font-bold text-white active:scale-95 disabled:opacity-40"
                    onClick={() => goTo(index - 1)}
                >
                    Előző
                </button>

                <button
                    type="button"
                    className="h-20 rounded-3xl bg-green-700 text-2xl font-bold text-white active:scale-95"
                    onClick={() =>
                        isLast ? onDone() : goTo(index + 1)
                    }
                >
                    {isLast ? "Kész vagyok" : "Következő"}
                </button>
            </div>
        </>
    );
}
