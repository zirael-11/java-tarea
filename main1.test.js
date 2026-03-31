// Function declaration
//function a (a,b) {
//    return a+b;
//}

//const { isPrime } = require("./main1");


// Function expression
//let b = function someName(a,b) {
//    return a + b;
//};



// Arrow function
//(a,b) => a+b;



// Function constructor
//let c = new Function("a","b", "return a+b"); 


let {min,power,multi,isPrime,calculador,noSe,sum,max, inRange} = require ("./main1");

test(`Написать функцию,которая принимает 
два числа и возвращает меньшее из них.`, () => {
    expect(min(10,15)).toBe(10);
});

test(`Написать функцию,которая возводит переданное число
в указанную степень`, () => {
    expect(power(2,3)).toBe(8);
});

test(`Написать функцию,которая принимает 2 числа и знак
(+-*/),считает пример и возвращает результат`, () => {
    expect(calculador(10,5,'+')).toBe(15);
    expect(calculador(10,5,'-')).toBe(5);
    expect(calculador(10,5,'*')).toBe(50);
    expect(calculador(10,5,'/')).toBe(2);
});

test(`Написать функцию,которая проверяет,является
ли число простым`, () => {
    expect(isPrime(7)).toBe(true);
    expect(isPrime(8)).toBe(false);
});

test(`Написать функцию,которая принимает число и выводит
таблицу умножения для этого числа.Вызовите функцию
для всех чисел от 2 до 9`, () => {
    const tab = multi(2);
    expect(tab[0]).toBe('2 * 1 = 2');
});

test(`Написать функцию,которая реализует работу оператора %.
Функция принимает два параметра и возвращает остаток 
от деления первого параметра на второй. В функции использовать
только +-*/, оператор % не использовать.`, () => {
    expect(noSe(10,3)).toBe(1);
});

test(`Написать функцию,которая принимает от 1 до 5 чисел и 
возвращает их сумму.`, () => {
    expect(sum(1,2,3)).toBe(6);
    expect(sum(5)).toBe(5);
});

test(`Написать функцию,которая принимает от 1 до 5 чисел и
возвращает большее из них`, () => {
    expect(max(10)).toBe(10);             
    expect(max(1, 5, 3)).toBe(5);           
    expect(max(-1, -10, -5, 0, 2)).toBe(2);  
});

test(`Написать функцию,которая выводит все четные или нечетные
числа,в указанном пользователем диапозоне. Какие числа выводить,определяется
третьим параметром типа bool (true-false)`, () => {
    expect(inRange(1,10,true)).toEqual([2,4,6,8,10]);
    expect(inRange(1,10,false)).toEqual([1,3,5,7,9]);
});