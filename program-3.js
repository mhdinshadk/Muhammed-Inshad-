function oddSeries(a) {
  if (a < 1 || !Number.isInteger(a)) return "Invalid";

  let count = a % 2 === 0 ? a - 1 : a;
  let res = "";

  for (let i = 1; i <= count; i++) {
    res += (i > 1 ? ", " : "") + (2 * i - 1);
  }

  return res;
}

console.log(oddSeries(1));
console.log(oddSeries(2)); 
console.log(oddSeries(3)); 
console.log(oddSeries(4)); 
console.log(oddSeries(5)); 