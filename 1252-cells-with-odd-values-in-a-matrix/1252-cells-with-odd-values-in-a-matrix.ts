function oddCells(m: number, n: number, indices: number[][]): number {
    const grid = Array.from({ length: m }, () => new Array(n).fill(0));

    for (let i = 0; i < indices.length; i++) {
        let row = indices[i][0];
        let col = indices[i][1];
        
        for (let j = 0; j < n; j++)
            grid[row][j]++;
        
        for (let j = 0; j < m; j++)
            grid[j][col]++;
    }

    let count = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] % 2 === 1)
                count++;
        }
    }

    console.log(grid);
    return count;
};
