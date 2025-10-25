function countMultiples(arr) {
  const result = {};
  for (let i = 1; i <= 9; i++) result[i] = 0;
  
  for (let num of arr) {
    for (let d = 1; d <= 9; d++) {
      if (num % d === 0) result[d]++;
    }
  }
  
  return result;
}

console.log(countMultiples([1,2,8,9,12,46,76,82,15,20,30]));