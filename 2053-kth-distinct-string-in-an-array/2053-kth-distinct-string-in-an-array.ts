function kthDistinct(arr: string[], k: number): string {
    const map = new Map<string, number>();
    for (const item of arr) {
        map.set(item, (map.get(item) ?? 0) + 1);
    }
    let cur = 0;
    for (const [key, value] of map) {
        if (value === 1) {
            cur++;
            if (cur === k)
                return key;
        }
    }
    return "";
};