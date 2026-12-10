function runningSum(nums: number[]): number[] {
    const n = nums.length;
    const r: number[] = new Array(n).fill(0);

    for(let i = 0; i < n; i++) {
        for(let j = 0; j <= i; j++) {
            r[i] += nums[j];
        }
    }
    return r;
};