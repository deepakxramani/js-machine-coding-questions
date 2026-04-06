const fibonacciSeries = (num) => {
  let prev = 0;
  let curr = 1;

  //   Edge Cases when n = 1, or n = 2
  if (num >= 1) console.log(0);
  if (num >= 2) console.log(1);

  for (let i = num - 2; i > 0; i--) {
    let next = prev + curr;
    console.log(next);
    prev = curr;
    curr = next;
  }
};

fibonacciSeries(4);
