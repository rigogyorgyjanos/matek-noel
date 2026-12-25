import { Link } from "react-router-dom";

const items = [
    {
        path: "/notebook/szamolas",
        label: "Számolás",
        description: "Írd le és számold ki a füzetedben!",
        color: "bg-blue-600",
    },
    {
        path: "/notebook/tollbamondas",
        label: "Tollbamondás",
        description: "Olvasd el a történetet, és írd le a füzetedbe!",
        color: "bg-violet-600",
    },
    {
        path: "/notebook/ellenorzes",
        label: "Ellenőrzés anyának",
        description: "Az eddigi feladatok és a megoldásaik",
        color: "bg-slate-600",
    },
];

export function NotebookPage() {
    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Vedd elő a füzetedet!
            </h1>

            <div className="grid gap-6">
                {items.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center gap-2 rounded-3xl p-6 text-center text-white shadow-md transition hover:brightness-110 active:scale-95 ${item.color}`}
                    >
                        <span className="text-3xl font-bold">
                            {item.label}
                        </span>

                        <span className="text-xl">
                            {item.description}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
