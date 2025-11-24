// 4. Count Subarrays with Sum = K
/*
Problem:
Given an array and integer K, count how many subarrays sum up to exactly K.

Example:
Input: arr = [1,1,1], K = 2
Output: 2
*/

function countSub(arr, k) {
    let prefixSums = { 0: 1 };  // base case: sum 0 occurred once
    let sum = 0, count = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];

        // check if (sum - k) occurred before
        if ((sum - k) in prefixSums) {
            count += prefixSums[sum - k];
        }

        // update prefix sum frequency
        if (sum in prefixSums) {
            prefixSums[sum]++;
        } else {
            prefixSums[sum] = 1;
        }
        console.log(prefixSums, count);
    }

    return count;
}

console.log(countSub([1,1,1], 2));