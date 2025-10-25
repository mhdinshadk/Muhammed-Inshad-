function oddSeries(a) {
    if(!Number.isInteger(a) || a < 1) return 'Input must be a positive integer';
    let result = [];
    for(let n = 1; n <= a; n++) {
        result.push(2 * n - 1);
    }
    return result;
}

console.log(oddSeries(4)); 