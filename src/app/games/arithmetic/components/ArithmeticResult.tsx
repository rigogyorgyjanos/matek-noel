interface Props {
    score: number;
    total: number;
    onRestart: () => void;
}

export const ArithmeticResult = ({
    score,
    total,
    onRestart,
}: Props) => {
    return (
        <div className="flex flex-col items-center gap-8 text-center">
            <h1 className="text-5xl font-bold">
                Ügyes voltál!
            </h1>

            <div className="text-8xl font-bold">
                {score} / {total}
            </div>

            <button
                type="button"
                className="h-20 rounded-3xl bg-blue-500 px-10 text-3xl font-bold text-white active:scale-95"
                onClick={onRestart}
            >
                Új játék
            </button>
        </div>
    );
};