function maxPower(s: string): number {
    let cur = s[0];
    let count = 1;
    let max = 0;
    for (let i = 1; i < s.length; i++) {
        if (s[i] === cur) {
            count++;
        } else {
            max = Math.max(max, count);
            count = 1;
            cur = s[i];
        }
    }
    return Math.max(max, count);
};