//Task 1
let  numbers3 = [3,8,34,23,89,125,5,7,29];
let maxNum = 3;
for (let i = 0; i < numbers3.length; i++) {
    if (maxNum < numbers3[i]) maxNum = numbers3[i];
}
console.log(maxNum);

//Task 2
let numbers4 = [65,34,137,231,23,843,654,35,98,56,78,31,54,567,1,43];
let minNumb = 65;
for (let i = 0; i < numbers4.length; i++) {
    if (minNumb > numbers4[i]) minNumb = numbers4[i];
}
console.log(minNumb);

//Task 3
let numbers5 = [32,3,8,10,43,35,63,46,82,33,38,77,99,98,56,55,31,29,27,67,75,43];
let countEven = 0;
for (let i = 0; i < numbers5.length; i++) {
    if(numbers5[i] % 2 === 0) countEven++;
}
console.log(countEven);

let countOdds = 0;
for (let i = 0; i < numbers5.length; i++) {
    if(numbers5[i] % 2 !== 0) countOdds++;
}
console.log(countOdds);

//Task 4
let numbers6 = [-3,-56,-234,5,4,-32,34,87,99,-54,0];
let numbers6Positive:number[] = [];
for (let i = 0; i < numbers6.length; i++) {
    if(numbers6[i] > 0) numbers6Positive.push (numbers6[i]);
}
console.log(numbers6Positive);