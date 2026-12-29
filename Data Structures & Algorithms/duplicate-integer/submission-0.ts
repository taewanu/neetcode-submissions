class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const hash = new Map<number, number>();

        for (const num of nums) {
            if (hash.get(num)) {
                return true;
            }

            hash.set(num, (hash.get(num) ?? 1) || hash.get(num) + 1);
        }

        return false;
    }
}
