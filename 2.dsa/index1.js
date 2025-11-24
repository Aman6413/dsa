// 1. Count Minimum Reversals to Make Brackets Balanced
/*
Problem:
Given a string of '{' and '}', find the minimum number of reversals required to make the string balanced.

Example:
Input: "}{{}}{{{"
Output: 3
*/

function minReversals(str) {
    if(str.length % 2 === 1) {
        return -1;
    }
    
    let stack = [];
    for(let i = 0; i < str.length; i++) {
        if(str[i] === '{') {
            stack.push(str[i]);
        }else {
            if(stack[stack.length - 1] === '{') {
                stack.pop();
            }else {
                stack.push(str[i]);
            }
        }
    }

    let open = 0, close = 0;

    for(let ch of stack) {
        if(ch === '{') {
            open++;
        }else {
            close++;
        }
    }

    return Math.ceil(open / 2) + Math.ceil(close / 2);
}

function minReversals2(str) {
    if(str.length % 2 === 1) {
        return -1;
    }

    let open = 0, close = 0;
    for(let ch of str) {
        if(ch === '{') {
            open++;
        }else {
            if(open > 0) {
                open--;
            }else {
                close++;
            }
        }
    }

    return Math.ceil(open / 2) + Math.ceil(close / 2);
}

console.log(minReversals("}{{}}{{{"));
console.log(minReversals2("}{{}}{{{"));