import { Link } from "react-router-dom";

const menuItems = [
    {
        label: "Hanoi torony",
        path: "/games/hanoi",
    },
    {
        label: "Kódold a teknőst",
        path: "/games/turtle",
    },
    {
        label: "Számolás gyakorlása",
        path: "/practice",
    },
    {
        label: "Írás gyakorlása",
        path: "/writing",
    },
    {
        label: "Füzetbe írás",
        path: "/notebook",
    },
];

export function Navbar() {
    return (
        <nav className="bg-white shadow-md">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-6 px-6 py-4">
                <Link
                    to="/"
                    className="text-2xl font-bold text-blue-600"
                >
                    Matek Játékok
                </Link>

                <div className="flex flex-wrap gap-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="rounded-xl px-4 py-2 transition hover:bg-blue-100"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}