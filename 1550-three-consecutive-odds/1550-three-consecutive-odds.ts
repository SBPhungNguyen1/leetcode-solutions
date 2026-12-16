function threeConsecutiveOdds(arr: number[]): boolean {
    let count = 0;
    for (let i = 0; i < 3; i++) {
        if (arr[i] % 2 === 1)
            count++;
    }
    
    if (count === 3)
        return true;
    
    for (let i = 3; i < arr.length; i++) {
        if (arr[i - 3] % 2 === 1)
            count--;
        if (arr[i] % 2 === 1)
            count++;
        if (count === 3)
            return true;
    }
    return false;
};