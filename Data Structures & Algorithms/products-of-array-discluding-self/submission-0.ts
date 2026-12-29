class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const res: number[] = Array.from({ length: nums.length }, () => 1);

        let prefix = 1;
        for (let i = 0; i < nums.length; i++) {
            res[i] = prefix;
            prefix *= nums[i];
        }

        let suffix = 1;
        for (let j = nums.length - 1; j >= 0; j--) {
            res[j] *= suffix;
            suffix *= nums[j];
        }

        return res;
    }
}
    