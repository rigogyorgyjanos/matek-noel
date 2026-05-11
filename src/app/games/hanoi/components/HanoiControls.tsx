interface HanoiControlsProps {
    moves: number;
    minimumMoves: number;
    onReset: () => void;
}

export function HanoiControls({
    moves,
    minimumMoves,
    onReset,
}: HanoiControlsProps) {
    return (
        <div
            className="
        flex
        flex-col
        gap-4
        rounded-3xl
        bg-white
        p-4
        shadow-md

        sm:flex-row
        sm:items-center
        sm:justify-between
      "
        >
            <div className="space-y-1">
                <div className="text-2xl font-bold">
                    Lépések: {moves}
                </div>

                <div className="text-slate-600">
                    Minimum: {minimumMoves}
                </div>
            </div>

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
          transition-all
          duration-200
          hover:scale-105
          active:scale-95
        "
            >
                Újrakezdés
            </button>
        </div>
    );
}