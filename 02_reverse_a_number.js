//? Reverse Number - With String

// const reverseNumber = (number) => {
//   let reversedNum = '';
//   let numString = number.toString();
//   for (let i = numString.length - 1; i >= 0; i--) {
//     reversedNum += numString[i];
//   }
//   return Number(reversedNum);
// };

// console.log(reverseNumber(123));

//? Reverse Number - Without String

// const reverseNumber = (num) => {
//   let reversed = 0;
//   let absNum = Math.abs(num);

//   while (absNum > 0) {
//     let digit = absNum % 10; // get the last digit
//     reversed = reversed * 10 + digit; // build reverse number and form base
//     absNum = Math.floor(absNum / 10); // remove the last digit
//   }

//   return Math.reversed;
// };

// console.log(reverseNumber(-1234));

//? Reverse Number - Without String + Edge Cases Handled like Negative Numbers

const reverseNumber = (num) => {
  let reversed = 0;
  let absNum = Math.abs(num);

  while (absNum > 0) {
    let digit = absNum % 10; // get the last digit
    reversed = reversed * 10 + digit; // build reverse number and form base
    absNum = Math.floor(absNum / 10); // remove the last digit
  }

  return Math.reversed;
};

console.log(reverseNumber(-1234));
