// 8. Check if Two Strings are Isomorphic
/*
Problem:
Two strings are isomorphic if characters in s1 can be replaced to get s2. Check this condition.

Example:
Input: s1 = "egg", s2 = "add"
Output: true
*/

function isomorphic(s1, s2) {
    if(s1.length !== s2.length) {
        return false;
    }

    let map1 = {}, map2 = {};

    for(let i = 0; i < s1.length; i++) {
        if(!map1[s1[i]]) {
            map1[s1[i]] = s2[i];
        }
        if(!map2[s2[i]]) {
            map2[s2[i]] = s1[i];
        }
        if(map1[s1[i]] !== s2[i] || map2[s2[i]] !== s1[i]) {
            return false;
        }
    }

    return true;
}

console.log(isomorphic('egg', 'add'));