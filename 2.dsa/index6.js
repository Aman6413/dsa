// 3. Find Duplicates in a String and Print Words with Vowels in Alphabetical Order
/*
Problem:
Given a string, print duplicate words and then print all words that contain vowels in alphabetical order.

Example:
Input: "this is a test and this is simple"
Output:
Duplicates: this, is
Vowel words: a, and, is, simple, test, this
*/

function dublicatesAndVowels(str) {
    let duplicates = [];
    let vowels = new Set();

    let words = str.split(' ');
    let map = {};

    for(let word of words) {
        if(!map[word]) {
            map[word] = 1;
        }else {
            map[word]++;
            if(map[word] === 2) {
                duplicates.push(word);
            }
        }
    }

    for(let word of words) {
        if(vowels.has(word)) {
            continue;
        }

        for (let ch of word) {
            if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
                vowels.add(word);
                break;
            }
        }
    }

    return [duplicates, Array.from(vowels).sort()];
}

console.log(dublicatesAndVowels("this is a test and this is simple"));