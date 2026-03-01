let numberarray: number[] = [1, 3, 8, 10, 15];
numberarray.sort((a, b) => a - b);
console.log("sort", numberarray);

const input: number = 8;
let masterIndex: number | null = null;
let masterValue: number = 9999999;
for (let i = 0; i < numberarray.length; i++) {
  const volume = input >= numberarray[i] ? input : numberarray[i];
  const status: boolean = input >= numberarray[i] ? true : false;
  const cal = status ? volume - numberarray[i] : numberarray[i] - input;

  if (cal < masterValue) {
    masterValue = cal;
    masterIndex = numberarray[i];
  }
}
console.log("answer: " + masterIndex + " (ห่างกัน " + masterValue + " หน่วย)");
