function findSpecialInteger(arr: number[]): number {
    let limit = arr.length / 4;
    let cur = arr[0];
    let count = 1;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] === cur) {
            count++;
            if (count > limit)
                return cur;
        }
        else {
            cur = arr[i];
            count = 1;
        }
    }
    return cur;
};