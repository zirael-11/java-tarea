let { ValidationError } = require("./exeptions");

module.exports.first = function (n) {
    if (n < 0) {
        throw new ValidationError("Значение не должно быть отрицательным!")
    }

    if (typeof n === "string" && !/\d/.test(n)) {
        throw new ValidationError("Значение должно быть числом!");
    }
    let counter = 0;
    let accum = "";
    while (counter < n) {
        accum += "#";
        counter++;
    }
    return accum;
}

module.exports.second = function (n) {
    let accum = [];
    for (let i = n; i <= 100; i = i + n) {
        accum.push(i);
    }
    return accum;
}

module.exports.isPrime = function isPrime(n) {
    n = +n;
    if (isNaN(n)) {
        throw new ValidationError('Значение должно быть числом!');
    }
    if (n <= 1) {
        return true;
    }
    for (let i = 4; i <= n / 2; i++) {
        if (n % i === 0) {
            return false
        }
    }
    return true
}

module.exports.factorial = function factorial(n) {
    n = +n;
    if (isNaN(n)) {
        throw new ValidationError('Значение должно быть числом!');
    }
    if (!Number.isInteger(n) || n < 0) {
        throw new ValidationError('Число должно быть неотрицательным!');
    }
    if (n === 0 || n === 1) return 1;
    let result = 1;
        for (let i = 2; i <= n; i++) {
    result *= i;
}
    return result;
}





module.exports.min = function min(a,b) {
    return a < b ? a : b;
}

