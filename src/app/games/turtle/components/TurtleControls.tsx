interface TurtleControlsProps {
    onTurnLeft: () => void;

    onTurnRight: () => void;

    onForward: () => void;

    onReset: () => void;
}

export function TurtleControls({
    onTurnLeft,
    onTurnRight,
    onForward,
    onReset,
}: TurtleControlsProps) {
    return (
        <div className="space-y-4">
            <div className="flex justify-center gap-3">
                <button
                    onClick={onTurnLeft}
                    className="
            rounded-2xl
            bg-yellow-400
            px-5
            py-4
            text-2xl
            shadow-lg
          "
                >
                    ↩️
                </button>

                <button
                    onClick={onTurnRight}
                    className="
            rounded-2xl
            bg-yellow-400
            px-5
            py-4
            text-2xl
            shadow-lg
          "
                >
                    ↪️
                </button>
            </div>

            <div className="flex justify-center">
                <button
                    onClick={onForward}
                    className="
            rounded-2xl
            bg-green-500
            px-8
            py-4
            text-xl
            font-bold
            text-white
            shadow-lg
          "
                >
                    ⬆️ Előre
                </button>
            </div>

            <div className="flex justify-center">
                <button
                    onClick={onReset}
                    className="
            rounded-2xl
            bg-blue-500
            px-6
            py-3
            text-lg
            font-bold
            text-white
            shadow-lg
          "
                >
                    Új pálya
                </button>
            </div>
        </div>
    );
}