interface Props {
    onNumberPress: (value: string) => void;
    onDelete: () => void;
    onSubmit: () => void;
}

const buttons = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
];

export const ArithmeticKeyboard = ({
    onNumberPress,
    onDelete,
    onSubmit,
}: Props) => {
    return (
        <div className="grid w-full max-w-md grid-cols-3 gap-4">
            {buttons.map((button) => (
                <button
                    key={button}
                    type="button"
                    className="h-24 rounded-3xl bg-blue-500 text-5xl font-bold text-white active:scale-95"
                    onClick={() =>
                        onNumberPress(button)
                    }
                >
                    {button}
                </button>
            ))}

            <button
                type="button"
                className="h-24 rounded-3xl bg-red-500 text-2xl font-bold text-white active:scale-95"
                onClick={onDelete}
            >
                Törlés
            </button>

            <button
                type="button"
                className="col-span-2 h-24 rounded-3xl bg-green-500 text-4xl font-bold text-white active:scale-95"
                onClick={onSubmit}
            >
                OK
            </button>
        </div>
    );
};
