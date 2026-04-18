//Arrays
const myArray = [];

//add elements to an array
myArray[0] = "Bravo";
myArray[1] = 1001;
myArray[2] = true;

//refer to an array
console.log(myArray);

myArray.push("Charlie");
myArray.push(3.14);

console.log(myArray);

//length of an array
console.log(myArray.length);

const lastItem = myArray.pop();

console.log(myArray);
console.log(lastItem);

myArray.unshift("Alpha");
console.log(myArray);

const newLength = myArray.unshift("Delta");
console.log(myArray);
console.log(newLength);

const newLength2 = myArray.pop();
console.log(myArray);
console.log(newLength2);

const newLength3 = myArray.shift();
console.log(myArray);
console.log(newLength3);

const newLength4 = myArray.push("Echo");
console.log(myArray);
console.log(newLength4);

console.log(myArray[0]);
console.log(myArray[1]);
console.log(myArray[2]);
console.log(myArray[3]);
console.log(myArray[4]);

const firstItem = myArray[0];
console.log(firstItem);

//Remove an item from an array in a specific position- undesirable method

delete myArray[4];
console.log(myArray);

console.log(myArray[4]);

//Use splice to remove an item from an array in a specific position- desirable method

myArray.splice(2, 1, 42);
console.log(myArray);
console.log(myArray[2]);

//Arrays
const myArray = ["A", "B", "C", "D", "E", "F"];


const newArray = myArray.slice(2, 5);
console.log(newArray); */

const myArray = ["A", "B", "C", "D", "E", "F"];

myArray.reverse();
console.log(myArray);


//Join
const myArray = ["A", "B", "C", "D", "E", "F"];

const newString = myArray.join();

console.log(newString);


//Split
const myArrayA = ["A", "B", "C"] 
const myArrayB = ["D", "E", "F"];

const newArray = myArrayB.concat(myArrayA);

console.log(newArray);

//Spread operator
const myArrayA = ["A", "B", "C"];
const myArrayB = ["D", "E", "F"];

const newArray = [...myArrayA, ...myArrayB];

console.log(newArray);

//Nested arrays
const equipShelfA = ["baseball", "basketball", "football"];
const equipShelfB = ["tennis", "golf", "hockey"];

const clothesShelfA = ["tank tops", "t-shirts", "sweatshirts"];
const clothesShelfB = ["jeans", "shorts", "sweatpants"];

console.log(equipShelfA[1]);
//or
console.log(clothesShelfB[0]);

//Arrays for two dimensional arrays
const equipDept = [equipShelfA, equipShelfB];
const clothesDept = [clothesShelfA, clothesShelfB];

console.log(equipDept[0][1]);
console.log(clothesDept[1][0]);

//Arrays for three dimensional arrays

const sportsStore = [equipDept, clothesDept];

console.log(sportsStore[0][0][1]);
console.log(sportsStore[1][0][2]);