function shiftGrid(grid: number[][], k: number): number[][] {
    const m = grid.length;
    const n = grid[0].length;

    const result = Array.from({ length: m }, () => new Array(n).fill(0));
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const newJ = (j + k) % n;
            const newI = (i + Math.floor((j + k) / n)) % m;

            result[newI][newJ] = grid[i][j];
        }
    }

    return result;
};