import { useState } from "react";

import type {
    ArithmeticSettings,
    GamePhase,
} from "../../app/games/arithmetic/types/arithmetic.types";

import { DEFAULT_SETTINGS } from "../../app/games/arithmetic/constants/defaults";
import { useArithmeticGame } from "../../app/games/arithmetic/hooks/useArithmeticGame";
import { ArithmeticResult } from "../../app/games/arithmetic/components/ArithmeticResult";
import { ArithmeticSettingsForm } from "../../app/games/arithmetic/components/ArithmeticSettingsForm";
import { ProgressBar } from "../../app/games/arithmetic/components/ProgressBar";
import { ArithmeticQuestion } from "../../app/games/arithmetic/components/ArithmeticQuestion";
import { ArithmeticKeyboard } from "../../app/games/arithmetic/components/ArithmeticKeyboard";

export const ArithmeticPage = () => {
    const [phase, setPhase] =
        useState<GamePhase>("SETTINGS");

    const [settings, setSettings] =
        useState<ArithmeticSettings>(
            DEFAULT_SETTINGS,
        );

    const {
        task,
        answer,
        score,
        progress,
        isFinished,
        setAnswer,
        submitAnswer,
        restartGame,
    } = useArithmeticGame(settings);

    if (
        phase === "PLAYING" &&
        isFinished
    ) {
        return (
            <div className="flex min-h-screen items-center justify-center p-6">
                <ArithmeticResult
                    score={score}
                    total={settings.questionCount}
                    onRestart={() => {
                        restartGame();
                        setPhase("SETTINGS");
                    }}
                />
            </div>
        );
    }

    if (phase === "SETTINGS") {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
                <div className="w-full max-w-md">
                    <ArithmeticSettingsForm
                        settings={settings}
                        onChange={setSettings}
                        onStart={() => {
                            restartGame();
                            setPhase("PLAYING");
                        }}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col gap-6 bg-slate-100 p-6">
            <ProgressBar progress={progress} />

            <div className="flex items-center justify-between text-xl font-bold">
                <div>Pontszám: {score}</div>
            </div>

            <div className="flex flex-1 items-center justify-center">
                <ArithmeticQuestion
                    task={task}
                    answer={answer}
                />
            </div>

            <div className="flex justify-center">
                <ArithmeticKeyboard
                    onNumberPress={(value) => {
                        setAnswer(
                            (prev) => prev + value,
                        );
                    }}
                    onDelete={() => {
                        setAnswer((prev) =>
                            prev.slice(0, -1),
                        );
                    }}
                    onSubmit={submitAnswer}
                />
            </div>
        </div>
    );
};
