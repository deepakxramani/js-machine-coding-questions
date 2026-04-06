const getFactorial = (num) => {
  let fact = 1;
  for (let i = num; i > 0; i--) {
    fact = fact * i;
  }
  console.log(fact);
};

getFactorial(3);
getFactorial(4);
getFactorial(5);
