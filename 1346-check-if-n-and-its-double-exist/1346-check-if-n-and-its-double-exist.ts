function checkIfExist(arr: number[]): boolean {
    const map = new Map<number, number>();
    for (let i = 0; i < arr.length; i++) {
        if (map.has(arr[i] * 2) || map.has(arr[i] / 2))
            return true;
        else {
            map.set(arr[i], i);
        }
    }
    return false;
};