// Problem 2: Length of Longest Valid Parentheses Substring

/* Problem (in easy words):
   You're given a string with just '(' and ')'.
   Your task is to find the length of the longest substring which forms a valid (balanced)
   set of parentheses.
   Substring means it should be continuous. 
   
   Input: "(()"
   Output: 2  
   → Because "()" is the longest valid part.

   Input: ")()())"
   Output: 4  
   → Because "()()" is the longest valid part.
*/

function longestValid(str) {
    let open = 0, close = 0, maxCount = 0;

    for(let i = 0; i < str.length; i++) {
        if(str[i] === '(') {
            open++;
        }else {
            close++;
        }

        if(open === close) {
            maxCount = Math.max(maxCount, 2 * close)
        }

        if(close > open) {
            open = 0;
            close = 0;
        }
    }

    open = 0;
    close = 0;
    for(let i = str.length - 1; i >= 0; i--) {
        if(str[i] === '(') {
            open++;
        }else {
            close++;
        }

        if(open === close) {
            maxCount = Math.max(maxCount, 2 * open)
        }

        if(open > close) {
            open = 0;
            close = 0;
        }
    }

    return maxCount;
}

console.log(longestValid("(()"));
console.log(longestValid(")()())"));
console.log(longestValid(")()())()()("));