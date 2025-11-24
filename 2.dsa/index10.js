// 9. Group Anagrams Together
/*
Problem:
Given an array of strings, group all anagrams together.

Example:
Input: ["eat", "tea", "tan", "ate", "nat", "bat"]
Output: [["eat","tea","ate"],["tan","nat"],["bat"]]
*/

function groupAnagrams(arr) {
    let map = {};

    for(let word of arr) {
        let sorted = word.split('').sort().join('');

        if(!map[sorted]) {
            map[sorted] = [];
        }

        map[sorted].push(word);
    }

    return Object.values(map);
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));