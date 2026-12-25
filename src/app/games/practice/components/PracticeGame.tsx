import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { ArithmeticKeyboard } from "../../arithmetic/components/ArithmeticKeyboard";
import { ArithmeticResult } from "../../arithmetic/components/ArithmeticResult";
import { ProgressBar } from "../../arithmetic/components/ProgressBar";
import { useArithmeticGame } from "../../arithmetic/hooks/useArithmeticGame";
import type { ArithmeticSettings } from "../../arithmetic/types/arithmetic.types";
import {
    PRACTICE_QUESTION_COUNT,
    type PracticeOperation,
} from "../constants/practice.constants";

const MAX_ANSWER_LENGTH = 3;

interface Props {
    operation: PracticeOperation;
    max: number;
}

export function PracticeGame({ operation, max }: Props) {
    const [settings] = useState<ArithmeticSettings>(() => ({
        min: 1,
        max,
        operations: [operation.symbol],
        questionCount: PRACTICE_QUESTION_COUNT,
        allowNegative: false,
    }));

    const {
        task,
        answer,
        score,
        currentQuestion,
        progress,
        isFinished,
        setAnswer,
        submitAnswer,
        restartGame,
    } = useArithmeticGame(settings);

    // Válasz után megmutatjuk, jó volt-e, és csak utána lépünk tovább
    const [isChecked, setIsChecked] = useState(false);
    const isCorrect = Number(answer) === task.answer;

    const addDigit = (digit: string) => {
        setAnswer((prev) =>
            prev.length < MAX_ANSWER_LENGTH ? prev + digit : prev,
        );
    };

    const deleteDigit = () => {
        setAnswer((prev) => prev.slice(0, -1));
    };

    const checkAnswer = () => {
        if (answer !== "") {
            setIsChecked(true);
        }
    };

    const goToNext = () => {
        setIsChecked(false);
        submitAnswer();
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const isLink =
                event.target instanceof HTMLElement &&
                event.target.closest("a") !== null;

            if (
                isFinished ||
                isLink ||
                event.repeat ||
                event.ctrlKey ||
                event.metaKey ||
                event.altKey
            ) {
                return;
            }

            if (event.key === "Enter") {
                // Ne kattintson rá a fókuszban lévő gombra is
                event.preventDefault();

                if (isChecked) {
                    goToNext();
                } else {
                    checkAnswer();
                }
            } else if (!isChecked && /^[0-9]$/.test(event.key)) {
                addDigit(event.key);
            } else if (!isChecked && event.key === "Backspace") {
                deleteDigit();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () =>
            window.removeEventListener("keydown", handleKeyDown);
    });

    const backLink = (
        <Link
            to={`/practice/${operation.slug}`}
            className="inline-block rounded-xl bg-white px-4 py-3 text-lg font-bold shadow-md hover:bg-blue-100"
        >
            ← Számkörök
        </Link>
    );

    if (isFinished) {
        return (
            <div className="mx-auto max-w-5xl space-y-8">
                {backLink}

                <ArithmeticResult
                    score={score}
                    total={settings.questionCount}
                    onRestart={restartGame}
                />
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                {backLink}

                <h1 className="text-2xl font-bold">
                    {operation.label} 1 - {max}
                </h1>

                <div className="text-xl font-bold">
                    {currentQuestion}. feladat /{" "}
                    {settings.questionCount}
                </div>
            </div>

            <ProgressBar progress={progress} />

            <div className="grid items-center gap-8 lg:grid-cols-2">
                <div className="text-center text-5xl font-bold whitespace-nowrap sm:text-7xl">
                    {task.left} {task.operation} {task.right} ={" "}
                    <span className="text-blue-600">
                        {answer || "?"}
                    </span>
                </div>

                <div className="flex justify-center">
                    {isChecked ? (
                        <div className="flex w-full max-w-md flex-col gap-6 rounded-3xl bg-white p-8 text-center shadow-md">
                            <div role="status" className="space-y-4">
                                <p
                                    className={`text-4xl font-bold ${isCorrect ? "text-green-700" : "text-orange-700"}`}
                                >
                                    {isCorrect
                                        ? "Ügyes vagy!"
                                        : "Majdnem!"}
                                </p>

                                {!isCorrect && (
                                    <p className="text-3xl font-bold">
                                        {task.left} {task.operation}{" "}
                                        {task.right} = {task.answer}
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                className="h-20 rounded-3xl bg-green-700 text-3xl font-bold text-white active:scale-95"
                                onClick={goToNext}
                            >
                                Tovább
                            </button>
                        </div>
                    ) : (
                        <ArithmeticKeyboard
                            onNumberPress={addDigit}
                            onDelete={deleteDigit}
                            onSubmit={checkAnswer}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
