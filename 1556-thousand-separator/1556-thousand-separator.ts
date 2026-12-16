function thousandSeparator(n: number): string {
    let s = '';
    let count = 0;
    let str = n.toString();
    for (let i = str.length - 1; i >= 0; i--) {
        if (count === 3) {
            s = str[i] + '.' + s;
            count = 0;
        } else {
            s = str[i] + s;
        }
        count++;
    }
    return s;
};