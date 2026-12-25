import { useNavigate } from "react-router-dom";

import { BackLink } from "../../app/games/notebook/components/BackLink";
import {
    DICTATION_STORIES,
    type DictationStory,
} from "../../app/games/notebook/constants/stories";
import { saveSheet } from "../../app/games/notebook/logic/sheetStorage";

export function NotebookDictationPage() {
    const navigate = useNavigate();

    const start = (story: DictationStory) => {
        const sheet = saveSheet({
            kind: "DICTATION",
            title: `Tollbamondás: ${story.title}`,
            lines: story.sentences.map((sentence) => ({
                question: "",
                solution: sentence,
            })),
        });

        navigate(`/notebook/feladat/${sheet.id}`);
    };

    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <BackLink to="/notebook" label="Füzetbe írás" />

            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                Melyik történetet írjuk?
            </h1>

            <div className="grid gap-4 sm:grid-cols-2">
                {DICTATION_STORIES.map((story) => (
                    <button
                        key={story.slug}
                        type="button"
                        className="rounded-3xl bg-violet-600 p-6 text-white shadow-md hover:brightness-110 active:scale-95"
                        onClick={() => start(story)}
                    >
                        <span className="block text-2xl font-bold">
                            {story.title}
                        </span>

                        <span className="text-lg">
                            {story.sentences.length} mondat
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
