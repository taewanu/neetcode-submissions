class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const res: { [key: string]: string[] } = {};

        for (let s of strs) {
            const sortedS = [...s].sort().join('');
            if (!res[sortedS]) {
                res[sortedS] = [];
            }
            res[sortedS].push(s);
        }
        return Object.values(res);

//         const groups = Map.groupBy(strs, (s) => [...s].sort().join(''));
// return Array.from(groups.values());

    }

    // isAnagram(s: string, t: string) {
    //     if (s.length !== t.length) return false;

    //     const hash = new Map<string, number>();
    //     for (let i = 0; i < s.length; i++) {
    //         hash.set(s[i], (hash.get(s[i]) ?? 0) + 1);
    //         hash.set(t[i], (hash.get(t[i]) ?? 0) - 1);
    //     }

    //     for (const v of hash.values()) {
    //         if (v !== 0) {
    //             return false;
    //         }
    //     }

    //     return true;
    // }
}
