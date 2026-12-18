// function getFirst(arr) {
//     return arr[0];
// }

//O(1) — Constant
// function getFirst(arr) {
//     return arr[0];
// }

//O(log n) — Logarithmic
// function binarySearch(arr, target) {
//     let left = 0;
//     let right = arr.length - 1;

//     while (left <= right) {
//         let mid = Math.floor((left + right) / 2);

//         if (arr[mid] === target) return mid;

//         if (arr[mid] < target) left = mid + 1;
//         else right = mid - 1;
//     }
//     return -1;
// }

//O(n) — Linear

// function printArray(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         console.log(arr[i]);
//     }
// }

// O(n log n) — Linearithmic
// arr.sort((a, b) => a - b);

//O(n²) — Quadratic

// function printPairs(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = 0; j < arr.length; j++) {
//             console.log(arr[i], arr[j]);
//         }
//     }
// }

//O(2ⁿ) — Exponential
// function fibonacci(n) {
// //     if (n <= 1) return n;

// //     return fibonacci(n - 1) +
// //            fibonacci(n - 2);
// // }

//O(1) space
// function sum(arr) {
//     let total = 0;

//     for (let i = 0; i < arr.length; i++) {
//         total += arr[i];
//     }

//     return total;
// }

// O(n) space
// function doubleArray(arr) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         result.push(arr[i] * 2);
//     }

//     return result;
// }