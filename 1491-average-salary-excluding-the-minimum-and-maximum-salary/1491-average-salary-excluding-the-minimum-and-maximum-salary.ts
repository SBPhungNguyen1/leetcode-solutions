function average(salary: number[]): number {
    let max = Math.max(...salary);
    let min = Math.min(...salary);
    let sum = 0;
    for (const item of salary) {
        if (item !== max && item !== min)
            sum += item;
    }
    return sum / (salary.length - 2);
};