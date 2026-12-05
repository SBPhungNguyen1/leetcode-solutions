function generateTheString(n: number): string {
    const p = 'p';
    const k = 'k';
    if (n % 2 === 1)
        return p.repeat(n);
    return p.repeat(n - 1) + k;
};