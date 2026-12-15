function countOdds(low: number, high: number): number {
    let result = Math.floor((high - low) / 2);
    if (low % 2 === 1 || high % 2 === 1)
        return result + 1;
    return result;
};