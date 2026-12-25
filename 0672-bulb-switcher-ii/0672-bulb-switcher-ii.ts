function flipLights(n: number, p: number): number {
    if (!p) return 1;
    if (n === 1) return 2;
    if (n === 2) return p === 1 ? 3 : 4;
    return p === 1 ? 4 : p === 2 ? 7 : 8;
}