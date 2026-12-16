function findKthPositive(arr: number[], k: number): number {
    let i = 1;
    let cur = 0;
    const set = new Set(arr);

    while (cur < k) {
        if (!set.has(i))
            cur++;
        i++; 
    }
    return i - 1;
};