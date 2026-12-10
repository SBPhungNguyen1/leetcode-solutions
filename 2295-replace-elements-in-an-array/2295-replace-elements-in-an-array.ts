function arrayChange(nums: number[], operations: number[][]): number[] {
    const repl = new Map<number, number>();
    for (let i = operations.length - 1; i >= 0; i--) {
        const [oldVal, newVal] = operations[i];
        repl.set(oldVal, repl.get(newVal) ?? newVal);
    }
    for (let i = 0; i < nums.length; i++) {
        const mapped = repl.get(nums[i]);
        if (mapped !== undefined) nums[i] = mapped;
    }
    return nums;
}