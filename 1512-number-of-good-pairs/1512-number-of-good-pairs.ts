function numIdenticalPairs(nums: number[]): number {
    const map = new Map<number, number>();
    let count = 0;
    for (const item of nums) {
        if (map.has(item)) {
            count += map.get(item);
        }
        map.set(item, (map.get(item) || 0) + 1);
    }
    return count;
};