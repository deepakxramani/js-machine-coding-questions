//! Time complexity O(n²) Because:

//! Loop → O(n)
//! includes → O(n)

// const removeDuplicates = (numsArr) => {
//   let currEle = 0;
//   const newArr = [];

//   for (let i = 0; i < numsArr.length; i++) {
//     currEle = numsArr[i];
//     if (!newArr.includes(currEle)) {
//       newArr.push(numsArr[i]);
//     }
//   }

//   return newArr;
// };

// console.log(
//   removeDuplicates([1, 2, 5, 7, 9, 5, 10, 6, 3, 7, 9, 4, 20, 10, 2, 1]),
// );

//? Duplicates using Set (Optimized)
const removeDuplicates = (numsArr) => {
  const mySet = new Set(numsArr);
  const arr = []; // using loops
  //   const arr = [...mySet];
  //   const arr = Array.from(mySet);

  for (let value of mySet) {
    arr.push(value);
  }

  return arr;
};

console.log(
  removeDuplicates([1, 2, 5, 7, 9, 5, 10, 6, 3, 7, 9, 4, 20, 10, 2, 1]),
);
