// 6. Find All Anagram Start Indices
/*
Problem:
Given strings s and p, find all the start indices in s where p's anagram is present.

Example:
Input: s = "cbaebabacd", p = "abc"
Output: [0, 6]
*/

function anagramStart(s, p) {
    let res = [];

    let map = {};
    for(let ch of p) {
        if(map[ch]) {
            map[ch]++;
        }else {
            map[ch] = 1;
        }
    }

    for(let i = 0; i <= s.length - p.length; i++) {
        let tmp = {...map};
        let tmp1 = true;

        for(let j = i; j < i + p.length; j++) {
            if(tmp[s[j]] > 0) {
                tmp[s[j]]--;
            }else {
                tmp1 = false;
                break;
            }
        }

        if(tmp1) {
            res.push(i);
        }
    }

    return res;
}

console.log(anagramStart("cbaebabacd", "abc"));