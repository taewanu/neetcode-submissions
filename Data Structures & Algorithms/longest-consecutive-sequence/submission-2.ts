class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        //     if (nums.length === 0) return 0;
        //     let maxCount = 0;
        //     let count = 1;
        //     const set = new Set(nums)
        //     const sorted = [...set].sort((a, b) => a - b);
        //     for (let i = 1; i < sorted.length; i++) {
        //         if (sorted[i - 1] === sorted[i] - 1) {
        //             count++;
        //         } else {
        //             maxCount = Math.max(maxCount, count);
        //             count = 1;
        //         }
        //     }
        //     return Math.max(maxCount, count);

        const set = new Set(nums);
        let maxCount = 0;

        for (const num of set) {
            if (!set.has(num - 1)) {
                let current = num;
                let length = 1;
                while (set.has(current + 1)) {
                    current++;
                    length++;
                }
                maxCount = Math.max(maxCount, length);
            }
        }

        return maxCount;
    }
}
