class calculator {
    run (a,b,op) {
        if(op === '+') return a + b;
        if(op === '-') return a - b;
        if(op === '*') return a * b;
        if(op === '/') return b === 0 ? 'Error' : a / b;
        if(op === '%') return a % b;
        
        return "Invalid operator";
    }
}

const c = new calculator();
console.log(c.run(10,5,'+'));
console.log(c.run(10,5,'-'));
console.log(c.run(10,5,'*'));
console.log(c.run(10,5,'/'));
console.log(c.run(10,5,'%'));
console.log(c.run(10,5,'^'));