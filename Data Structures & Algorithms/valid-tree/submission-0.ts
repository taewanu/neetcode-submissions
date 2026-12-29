class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n: number, edges: number[][]): boolean {
        const parent = Array.from({ length: n }, (_, index) => index);

        const finding = (node: number): number => {
            if (parent[node] !== node) {
                parent[node] = finding(parent[node]);
            }

            return parent[node];
        }

        for (const [nodeA, nodeB] of edges) {
            const rootA = finding(nodeA);
            const rootB = finding(nodeB);

            if (rootA === rootB) {
                return false;
            }

            parent[rootA] = rootB
            n--;
        }
        
        return n === 1;
    }
}
