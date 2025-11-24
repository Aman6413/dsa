// 10. Check if a String is a Rotation of Another
/*
Problem:
Check if one string is a rotation of another using only one string operation.

Example:
Input: A = "abcd", B = "cdab"
Output: true
*/

function checkRotation(a, b) {
    if(a.length !== b.length) {
        return false;
    }

    for(let i = 0; i < a.length; i++) {
        if(a.slice(i) + a.slice(0, i) === b) {
            return true;
        }
    }

    return false;
}

console.log(checkRotation('abcd', 'cdab'));