const { ValidationError } = require("./exeptions");
let {first,second,isPrime,factorial} = require ("./main");

test('Вывести # столько раз,сколько указал пользователь.', () => {
    expect(first(5)).toBe("#####");
    expect(first(0)).toBe("");
    expect(() => {first(-1)}).toThrow(ValidationError);
    expect(first("1")).toBe("#");
    expect(() => {first("aaa")}).toThrow(ValidationError);
});

test(`Вывести все числа от 1 до 100,которые
кратные указанному пользователем числу.`, () => {
    expect(second(10)).toEqual([
        10,20,30,40,50,60,70,80,90,100
    ]);
    expect(second(11)).toEqual([
        11,22,33,44,55,66,77,88,99
    ]);

});

test(`Запросить число и проверить,
простое ли оно. Простое число делится без
остатка только на себя и на единицу.`, () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(3)).toBe(true);
    expect(isPrime(5)).toBe(true);
    expect(isPrime(7)).toBe(true);
    expect(isPrime(11)).toBe(true);
    expect(isPrime(13)).toBe(true);
    expect(isPrime(97)).toBe(true);
    expect(isPrime('17')).toBe(true);
    expect(isPrime(2)).toBe(true);
    expect(isPrime(0)).toBe(true);
    expect(isPrime(1)).toBe(true);
    expect(() => {isPrime('aaa')}).toThrow(ValidationError);
})

test(`Посчитать факториал введеного пользователем числа.`, () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(1)).toBe(1);
    expect(factorial(2)).toBe(2); 
    expect(factorial(3)).toBe(6); 
    expect(factorial(4)).toBe(24); 
    expect(factorial(5)).toBe(120)
    expect(factorial(6)).toBe(720);
    expect(() => {factorial('aaa')}).toThrow(ValidationError);
    expect(() => {factorial(-1)}).toThrow(ValidationError);
})