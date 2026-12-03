function removePalindromeSub(s: string): number {
    if (s.split('').reverse().join('') === s)
        return 1;
    return 2;
};

