class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {

        let max = 0;
        let left = 0;
        let right = heights.length - 1;
        while (left < right) {
            const cur = (right - left) * Math.min(heights[left], heights[right]);
            max = Math.max(max, cur);

            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return max;
    }
}
