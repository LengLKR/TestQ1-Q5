function findGroupSum(arr: number[], target: number): number[][] {
  arr.sort((a, b) => a - b);

  const allGroups: number[][] = [];

  function search(
    startIndex: number,
    currentGroup: number[],
    currentSum: number,
  ) {
    if (currentSum === target) {
      allGroups.push([...currentGroup]);
      return;
    }

    if (currentSum > target) {
      return;
    }

    for (let i = startIndex; i < arr.length; i++) {
      const value = arr[i];

      if (i > startIndex && value === arr[i - 1]) {
        continue;
      }

      currentGroup.push(value);

      search(i + 1, currentGroup, currentSum + value);

      currentGroup.pop();
    }
  }

  search(0, [], 0);
  return allGroups;
}

const numbers = [5, 10, 8, 12, 7, 8, 1, 13, 15, 14, 3, 2];
const target = 25;

const result = findGroupSum(numbers, target);
console.log(result);
