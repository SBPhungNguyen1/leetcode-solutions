function maximum69Number (num: number): number {
    const str = num.toString().split('');
    for (let i = 0; i < str.length; i++) {
        if (str[i] === '6') {
            str[i] = '9';
            return parseInt(str.join(''));
        }
    }
    return parseInt(str.join(''));
};