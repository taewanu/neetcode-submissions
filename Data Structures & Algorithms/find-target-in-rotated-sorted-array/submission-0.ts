class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // let l = 0;
        // let r = nums.length - 1;

        // while (l <= r) {
        //     let mid = l + Math.floor((r - l) + 1);
        //     if (nums[mid] > target) {
        //         r = mid - 1;
        //     } else {
        //         l = mid;
        //     }
        // }

        return nums.indexOf(target);
    }
}
