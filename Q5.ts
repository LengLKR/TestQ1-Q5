function calculateMinimumPathCost(costGrid: number[][]): number {
  const totalRows = costGrid.length;
  const totalColumns = costGrid[0].length;

  const minimumCostTable: number[][] = [];

  for (let row = 0; row < totalRows; row++) {
    minimumCostTable.push([]);
  }

  for (let row = 0; row < totalRows; row++) {
    for (let column = 0; column < totalColumns; column++) {
      if (row === 0 && column === 0) {
        minimumCostTable[row][column] = costGrid[row][column];
      } else if (row === 0) {
        minimumCostTable[row][column] =
          minimumCostTable[row][column - 1] + costGrid[row][column];
      } else if (column === 0) {
        minimumCostTable[row][column] =
          minimumCostTable[row - 1][column] + costGrid[row][column];
      } else {
        const costFromTop = minimumCostTable[row - 1][column];
        const costFromLeft = minimumCostTable[row][column - 1];

        const lowerCost = Math.min(costFromTop, costFromLeft);

        minimumCostTable[row][column] = lowerCost + costGrid[row][column];
      }
    }
  }

  return minimumCostTable[totalRows - 1][totalColumns - 1];
}

const exampleGrid = [
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
];

console.log(calculateMinimumPathCost(exampleGrid)); // 7
