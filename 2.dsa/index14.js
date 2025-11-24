function maxSumSubarrayCircular(arr) {
    let res = [...arr, ...arr];

    let maxSum = -Infinity;
    for(let i = 0; i < arr.length; i++) {
        let sum = 0;
        for(let j = i; j < i + arr.length; j++) {
            sum += res[j];
            maxSum = Math.max(maxSum, sum);
        }
    }

    return maxSum;
}

// function maxSumSubarrayCircular2(arr) {
//     let res = [...arr, ...arr];

//     let maxSum = res[0];
//     let sum = res[0];
//     let count = 1;

//     for(let i = 1; i < res.length; i++) {
//         if(count === arr.length) {
//             sum = res[i];
//             count = 1;
//         }else {
//             sum += res[i];
//             count++;
//         }

//         maxSum = Math.max(maxSum, sum);
//     }

//     return maxSum;
// }

console.log(maxSumSubarrayCircular([-2, -3, -1]));
// console.log(maxSumSubarrayCircular2([-2, -3, -1]));