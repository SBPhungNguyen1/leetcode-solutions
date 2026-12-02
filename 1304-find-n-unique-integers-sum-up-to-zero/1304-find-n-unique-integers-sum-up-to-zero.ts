function sumZero(n: number): number[] {
    const arr = [];
    if (n % 2 === 1)
        arr.push(0);
    let i = 1;
    while (i * 2 <= n) {
        arr.push(i);
        arr.push(i * (-1));
        i++;
    }
    return arr;
};