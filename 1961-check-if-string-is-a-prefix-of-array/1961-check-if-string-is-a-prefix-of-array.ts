function isPrefixString(s: string, words: string[]): boolean {
    let str = "";
    for (const word of words) {
        str += word;
        if (str === s)
            return true;
        if (str.length > s.length)
            return false;
    }
    return false;
};