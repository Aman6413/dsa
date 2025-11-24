// Array is given and a sum also given. Return true if we can find pair with sum equal to target given sum, otherwise false.

// Native or Brute force
function checkSum(array, sum) {
    for(let i = 0; i < array.length - 1; i++) {
        for(let j = i + 1; j < array.length; j++) {
            if(array[i] + array[j] === sum) {
                return true;
            }
        }
    }
    
    return false;
}
// O(n^2)

// if array is in ascending order(sorted)
function checkSum2(array, sum) {
    let low = 0;
    let high = array.length - 1;
    
    while(low < high) {
        if(array[low] + array[high] < sum) {
            low++;
        }else if(array[low] + array[high] > sum) {
            high--;
        }else {
            return true;
        }
    }

    return false;
}
// O(n)

// if array is not sorted
function checkSum3(array, sum) {
    let set = new Set();
    for(let i = 0; i < array.length; i++) {
        if(set.has(array[i])) {
            return true;
        }

        set.add(sum - array[i]);
    }

    return false;
}
// O(n)
// we can't use array instead of set, otherwise the complexity will be O(n^2) because set.has() has O(1) time complexity.

// console.log(checkSum([1, 2, 4, 4], 8));
// console.log(checkSum([1, 2, 4, 4], 3));
console.log(checkSum3([1, 2, 4, 4], 8));