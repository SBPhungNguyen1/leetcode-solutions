function minimumMoves(grid: number[][]): number {
    const extras: [number, number][] = [];
    const empties: [number, number][] = [];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (grid[i][j] > 1) {
                for (let k = 0; k < grid[i][j] - 1; k++) {
                    extras.push([i, j]);
                }
            } else if (grid[i][j] === 0) {
                empties.push([i, j]);
            }
        }
    }

    const n = empties.length;
    const totalMask = 1 << n;
    const dp: number[] = new Array(totalMask).fill(Infinity);
    dp[0] = 0;

    for (let mask = 0; mask < totalMask; mask++) {
        if (dp[mask] === Infinity) continue;

        let idx = 0;
        for (let t = mask; t > 0; t >>= 1) {
            idx += t & 1;
        }
        if (idx === n) continue;

        const [x1, y1] = extras[idx];
        for (let j = 0; j < n; j++) {
            if ((mask & (1 << j)) === 0) {
                const [x2, y2] = empties[j];
                const step = Math.abs(x1 - x2) + Math.abs(y1 - y2);
                const nextMask = mask | (1 << j);
                dp[nextMask] = Math.min(dp[nextMask], dp[mask] + step);
            }
        }
    }

    return dp[totalMask - 1];
}