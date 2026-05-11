export function getMinimumMoves(
    diskCount: number
): number {
    return Math.pow(2, diskCount) - 1;
}