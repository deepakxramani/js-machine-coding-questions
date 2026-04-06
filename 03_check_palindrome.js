//? Check Palindrome Number

// const isPalindrome = (num) => {
//   let reversed = 0;
//   let originalNum = num;
//   while (num > 0) {
//     let digit = num % 10;
//     reversed = reversed * 10 + digit;
//     num = Math.floor(num / 10);
//   }

//   if (originalNum == reversed) {
//     console.log('Palindrome');
//   } else {
//     console.log('Not a palindrome');
//   }
// };

// isPalindrome(1221);

//? Check Palindrome Word

const isPalindrome = (word) => {
  let reversed = word.split('').reverse().join('');
  if (word.toLowerCase() === reversed.toLowerCase()) {
    console.log('Palindrome');
  } else {
    console.log('Not a palindrome');
  }
};

isPalindrome('racecar'); // palindrome
isPalindrome('madam'); // palindrome
isPalindrome('tenet'); // palindrome
isPalindrome('tent'); // not palindrome
