class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid: number[][]): number {
        const rows = grid.length;
        const cols = grid[0].length;
        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
        ];
        let maxArea = 0;

        function dfs(row: number, col: number): number {
            grid[row][col] = 0;
            let area = 1;

            for (const [dr, dc] of directions) {
                const r = row + dr;
                const c = col + dc;

                if (r < rows && r >= 0 && c < cols && c >= 0 && grid[r][c] === 1) {
                    area += dfs(r, c);
                }
            }

            // if (area > maxArea) {
            //     maxArea = area;
            // }

            return area
        }


        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = grid[r][c];

                if (cell === 1) {
                    const area = dfs(r, c);

                                if (area > maxArea) {
                maxArea = area;
            }
                }
            }
        }

        return maxArea;
    }
}
