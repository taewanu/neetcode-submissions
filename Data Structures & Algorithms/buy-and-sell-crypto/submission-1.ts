class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        // let minPrice = Infinity;
        // let maxProfit = 0;

        // for (const price of prices) {
        //     if (price < minPrice) {
        //         minPrice = price;
        //     } else {
        //         maxProfit = Math.max(maxProfit, price - minPrice);
        //     }
        // }

        // return maxProfit;

        let left = 0; // Window start (buy day)
        let maxProfit = 0;

        for (let right = 1; right < prices.length; right++) {
            // 1. Expand: `right` moves to the next sell day

            // 2. Shrink / Reset: if the window produces a loss, jump `left` to `right`
            if (prices[right] < prices[left]) {
                left = right;
            }

            // 3. Update answer using current window endpoints
            maxProfit = Math.max(maxProfit, prices[right] - prices[left]);
        }

        return maxProfit;
    }
}
