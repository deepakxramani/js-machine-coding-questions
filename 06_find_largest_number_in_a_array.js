const findLargest = (numArr) => {
  let currentElement = 0;
  let largest = numArr[0]; // first element

  if (numArr.length === 0) {
    console.log('Array is empty');
    return;
  }

  for (let i = 0; i < numArr.length; i++) {
    currentElement = numArr[i];
    if (currentElement > largest) {
      largest = currentElement;
    }
  }
  return largest;
};

//! Positive Elements:
// console.log(findLargest([8, 4, 1, 0, 4, 5]));

//! Negative Elements:
console.log(findLargest([-8, -2, -3, -1, -4, -9, -7]));

//! Empty Array:
// console.log(findLargest([]));
