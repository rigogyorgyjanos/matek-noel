import { Link } from "react-router-dom";

interface Props {
    to: string;
    label: string;
}

export function BackLink({ to, label }: Props) {
    return (
        <Link
            to={to}
            className="inline-block rounded-xl bg-white px-4 py-3 text-lg font-bold shadow-md hover:bg-blue-100"
        >
            ← {label}
        </Link>
    );
}
