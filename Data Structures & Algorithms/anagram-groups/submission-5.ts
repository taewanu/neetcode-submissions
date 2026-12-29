class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const res: { [key: string]: string[] } = {};

        for (const str of strs) {
            const sorted = [...str].sort().join('');

            if (!res[sorted]) {
                res[sorted] = [];
            }
            res[sorted].push(str);
        }

        return Object.values(res);
    }
}
