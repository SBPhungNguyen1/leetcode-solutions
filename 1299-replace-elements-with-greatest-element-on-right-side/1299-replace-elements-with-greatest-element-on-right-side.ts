function replaceElements(arr: number[]): number[] {
    let result = Array(arr.length).fill(-1);
    let max = arr[arr.length - 1];
    for (let i = arr.length - 2; i >= 0; i--) {
        result[i] = max;
        max = Math.max(max, arr[i]);
    }
    return result;
};