import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import { ArithmeticResult } from "../../arithmetic/components/ArithmeticResult";
import { ProgressBar } from "../../arithmetic/components/ProgressBar";
import type { WritingLevel } from "../constants/writing.constants";
import { findFirstWrongWord, splitWords } from "../logic/compareText";
import { pickTexts } from "../logic/pickTexts";

type Status = "TYPING" | "WRONG" | "CORRECT";

interface Props {
    level: WritingLevel;
}

export function WritingGame({ level }: Props) {
    const [texts, setTexts] = useState(() =>
        pickTexts(level.texts, level.questionCount),
    );
    const [index, setIndex] = useState(0);
    const [typed, setTyped] = useState("");
    const [status, setStatus] = useState<Status>("TYPING");
    const [wrongWord, setWrongWord] = useState(-1);
    const [hadMistake, setHadMistake] = useState(false);
    // Azok a szövegek érnek pontot, amelyek elsőre sikerültek
    const [score, setScore] = useState(0);

    const isFinished = index >= texts.length;

    const resetQuestion = () => {
        setTyped("");
        setStatus("TYPING");
        setWrongWord(-1);
        setHadMistake(false);
    };

    const restart = () => {
        setTexts(pickTexts(level.texts, level.questionCount));
        setIndex(0);
        setScore(0);
        resetQuestion();
    };

    const goToNext = () => {
        setIndex((prev) => prev + 1);
        resetQuestion();
    };

    const checkText = (event: FormEvent) => {
        event.preventDefault();

        if (typed.trim() === "" || status === "CORRECT") {
            return;
        }

        const wrongIndex = findFirstWrongWord(texts[index], typed);
        setWrongWord(wrongIndex);

        if (wrongIndex !== -1) {
            setStatus("WRONG");
            setHadMistake(true);
            return;
        }

        setStatus("CORRECT");

        if (!hadMistake) {
            setScore((prev) => prev + 1);
        }
    };

    const backLink = (
        <Link
            to="/writing"
            className="inline-block rounded-xl bg-white px-4 py-3 text-lg font-bold shadow-md hover:bg-blue-100"
        >
            ← Szintek
        </Link>
    );

    if (isFinished) {
        return (
            <div className="mx-auto max-w-4xl space-y-8">
                {backLink}

                <ArithmeticResult
                    score={score}
                    total={texts.length}
                    onRestart={restart}
                />
            </div>
        );
    }

    const words = splitWords(texts[index]);

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                {backLink}

                <h1 className="text-2xl font-bold">
                    {level.label}
                </h1>

                <div className="text-xl font-bold">
                    {index + 1}. feladat / {texts.length}
                </div>
            </div>

            <ProgressBar
                progress={((index + 1) / texts.length) * 100}
            />

            <div className="space-y-4 rounded-3xl bg-white p-6 text-center shadow-md">
                <p className="text-xl text-slate-600">
                    Másold le!
                </p>

                <p className="text-3xl leading-relaxed font-bold select-none sm:text-5xl sm:leading-relaxed">
                    {words.map((word, wordIndex) => (
                        <span key={wordIndex}>
                            {wordIndex > 0 && " "}
                            <span
                                className={
                                    wordIndex === wrongWord
                                        ? "rounded-xl bg-orange-200 px-2"
                                        : undefined
                                }
                            >
                                {word}
                            </span>
                        </span>
                    ))}
                </p>
            </div>

            <form className="space-y-4" onSubmit={checkText}>
                <input
                    key={index}
                    type="text"
                    aria-label="Írd ide a szöveget"
                    placeholder="Írd ide…"
                    className="w-full rounded-3xl border-4 border-blue-300 bg-white px-6 py-5 text-2xl font-bold outline-none focus:border-blue-600 sm:text-4xl"
                    value={typed}
                    readOnly={status === "CORRECT"}
                    autoFocus
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    onPaste={(event) => event.preventDefault()}
                    onDrop={(event) => event.preventDefault()}
                    onChange={(event) => {
                        setTyped(event.target.value);
                        setStatus("TYPING");
                        setWrongWord(-1);
                    }}
                />

                <p
                    role="status"
                    className={`min-h-9 text-center text-2xl font-bold ${status === "CORRECT" ? "text-green-700" : "text-orange-700"}`}
                >
                    {status === "CORRECT" && "Ügyes vagy!"}
                    {status === "WRONG" &&
                        (wrongWord < words.length
                            ? "Majdnem! Nézd meg a kiemelt szót, és javítsd ki!"
                            : "Majdnem! A végére több szót írtál.")}
                </p>

                {status === "CORRECT" ? (
                    <button
                        key="next"
                        type="button"
                        autoFocus
                        className="h-20 w-full rounded-3xl bg-green-700 text-3xl font-bold text-white active:scale-95"
                        onClick={goToNext}
                    >
                        Tovább
                    </button>
                ) : (
                    <button
                        key="check"
                        type="submit"
                        className="h-20 w-full rounded-3xl bg-blue-600 text-3xl font-bold text-white active:scale-95"
                    >
                        Kész vagyok
                    </button>
                )}
            </form>
        </div>
    );
}
