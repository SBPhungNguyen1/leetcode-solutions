function countLargestGroup(n: number): number {
    const groups: Map<number, number> = new Map();

    for (let i = 1; i <= n; i++) {
        let sum = 0, num = i;
        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }
        groups.set(sum, (groups.get(sum) ?? 0) + 1);
    }

    const maxSize = Math.max(...groups.values());

    let res = 0;
    for (let count of groups.values()) {
        if (count === maxSize) res++;
    }

    return res;
}