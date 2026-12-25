import type { ArithmeticTask } from "../types/arithmetic.types";

interface Props {
    task: ArithmeticTask;
    answer: string;
}

export const ArithmeticQuestion = ({
    task,
    answer,
}: Props) => {
    return (
        <div className="flex flex-col items-center justify-center gap-6">
            <div className="text-[88px] leading-none font-bold">
                {task.left}
            </div>

            <div className="text-[88px] leading-none font-bold">
                {task.operation} {task.right}
            </div>

            <div className="w-52 border-b-10 border-black" />

            <div className="min-h-25 text-[88px] leading-none font-bold">
                {answer || "?"}
            </div>
        </div>
    );
};