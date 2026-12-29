function maxProfit(n: number, edges: number[][], score: number[]): number {
    const need = new Int32Array(n);
    for (let i = 0; i < edges.length; i++) {
        need[edges[i][1]] |= (1 << edges[i][0]);
    }

    const maxMask = 1 << n;
    const dp = new Int32Array(maxMask).fill(-1);
    const popcnt = new Int32Array(maxMask);

    for (let mask = 1; mask < maxMask; mask++) {
        popcnt[mask] = popcnt[mask >> 1] + (mask & 1);
    }

    dp[0] = 0;

    for (let mask = 0; mask < maxMask; mask++) {
        const val = dp[mask];
        if (val === -1) continue;

        const pos = popcnt[mask] + 1;

        for (let i = 0; i < n; i++) {
            if ((mask & (1 << i)) === 0 && (mask & need[i]) === need[i]) {
                const nextMask = mask | (1 << i);
                const nextVal = val + score[i] * pos;
                if (nextVal > dp[nextMask]) {
                    dp[nextMask] = nextVal;
                }
            }
        }
    }

    return dp[maxMask - 1];
}