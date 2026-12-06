function luckyNumbers(matrix: number[][]): number[] {
    const result: number[] = [];
    const rows = matrix.length;
    if (rows === 0) return result;
    const cols = matrix[0].length;

    for (let i = 0; i < rows; i++) {
        let rowMin = matrix[i][0];
        let minCol = 0;

        for (let j = 1; j < cols; j++) {
            if (matrix[i][j] < rowMin) {
                rowMin = matrix[i][j];
                minCol = j;
            }
        }

        let isColMax = true;
        for (let r = 0; r < rows; r++) {
            if (matrix[r][minCol] > rowMin) {
                isColMax = false;
                break;
            }
        }

        if (isColMax) {
            result.push(rowMin);
        }
    }

    return result;
}