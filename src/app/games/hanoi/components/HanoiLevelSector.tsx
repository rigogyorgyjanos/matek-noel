interface HanoiLevelSelectorProps {
    currentLevel: number;
    onSelectLevel: (
        level: number
    ) => void;
}

const levels = [3, 4, 5, 6];

export function HanoiLevelSelector({
    currentLevel,
    onSelectLevel,
}: HanoiLevelSelectorProps) {
    return (
        <div className="flex justify-center gap-3">
            {levels.map((level) => (
                <button
                    key={level}
                    onClick={() =>
                        onSelectLevel(level)
                    }
                    className={`
            min-h-14
            min-w-14
            rounded-2xl
            px-5
            text-xl
            font-bold
            transition-all

            ${currentLevel === level
                            ? "bg-blue-500 text-white shadow-lg"
                            : "bg-white shadow"
                        }
          `}
                >
                    {level}
                </button>
            ))}
        </div>
    );
}