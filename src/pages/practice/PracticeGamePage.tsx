import { Navigate, useParams } from "react-router-dom";

import { PracticeGame } from "../../app/games/practice/components/PracticeGame";
import {
    PRACTICE_RANGES,
    findPracticeOperation,
} from "../../app/games/practice/constants/practice.constants";

export function PracticeGamePage() {
    const params = useParams();
    const operation = findPracticeOperation(params.operation);
    const max = Number(params.max);

    if (!operation) {
        return <Navigate to="/practice" replace />;
    }

    if (!PRACTICE_RANGES.includes(max)) {
        return (
            <Navigate to={`/practice/${operation.slug}`} replace />
        );
    }

    return (
        <PracticeGame
            key={`${operation.slug}-${max}`}
            operation={operation}
            max={max}
        />
    );
}
