function minTimeToVisitAllPoints(points: number[][]): number {
    let count = 0;

    for (let i = 1; i < points.length; i++) {
        const [x1, y1] = points[i - 1];
        const [x2, y2] = points[i];
        const max = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
        count += max;
    }

    return count;

    // [1,1] - [3,4] -- (3-1),(4-1) -- 2,3 -- 3
    // [3,4] - [-1,0] -- (-1-3),(0-4) -- -4, -4 -- 4
};