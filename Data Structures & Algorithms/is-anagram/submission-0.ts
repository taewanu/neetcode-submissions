class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const sortedT = t.split('').sort().join('');
        const sortedS = s.split('').sort().join('');

        if (sortedS === sortedT) {
            return true;
        }

        return false;
    }
}
