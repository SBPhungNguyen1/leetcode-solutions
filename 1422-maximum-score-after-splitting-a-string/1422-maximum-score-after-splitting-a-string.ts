function maxScore(s: string): number {
    let max = 0;
    let k = 1;
    let sumLeft = s[0] === '0' ? 1 : 0;
    let sumRight = 0;
    for (let i = 1; i < s.length; i++) {
        if (s[i] === '1')
            sumRight++;
    }
    max = Math.max(max, sumLeft + sumRight);
    while (k < s.length - 1) {
        if (s[k] === '0') {
            sumLeft++;
        } else {
            sumRight--;
        }
        max = Math.max(max, sumLeft + sumRight);
        k++;
    }
    return max;
};