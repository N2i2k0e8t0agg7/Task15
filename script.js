// ASSIGNMENT: Arrays and Functions
// Dummy arrays for testing
let testArray1 = [4, 8, 2, 11, 6, 7, 10];
let testArray2 = [1, 3, 5, 7];
let testArray3 = [2, 4, 6, 8];
let testArray4 = [];
let testArray5 = [-5, -2, -10, -1];

// Function 1: Find Maximum Number
// Arrow Function
// Finds the maximum number in an array
const findMaximumNumber = (array) => {
    if (!Array.isArray(array) || array.length === 0) {
        return "Invalid or empty array";
    }
    let maxValue = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > maxValue) {
            maxValue = array[i];
        }
    }
    return maxValue;
};

// Function 2: Calculate Sum of Elements
// Anonymous Function
// Calculates the sum of all elements in an array
const calculateArraySum = function (array) {
    if (!Array.isArray(array) || array.length === 0) {
        return "Invalid or empty array";
    }
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum;
};

// Function 3: Count Odd Numbers
// Regular Function
// Counts the number of odd numbers in an array
function countOddNumbers(array) {
    if (!Array.isArray(array) || array.length === 0) {
        return "Invalid or empty array";
    }
    let oddCount = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 !== 0) {
            oddCount++;
        }
    }
    return oddCount;
}

// Test Section
console.log("======================================");
console.log("ARRAYS AND FUNCTIONS ASSIGNMENT");
console.log("======================================");

// Test Array 1
console.log("Test Array 1:", testArray1);
console.log(`Maximum number: ${findMaximumNumber(testArray1)}`);
console.log(`Sum of all elements: ${calculateArraySum(testArray1)}`);
console.log(`Count of odd numbers: ${countOddNumbers(testArray1)}`);
console.log("--------------------------------------");

// Test Array 2
console.log("Test Array 2:", testArray2);
console.log(`Maximum number: ${findMaximumNumber(testArray2)}`);
console.log(`Sum of all elements: ${calculateArraySum(testArray2)}`);
console.log(`Count of odd numbers: ${countOddNumbers(testArray2)}`);
console.log("--------------------------------------");

// Test Array 3
console.log("Test Array 3:", testArray3);
console.log(`Maximum number: ${findMaximumNumber(testArray3)}`);
console.log(`Sum of all elements: ${calculateArraySum(testArray3)}`);
console.log(`Count of odd numbers: ${countOddNumbers(testArray3)}`);
console.log("--------------------------------------");

// Test Array 4 (Empty Array)
console.log("Test Array 4:", testArray4);
console.log(`Maximum number: ${findMaximumNumber(testArray4)}`);
console.log(`Sum of all elements: ${calculateArraySum(testArray4)}`);
console.log(`Count of odd numbers: ${countOddNumbers(testArray4)}`);
console.log("--------------------------------------");

// Test Array 5 (Negative Numbers)
console.log("Test Array 5:", testArray5);
console.log(`Maximum number: ${findMaximumNumber(testArray5)}`);
console.log(`Sum of all elements: ${calculateArraySum(testArray5)}`);
console.log(`Count of odd numbers: ${countOddNumbers(testArray5)}`);
console.log("======================================");