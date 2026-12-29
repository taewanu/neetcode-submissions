class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        // let left = 0;
        // let right = nums.length - 1;
        // while (left < right) {
        //     let m = left + Math.floor((right - left) / 2);
        //     if (nums[m] < nums[right]) {
        //         right = m;
        //     } else {
        //         left = m + 1;
        //     }
        // }
        // return nums[left];

        let l = 0;
        let r = nums.length - 1;
        let res = nums[0];

        while (l <= r) {
            if (nums[l] <= nums[r]) {
                res = Math.min(res, nums[l]);
                break;
            }

            let m = l + Math.floor((r - l) / 2);
            res = Math.min(res, nums[m]);
            if (nums[m] >= nums[l]) {
                l = m + 1;
            } else {
                r = m - 1;
            }
        }
        return res;
    }
}
