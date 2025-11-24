// 13. Check if Characters Can Be Rearranged to Form Palindrome
/*
Problem:
Return true if characters of the string can be rearranged to form a palindrome.

Example:
Input: "civic"
Output: true
Input: "ivicc"
Output: true
Input: "hello"
Output: false
*/

function checkRearrangePalindrome(str) {
    let map = {};
    for(let ch of str) {
        if(map[ch]) {
            map[ch]++;
        }else {
            map[ch] = 1;
        }
    }

    let count = 0;
    for(let key in map) {
        if(map[key] % 2 === 1) {
            count++;
        }

        if(count > 1) {
            return false;
        }
    }

    return true;
}

console.log(checkRearrangePalindrome('ivicc'));