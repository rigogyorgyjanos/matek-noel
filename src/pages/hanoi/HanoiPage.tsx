import { HanoiBoard } from "../../app/games/hanoi/components/HanoiBoard";


export function HanoiPage() {
    return (
        <div className="mx-auto max-w-5xl space-y-6 px-2 sm:px-6">
            <h1
                className="
          text-center
          text-3xl
          sm:text-5xl
          font-bold
        "
            >
                Hanoi torony
            </h1>

            <div
                className="
          rounded-3xl
          bg-white
          p-5
          shadow-md
          space-y-3
        "
            >
                <p
                    className="
            text-center
            text-base
            sm:text-xl
            font-semibold
            text-slate-700
          "
                >
                    Rakd át az összes korongot a jobb oldalra!
                </p>

                <div
                    className="
            space-y-2
            text-sm
            sm:text-base
            text-slate-600
          "
                >
                    <p>1) Egyszerre csak 1 korongot mozgathatsz.</p>

                    <p>2) Mindig a legfelső korong mozoghat.</p>

                    <p>
                        3) Nagyobb korong nem kerülhet kisebbre.
                    </p>
                </div>
            </div>

            <HanoiBoard />
        </div>
    );
}