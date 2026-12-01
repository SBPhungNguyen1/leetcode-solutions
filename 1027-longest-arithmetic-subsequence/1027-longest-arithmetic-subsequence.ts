function longestArithSeqLength(nums: number[]): number {
    const n = nums.length;
    const dp: Map<number, number>[] = Array.from({ length: n }, () => new Map());
    let maxLength = 2; 

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            const diff = nums[i] - nums[j];
            const len = (dp[j].get(diff) || 1) + 1;
            dp[i].set(diff, len);
            maxLength = Math.max(maxLength, len);
        }
    }

    return maxLength;
}