import { Navigate, useParams } from "react-router-dom";

import { WritingGame } from "../../app/games/writing/components/WritingGame";
import { findWritingLevel } from "../../app/games/writing/constants/writing.constants";

export function WritingGamePage() {
    const params = useParams();
    const level = findWritingLevel(params.level);

    if (!level) {
        return <Navigate to="/writing" replace />;
    }

    return <WritingGame key={level.slug} level={level} />;
}
