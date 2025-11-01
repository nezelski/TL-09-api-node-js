//Task 1
let numbersArray = [5,12,3,18,74];
for (let i = 0; i < numbersArray.length; i++) {
    console.log(numbersArray[i]);
}

//Task 2
let numArray = [2,3,1,5,7];
let sum = 0;
for (let i = 0; i < numArray.length; i++) {
    sum += numArray[i];
}
console.log(sum);

//Task 3
let numb = [3,6,4];
let numbDouble:number[] = [];
for (let i = 0; i < numb.length; i++) {
    numbDouble.push(numb[i]*2);
}
console.log(numbDouble);

//Task 4
let numb1 = [12,9,46];
for (let i = numb1.length - 1; i >= 0; i--) {
    console.log(numb1[i]);
}