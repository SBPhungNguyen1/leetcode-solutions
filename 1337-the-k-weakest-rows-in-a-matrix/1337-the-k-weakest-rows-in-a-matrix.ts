function kWeakestRows(mat: number[][], k: number): number[] {
    const map: [number, number][] = [];
    for (let i = 0; i < mat.length; i++) {
        let count1 = 0;
        for (let j = 0; j < mat[i].length; j++) {
            if (mat[i][j] === 1) {
                count1++;
            }
        }
        map.push([i, count1]);
    }

    map.sort((a, b) => {
        if (a[1] !== b[1]) {
            return a[1] - b[1];
        }
        return a[0] - b[0];
    });

    return map.slice(0, k).map(([rowIndex]) => rowIndex);
}