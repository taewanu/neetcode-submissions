class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    // characterReplacement(s: string, k: number): number {
    //     const count = new Map<string, number>();
    //     let res = 0;

    //     let left = 0;
    //     for (let right = 0; right < s.length; right++) {
    //         count.set(s[right], (count.get(s[right]) ?? 0) + 1);

    //         while (right - left + 1 - Math.max(...count.values()) > k) {
    //             count.set(s[left], count.get(s[left]) - 1);
    //             left++;
    //         }
    //         res = Math.max(res, right - left + 1);
    //     }

    //     return res;
    // }

    characterReplacement(s: string, k: number): number {
        const count = new Map<string, number>();
        let res = 0;

        let left = 0;
        let maxf = 0;
        for (let right = 0; right < s.length; right++) {
            count.set(s[right], (count.get(s[right]) ?? 0) + 1);
            maxf = Math.max(maxf, count.get(s[right]));

            while (right - left + 1 - maxf > k) {
                count.set(s[left], count.get(s[left]) - 1);
                left++;
            }
            res = Math.max(res, right - left + 1);
        }

        return res;
    }
}
