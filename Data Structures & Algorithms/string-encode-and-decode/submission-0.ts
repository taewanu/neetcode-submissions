class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encoded = '';
        for (const s of strs) {
            encoded += `${s.length}#${s}`
        }
        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const result: string[] = [];
        let i = 0;
        
        while (i < str.length) {
            const hashIndex = str.indexOf('#', i);
            const length = Number(str.slice(i, hashIndex));
            const start = hashIndex + 1;
            const end = start + length;

            result.push(str.slice(start, end));
            i = end;
        }

        return result;
    }
}
