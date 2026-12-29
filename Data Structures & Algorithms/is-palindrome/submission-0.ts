class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const sanitized = s.toLowerCase().replace(/[^a-z0-9]/g, "");

        for (let i = 0; i < s.length; i++) {
            const front = i;
            const back = sanitized.length - 1 - i;
            if (sanitized[front] !== sanitized[back]) {
                return false;
            }
        }

        return true;
    }
}
