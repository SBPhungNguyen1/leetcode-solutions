function subtractProductAndSum(n: number): number {
    let split = n.toString().split('');
    const product = split.reduce((acc, item) => Number(item) * acc, 1);
    const sum = split.reduce((acc, item) => Number(item) + acc, 0);
    return product - sum;
};