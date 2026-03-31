

module.exports.min = function (a,b) {
    return a < b ? a : b;
}

module.exports.power = function (uno,dos) {
    //return uno ** dos;
    return Math.pow(uno, dos);
}

module.exports.calculador = function (n,m,operator) {
    switch(operator){
        case '+': return n + m;
        case '-': return n - m;
        case '/': return m !== 0 ? n / m : null;
        case '*': return n * m;
        default: return null;
    }
}

module.exports.isPrime = function (num) {
    if(num<2) return false;
    for(let i = 2; i <= Math.sqrt(num); i++){
        if(num % i === 0) return false;
    }
    return true;
}

module.exports.multi = function (n) {
    const result = [];
    for (let i=1; i<=10; i++) {
        result.push(`${n} * ${i} = ${n*i}`);
    }
    return result;
}

module.exports.noSe = function (d, k) {
    if (k === 0) return null;
    return d % k;
}

module.exports.sum = function() {
    let accum = 0;
    for(let i = 0; i < arguments.length; i++) {
        accum += arguments [i];
    }
    return accum;
}

module.exports.max = function (...numbers) {
    return Math.max(...numbers);
}

module.exports.inRange = function(start,end,isEven) {
    const result = [];
    for (let i = start; i <= end; i++) {
        if (isEven && i % 2 === 0) {
            result.push(i);
        } else if (!isEven && i % 2 !==0) {
            result.push(i);
        }
    }
    return result;
}