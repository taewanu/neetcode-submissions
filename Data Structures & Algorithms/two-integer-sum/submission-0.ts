class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {



        const hash = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            const difference = target - nums[i];
            const prevIndex = hash.get(difference);

            if (prevIndex !== undefined) {
                return [prevIndex, i];
            }

            hash.set(nums[i], i);
        }
    }
}
