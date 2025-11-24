// 5. Longest Subarray with Equal 0s and 1s
/*
Problem:
Given a binary array, return the length of the longest subarray with equal number of 0s and 1s.

Example:
Input: [0,1,0,1,0,1,1]
Output: 6
*/

function longestSub(arr) {
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] === 0) {
            arr[i] = -1;
        }
    }

    let map = {0: -1};
    let count = 0, sum = 0;

    for(let i = 0; i < arr.length; i++) {
        sum += arr[i];

        if(sum in map) {
            count = Math.max(count, i - map[sum]);
        }else {
            map[sum] = i;
        }
    }

    return count;
}

console.log(longestSub([0,1,0,1,0,1,1]));