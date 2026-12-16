function countGoodTriplets(arr: number[], a: number, b: number, c: number): number {
    const n = arr.length;
    let cnt = 0;
    for (let i = 0; i < n - 2; i++){
        const x = arr[i];
        for (let j = i + 1; j < n - 1; j++){
            const y = arr[j];
            if (Math.abs(x - y) > a)
                continue;
            for (let k = j + 1; k < n; k++){
                const z = arr[k];
                if (Math.abs(y - z) > b)
                    continue;
                if (Math.abs(x - z) <= c){
                    cnt++;
                }
            }
        }
    }
    return cnt;
};