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
            if (prices[right] < prices[left]) {
                left = right;
            }

            maxProfit = Math.max(maxProfit, prices[right] - prices[left]);
        }

        return maxProfit;
    }
}
