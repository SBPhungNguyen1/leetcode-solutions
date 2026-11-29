function nextGreaterElement(nums1: number[], nums2: number[]): number[] {
    const map = new Map<number, number>();
    const stack = [];
    for (let i = nums2.length - 1; i >= 0; i--) {
        if (!stack.length) {
            map.set(nums2[i], -1);
            stack.push(nums2[i]);
            continue;
        }
        while (stack.length && stack[stack.length - 1] <= nums2[i]) {
            stack.pop();
        }
        map.set(nums2[i], stack.length ? stack[stack.length - 1] : -1);
        stack.push(nums2[i]);
    }
    const result = [];
    for (let i = 0; i < nums1.length; i++) {
        const value = map.get(nums1[i]);
        result.push(value);
    }
    return result;
};