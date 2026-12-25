import type {
    ArithmeticSettings,
    Operation,
} from "../types/arithmetic.types";

interface Props {
    settings: ArithmeticSettings;
    onChange: (
        settings: ArithmeticSettings,
    ) => void;
    onStart: () => void;
}

const questionOptions = [5, 10, 20];
const maxOptions = [5, 10, 20, 50];

export const ArithmeticSettingsForm = ({
    settings,
    onChange,
    onStart,
}: Props) => {
    const toggleOperation = (
        operation: Operation,
    ) => {
        const exists =
            settings.operations.includes(operation);

        if (exists) {
            const filtered =
                settings.operations.filter(
                    (item) => item !== operation,
                );

            if (filtered.length === 0) {
                return;
            }

            onChange({
                ...settings,
                operations: filtered,
            });

            return;
        }

        onChange({
            ...settings,
            operations: [
                ...settings.operations,
                operation,
            ],
        });
    };

    return (
        <div className="flex flex-col gap-8 rounded-3xl bg-white p-6 shadow-lg">
            <h1 className="text-center text-4xl font-bold">
                Matek gyakorlás
            </h1>

            <div className="flex flex-col gap-3">
                <label className="text-2xl font-bold">
                    Maximum szám
                </label>

                <select
                    className="h-16 rounded-2xl border border-gray-300 px-4 text-2xl"
                    value={settings.max}
                    onChange={(e) =>
                        onChange({
                            ...settings,
                            max: Number(e.target.value),
                        })
                    }
                >
                    {maxOptions.map((value) => (
                        <option key={value} value={value}>
                            0 - {value}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-3">
                <label className="text-2xl font-bold">
                    Kérdések száma
                </label>

                <select
                    className="h-16 rounded-2xl border border-gray-300 px-4 text-2xl"
                    value={settings.questionCount}
                    onChange={(e) =>
                        onChange({
                            ...settings,
                            questionCount: Number(
                                e.target.value,
                            ),
                        })
                    }
                >
                    {questionOptions.map((value) => (
                        <option key={value} value={value}>
                            {value} kérdés
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-4">
                <label className="text-2xl font-bold">
                    Műveletek
                </label>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        className={`h-20 rounded-3xl text-5xl font-bold transition active:scale-95 ${settings.operations.includes("+")
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-black"
                            }`}
                        onClick={() =>
                            toggleOperation("+")
                        }
                    >
                        +
                    </button>

                    <button
                        type="button"
                        className={`h-20 rounded-3xl text-5xl font-bold transition active:scale-95 ${settings.operations.includes("-")
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-black"
                            }`}
                        onClick={() =>
                            toggleOperation("-")
                        }
                    >
                        -
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-gray-100 p-4">
                <label className="text-xl font-bold">
                    Negatív eredmény
                </label>

                <input
                    type="checkbox"
                    checked={settings.allowNegative}
                    onChange={(e) =>
                        onChange({
                            ...settings,
                            allowNegative:
                                e.target.checked,
                        })
                    }
                    className="h-8 w-8"
                />
            </div>

            <button
                type="button"
                className="h-20 rounded-3xl bg-green-500 text-3xl font-bold text-white transition active:scale-95"
                onClick={onStart}
            >
                Játék indítása
            </button>
        </div>
    );
};
