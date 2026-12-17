function longestArithmetic(nums: number[]): number {
    const n = nums.length, m = n + 1;
    const d = new Float64Array(m);
    d[0] = d[n] = NaN;
    for (let j = 1; j < n; j++) d[j] = nums[j] - nums[j - 1];

    const left = new Int32Array(m).fill(1);
    const right = new Int32Array(m).fill(1);
    for (let j = 1; j < m; j++)
        if (d[j] === d[j - 1]) left[j] = left[j - 1] + 1;
    for (let j = m - 2; j >= 0; j--)
        if (d[j] === d[j + 1]) right[j] = right[j + 1] + 1;

    let ans = 0;
    for (let j = 0; j < m; j++) if (left[j] > ans) ans = left[j];
    ans += 1;

    for (let j = 1; j < m - 2; j++) {
        const s = d[j] + d[j + 1];
        const l = 2 * d[j - 1] === s ? left[j - 1] : 0;
        const r = 2 * d[j + 2] === s ? right[j + 2] : 0;
        if (l + 2 + r > ans) ans = l + 2 + r;
    }

    return Math.min(ans, n - 1) + 1;
}