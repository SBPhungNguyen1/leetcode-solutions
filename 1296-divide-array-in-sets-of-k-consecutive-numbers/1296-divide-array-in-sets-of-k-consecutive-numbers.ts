function isPossibleDivide(nums: number[], k: number): boolean {
    if (nums.length % k !== 0)
        return false;

    const count = new Map<number, number>();
    for (const num of nums)
        count.set(num, (count.get(num) || 0) + 1);

    const keys = Array.from(count.keys()).sort((a, b) => a - b);

    for (const key of keys) {
        const freq = count.get(key) || 0;
        if (freq === 0) continue;

        for (let i = 0; i < k; i++) {
            const currCount = count.get(key + i) || 0;
            if (currCount < freq) {
                return false;
            }
            count.set(key + i, currCount - freq);
        }
    }

    return true;
}