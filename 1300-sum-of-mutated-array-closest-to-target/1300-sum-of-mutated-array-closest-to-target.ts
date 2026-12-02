function findBestValue(arr: number[], target: number): number {
    arr.sort((a, b) => a - b);
    for (let i = 0; i < arr.length; i++) {
        const right = arr.length - i;
        const avg = target / right;

        if (arr[i] >= avg) {
            if (avg % 1 == 0.5)
                return Math.floor(avg);
            return Math.round(avg);
        }

        target -= arr[i];
    }
    return arr[arr.length - 1];
};