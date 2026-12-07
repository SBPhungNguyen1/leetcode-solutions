function findLucky(arr: number[]): number {
    arr.sort((a, b) => b - a);
    const map = new Map<number, number>();
    for (const num of arr)
        map.set(num, (map.get(num) ?? 0) + 1);

    for (const [key, value] of map) {
        if (key === value)
            return key;
    }
    return -1;
};