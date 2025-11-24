// 7. Longest Substring with K Distinct Characters
/*
Problem:
Find the length of the longest substring with at most K distinct characters.

Example:
Input: s = "eceba", K = 2
Output: 3 (substring "ece")
*/

function longestSub(s, k) {
    let maxLength = 0, left = 0;
    let map = {};

    for(let right = 0; right < s.length; right++) {
        if(map[s[right]]) {
            map[s[right]]++;
        }else {
            map[s[right]] = 1;
        }

        while(Object.keys(map).length > k) {
            map[s[left]]--;
            if(map[s[left]] === 0) {
                delete map[s[left]];
            }

            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}

console.log(longestSub('eceba', 2));