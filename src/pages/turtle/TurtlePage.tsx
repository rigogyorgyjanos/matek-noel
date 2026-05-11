import { TurtleBoard } from "../../app/games/turtle/components/TurtleBoard";


export function TurtlePage() {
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
                Kódold a teknőst
            </h1>

            <div
                className="
          rounded-3xl
          bg-white
          p-5
          shadow-md
          space-y-2
        "
            >
                <p className="text-center font-semibold">
                    Vezesd el a teknőst a célhoz!
                </p>

                <p>↩️ Fordulj balra</p>

                <p>↪️ Fordulj jobbra</p>

                <p>
                    ⬆️ Add meg mennyit menjen előre
                </p>
            </div>

            <TurtleBoard />
        </div>
    );
}