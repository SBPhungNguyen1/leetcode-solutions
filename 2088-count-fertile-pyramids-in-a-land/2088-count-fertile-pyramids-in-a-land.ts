function countPyramids(grid: number[][]): number {
    const count = (G: number[][]): number => {
        let ans = 0, prv: number[] = new Array(G[0].length).fill(0);
        for (const row of G) {
            const cur = [...row];
            for (let c = 1; c < row.length - 1; c++) {
                if (row[c]) {
                    const above = Math.min(prv[c - 1], prv[c], prv[c + 1]);
                    cur[c] += above;
                    ans += above;
                }
            }
            prv = cur;
        }
        return ans;
    };

    return count(grid) + count([...grid].reverse());
};