function findNumbers(nums: number[]): number {
    let count = 0;
    for (const item of nums) {
        if (item.toString().length % 2 === 0)
            count++;
    }
    return count;
};