function diagonalSum(mat: number[][]): number {
    let isOdd = false;
    if (mat.length % 2 === 1)
        isOdd = true;
    let n = mat.length - 1;
    let sum = 0;
    for (let i = 0; i < mat.length; i++) {
        sum += mat[i][i];
        sum += mat[n][i];
        n--;
    }
    if (!isOdd)
        return sum;
    const mid = Math.floor(mat.length / 2);
    return sum - mat[mid][mid];
}; 