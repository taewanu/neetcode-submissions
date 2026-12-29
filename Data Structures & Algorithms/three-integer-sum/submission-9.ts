class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const sorted = nums.sort((a, b) => a - b);
        const res: number[][] = [];

        // outer loop
        for (let i = 0; i < sorted.length; i++) {
            if (i > 0 && sorted[i] === sorted[i - 1]) continue;

            const target = -nums[i];
            let leftPointer = i + 1;
            let rightPointer = sorted.length - 1;
            while (leftPointer < rightPointer) {
                const sum = sorted[leftPointer] + sorted[rightPointer];

                if (target > sum) {
                    leftPointer++;
                } else if (target < sum) {
                    rightPointer--;
                } else {
                    res.push([sorted[i], sorted[leftPointer], sorted[rightPointer]]);

                    while (leftPointer < rightPointer && sorted[leftPointer] === sorted[leftPointer + 1]) {
                        leftPointer++;
                    }
                    while (leftPointer < rightPointer && sorted[rightPointer] === sorted[rightPointer - 1]) {
                        rightPointer--;
                    }

                    leftPointer++;
                    rightPointer--;
                }
            }
        }

        return res;
    }
}
