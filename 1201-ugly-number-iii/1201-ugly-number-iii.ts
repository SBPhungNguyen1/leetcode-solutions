function nthUglyNumber(...numbers: number[]): number {
    const [n, a, b, c] = numbers.map(BigInt); 
    const gcd = (x: bigint, y: bigint): bigint => (y ? gcd(y, x % y) : x);
    const lcm = (x: bigint, y: bigint) => x / gcd(x, y) * y;
    const ab = lcm(a, b), ac = lcm(a, c), bc = lcm(b, c), abc = lcm(ab, c);
    const count = (x: bigint) => x / a + x / b + x / c - x / ab - x / bc - x / ac + x / abc;  
    const min = (...values: bigint[]) => values.reduce((x, y) => (x < y ? x : y));
    const max = (...values: bigint[]) => values.reduce((x, y) => (x > y ? x : y));

    let x = n * abc / count(abc); 
    x = max(x / a * a, x / b * b, x / c * c); 
    let have = count(x);
    while (have < n) { 
        x = min(x - x % a + a, x - x % b + b, x - x % c + c);
        have++;
    }
    while (have > n) {  
        x--;
        x = max(x / a * a, x / b * b, x / c * c);
        have--;
    }
    return Number(x);
};