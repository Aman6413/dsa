// Given 2 arrays, create a function that let's a user know (true/false) whether these two arrays contain any common items
//For Example:
// let array1 = ['a', 'b', 'c', 'x'];
// let array2 = ['z', 'y', 'i'];
//should return false.
//-----------
let array1 = ['a', 'b', 'c', 'x'];
let array2 = ['z', 'y', 'x'];
//should return true.

// 2 parameters - arrays - no size limit
// return true or false

function containCommon(array1, array2) {
    for(let i = 0; i < array1.length; i++) {
        for(let j = 0; j < array2.length; j++) {
            if(array1[i] === array2[j]) {
                return true;
            }
        }
    }

    return false;
}
// O(a * b)
// O(1) - Space complexity

function containCommon2(array1, array2) {
    // loop through first array and create object where properties === items in the array
    let map = {};
    for(let i = 0; i < array1.length; i++) {
        if(!map[array1[i]]) {
            map[array1[i]] = true;
        }
    }

    // loop through second array and check if item in second array exists on created object. 
    for(let i = 0; i < array2.length; i++) {
        if(map[array2[i]]) {
            return true;
        }
    }

    return false;
}
// O(a + b)
// O(a)

function containCommon3(array1, array2) {
    return array1.some(item => array2.includes(item));
}

// console.log(containCommon(array1, array2));
console.log(containCommon2(array1, array2));
// console.log(containCommon3(array1, array2));