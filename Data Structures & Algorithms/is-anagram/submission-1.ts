class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        // const sortedT = t.split('').sort().join('');
        // const sortedS = s.split('').sort().join('');

        // if (sortedS === sortedT) {
        //     return true;
        // }

        // return false;

        if (s.length !== t.length) return false;

        const hash = new Map<string, number>()
        for (let i = 0; i < s.length; i++) {
            hash.set(s[i], (hash.get(s[i]) ?? 0) + 1);
            hash.set(t[i], (hash.get(t[i]) ?? 0) - 1);
        }

        for (const count of hash.values()) {
            if (count !== 0) return false;
        }

        return true;
    }
}
