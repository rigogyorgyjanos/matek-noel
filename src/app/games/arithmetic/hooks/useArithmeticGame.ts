import { useCallback, useMemo, useState } from "react";

import {
    generateNextTask,
    generateTask,
} from "../logic/generateTask";

import type {
    ArithmeticSettings,
    ArithmeticTask,
} from "../types/arithmetic.types";

interface UseArithmeticGameReturn {
    task: ArithmeticTask;
    answer: string;
    score: number;
    currentQuestion: number;
    progress: number;
    isFinished: boolean;
    setAnswer: React.Dispatch<
        React.SetStateAction<string>
    >;
    submitAnswer: () => void;
    restartGame: () => void;
}

export const useArithmeticGame = (
    settings: ArithmeticSettings,
): UseArithmeticGameReturn => {
    const [task, setTask] =
        useState<ArithmeticTask>(() =>
            generateTask(settings),
        );

    const [answer, setAnswer] = useState("");

    const [score, setScore] = useState(0);

    const [currentQuestion, setCurrentQuestion] =
        useState(1);

    const [isFinished, setIsFinished] =
        useState(false);

    const progress = useMemo(() => {
        return (
            (currentQuestion /
                settings.questionCount) *
            100
        );
    }, [currentQuestion, settings.questionCount]);

    const restartGame = useCallback(() => {
        setTask(generateTask(settings));
        setAnswer("");
        setScore(0);
        setCurrentQuestion(1);
        setIsFinished(false);
    }, [settings]);

    const submitAnswer = useCallback(() => {
        const numericAnswer = Number(answer);

        if (numericAnswer === task.answer) {
            setScore((prev) => prev + 1);
        }

        const isLastQuestion =
            currentQuestion >=
            settings.questionCount;

        if (isLastQuestion) {
            setIsFinished(true);
            return;
        }

        setCurrentQuestion((prev) => prev + 1);

        setTask(generateNextTask(settings, task));

        setAnswer("");
    }, [
        answer,
        currentQuestion,
        settings,
        task,
    ]);

    return {
        task,
        answer,
        score,
        currentQuestion,
        progress,
        isFinished,
        setAnswer,
        submitAnswer,
        restartGame,
    };
};
