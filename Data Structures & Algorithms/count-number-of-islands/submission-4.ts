class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        const rows = grid.length;
        const cols = grid[0].length;
        let count = 0;

        function dfs (row: number, col: number) {
            grid[row][col] = "0";

            // right
            if (row + 1 < rows && grid[row + 1][col] === "1") {
                dfs(row + 1, col);
            }
            // bottom
            if (col - 1 >= 0 && grid[row][col - 1] === "1") {
                dfs(row, col - 1);
            }
            // left
            if (row - 1 >= 0 && grid[row - 1][col] === "1") {
                dfs(row - 1, col);
            }
            // top
            if (col + 1 < cols && grid[row][col + 1] === "1") {
                dfs(row, col + 1);
            }
        }

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                const cell = grid[i][j];

                if (cell === "1") {
                    count++;
                    dfs(i, j);
                }
            }
        }

        return count;
    }
}
