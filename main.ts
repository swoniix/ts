// let firstName: string = "Tom";
// let age: number = 28;
// let info: string = `Имя ${firstName}    Возраст: ${age}`;
// console.log(info);  // Имя Tom    Возраст: 28
// 
/*
4. Написать программу, которая предлагает пользователю ввести сумму денежного вклада в гривнах, а также процент годовых, которые выплачивает банк. Определить сумму денег, 
выплачиваемых банком вкладчику каждый месяц.
2. Сколько товара ценой Y можно купить на Х гривен и сколько получить сдачи?
3. Написать программу, которая переводит фунты в килограммы. Один фунт – 405.9 грамма задается в программе как константа. 
4. Ввести длину, ширину и высоту комнаты. Подсчитать, сколько краски уйдет на покраску стен этой комнаты, если на 1м2 стены приходится 0.5 литра краски 
и 20% поверхности стен занимают окна и двери. 

    ----- Функции -- передаем строго типизированные параметры 
6. Написать функцию, которая возвращает куб числа.
7. Написать функцию для нахождения наибольшего из двух чисел. 
8. Написать функцию, которая возвращает истину, если передаваемое значение положительное и ложь, если отрицательное.
9. Написать функцию, которая в зависимости от выбора пользователя вызывает функции сложения, произведения, вычитания, деления двух чисел
 (эти функции тоже нужно написать самостоятельно).
10. Написать функцию, выводящую на экран прямоугольник с высотой N и шириной K.
11. Написать функцию, которая проверяет, является ли переданное ей число простым? 
Число называется простым, если оно делится без остатка только на себя и на единицу.
12. Написать функцию, вычисляющую факториал переданного ей числа.
13. Написать функцию, которая принимает два параметра: основание степени и показатель степени, и вычисляет степень числа на основе полученных данных.
14. Написать функцию, которая получает в качестве параметров 2 целых числа и возвращает сумму чисел из диапазона между ними.
15. Число называется совершенным, если сумма всех его делителей равна ему самому. Напишите функцию поиска таких чисел во введенном интервале.
16. Написать функцию, проверяющую является ли переданный ей параметр алфавитно-цифровым.
17. Написать функцию, которая определяет, является ли «счастливым» шестизначное число.

*/
//1
let sum =1000;
let precent = 10;
let profit = sum *(precent/1000);
console.log("Sum: ", profit)
//2
let money = 550
let price =120
let count = Math.floor(money /price)
let change = money % price
console.log("Count: ", count)
console.log("Change: ", change)
//4
let lenth = 5
let width = 4
let height = 3
let wallArea = 2*(lenth * height +width *height)
let Area_WW = wallArea * 0.8
let paint = Area_WW * 0.5
console.log("Paint (l): ", paint)
//6
function cube(n: number):number
{
    return n**3
}
//7
function maX(a: number, b: number): number {
    return a > b ? a : b
}
//8
function isPos(n: number): boolean
{
    return n >0
}
//9
function calc(a: number, b:number, option: string): number|null
{
    switch(option)
    {
        case '+': return a+b
        case '-': return a-b
        case'/': return a/b
        case '*': return a*b
        default: return null;
    }
}
//10
function rectangle(height: number, width: number): void{
    for(let i=0; i<height;i++)
    {
        console.log('*'.repeat(width))
    }
}
//11
function isprime(n: number): boolean
{
    for(let i=2; i<= Math.sqrt(n);i++)
    {
        if(n % i)
            return false
    }
    return true
} 
//12
function factorial(n: number): number
{
    let result =1
    for(let i=2;i<=n;i++)
    {
        result *=i
    }
    return result
}
//13
function poW(num: number, exp: number): number
{
    return num ** exp
}
//14
function sumR(a: number, b:number): number
{
    let sum =0
    let start = Math.min(a,b)
    let end = Math.max(a,b)
    for(let i=start; i<=end;i++)
    {
        sum+=i
    }
    return sum
}
//16
function isN(str: string): boolean
{
    return /^[0-9]+$/.test(str)
}
//17
function isLucky(n:number): boolean{
    let str=n.toString()
    if(str.length !==6)
        return false
    let sum1 = +str[0] + +str[1]+ +str[2]
    let sum2 = +str[3] + +str[4]+ +str[5]
    return sum1===sum2
}