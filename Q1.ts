function checkMatricValue(arr: number[]): number[][] {
  const modValue = arr.length % 3;

  if (modValue !== 0) {
    console.log("value not matric");
    return [];
  }
  const lineLength = arr.length / 3;
  let numbers: number[] = [];
  let matricTotal: number[][] = [];

  for (let i = 0; i < lineLength; i++) {
    numbers.push(lineLength * i);
  }

  for (let i = 0; i < numbers.length; i++) {
    let thisline: number[] = [];
    for (let j = 0; j < numbers.length; j++) {
      thisline.push(arr[numbers[i] + j]);
    }
    matricTotal.push(thisline);
  }
  return [...matricTotal];
}

function right(total: number[][]): number[] {
  let num: number[] = [];
  for (let i = 0; i < total.length; i++) {
    for (let j = total[i].length - 1; j >= 0; j--) {
      num.push(total[j][i]);
    }
  }
  // console.log(total);
  return num;
}

function left(total: number[][]): number[] {
  let num: number[] = [];
  for (let i = total.length - 1; i >= 0; i--) {
    for (let j = 0; j < total[i].length; j++) {
      num.push(total[j][i]);
    }
  }
  // console.log(total);
  return num;
}

const matricArray: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const round_1: number[][] = [
  ...checkMatricValue(right(checkMatricValue(matricArray))),
];
const round_2: number[][] = [...checkMatricValue(right(round_1))];
const round_3: number[][] = [...checkMatricValue(left(round_2))];
console.log(round_1);
console.log(round_2);
console.log(round_3);
