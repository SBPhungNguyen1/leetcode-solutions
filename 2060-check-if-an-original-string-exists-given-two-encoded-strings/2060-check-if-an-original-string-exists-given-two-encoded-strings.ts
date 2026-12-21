function possiblyEquals(s1: string, s2: string): boolean {
    const failed = new Uint8Array((s1.length + 1) * (s2.length + 1) * 2000);  
    const isDigit = (c: string): boolean => c >= '0' && c <= '9'; 

    const anyNumber = (s: string, i: number, next: (k: number, v: number) => boolean): boolean => { 
        for (let v = 0; isDigit(s[i]);) {
            v = v * 10 + Number(s[i++]);
            if (next(i, v)) {
                return true;
            }
        }
        return false;
    };

    const solve = (i: number, j: number, d: number): boolean => {
        if (i === s1.length && j === s2.length) {
            return d === 0;
        }
        const state = (i * (s2.length + 1) + j) * 2000 + d + 1000;
        if (failed[state]) {
            return false;
        }
        failed[state] = 1;  // a success ends the whole search, so only failures are met again

        if (isDigit(s1[i])) {
            return anyNumber(s1, i, (k, v) => solve(k, j, d + v));
        }
        if (isDigit(s2[j])) {
            return anyNumber(s2, j, (k, v) => solve(i, k, d - v));
        }
        if (d < 0) {
            return i < s1.length && solve(i + 1, j, d + 1);
        }
        if (d > 0) {
            return j < s2.length && solve(i, j + 1, d - 1);
        }
        return i < s1.length && s1[i] === s2[j] && solve(i + 1, j + 1, 0);
    };

    return solve(0, 0, 0);
};