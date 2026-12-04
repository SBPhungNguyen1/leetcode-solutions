function sortByBits(arr: number[]): number[] {
    const sorted = [...arr].sort((a, b) => a - b);
    const buckets = new Map<number, number[]>();

    for (const num of sorted) {
        let bitCount = 0;
        let n = num;
        while (n > 0) {
            bitCount += n & 1;
            n >>>= 1;
        }

        const group = buckets.get(bitCount) ?? [];
        group.push(num);
        buckets.set(bitCount, group);
    }

    return [...buckets.entries()]
        .sort((a, b) => a[0] - b[0])
        .flatMap(([, values]) => values);
}