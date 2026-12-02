function getNoZeroIntegers(n: number): number[] {
    for (let i = n - 1; i > 0; i--) {
        const a = i;
        const b = n - a;
        if (a.toString().includes("0") || b.toString().includes("0"))
            continue;
        return [a,b];
    }
    return [-1,-1];
};