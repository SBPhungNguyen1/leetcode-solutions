function kLengthApart(nums: number[], k: number): boolean {
    let min = Infinity;
    let count = 0;
    let flag = false;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === 1) {
            if (!flag) {
                flag = true;
                count = 0;
            } else {
                min = Math.min(min, count);
                count = 0;
            }
        } else {
            count++;
        }
    }
    return min >= k;
};