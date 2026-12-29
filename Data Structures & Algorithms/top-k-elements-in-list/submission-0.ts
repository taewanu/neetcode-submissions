class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const counts = new Map<number, number>();

        for (const num of nums) {
            counts.set(num, (counts.get(num) ?? 0) + 1);
        }

        return [...counts]
            .sort(([, countA], [, countB]) => countB - countA)
            .slice(0, k)
            .map(([num]) => num)
    }
}
