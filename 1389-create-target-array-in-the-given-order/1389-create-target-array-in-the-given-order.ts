function createTargetArray(nums: number[], index: number[]): number[] {
    const ans = []

    for(let i = 0; i < nums.length; i++){
        if (ans[index[i]] !== undefined) 
            ans.splice(index[i], 0, nums[i]);
        else
            ans[index[i]] = nums[i];
    }

    return ans
};