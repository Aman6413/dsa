// 12. Check if String Can Be Made Palindrome by Removing One Character
/*
Problem:
Return true if string can become a palindrome after deleting at most one character.

Example:
Input: "abca"
Output: true (remove 'b' or 'c')
*/

function checkMadePalindrome(str) {
    function checkPalindrome(s) {
        let last = s.length - 1;
        for(let i = 0; i < s.length / 2; i++) {
            if(s[i] !== s[last]) {
                return false;
            }

            last--;
        }

        return true;
    }

    for(let i = 0; i < str.length; i++) {
        if(checkPalindrome(str.slice(0, i) + str.slice(i + 1))) {
            return true;
        }
    }

    return checkPalindrome(str);
}

function checkMadePalindrome2(str) {
    function isPalindrome(s, left, right) {
        while (left < right) {
            if (s[left] !== s[right]) return false;
            left++;
            right--;
        }
        return true;
    }

    let left = 0, right = str.length - 1;

    while (left < right) {
        if (str[left] === str[right]) {
            left++;
            right--;
        } else {
            // Try skipping one character (either left or right)
            return isPalindrome(str, left + 1, right) || isPalindrome(str, left, right - 1);
        }
    }

    return true; // If already a palindrome
}

console.log(checkMadePalindrome('abca'));
console.log(checkMadePalindrome2('abca'));