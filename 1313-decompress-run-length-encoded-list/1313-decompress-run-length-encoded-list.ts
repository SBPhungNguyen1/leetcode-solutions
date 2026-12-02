function decompressRLElist(nums: number[]): number[] {
    const arr = [];
    for (let i = 0; i < nums.length; i = i + 2) {
        const count = nums[i];
        const num = nums[i + 1];
        
        for (let j = 0; j < count; j++)
            arr.push(num);
    }
    return arr;
};