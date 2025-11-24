// Write two functions that finds the factorial of any number. One should use recursive, the other should just use a for loop
function findFactorialRecursive(number) {
    if(number === 0 || number === 1) {
        return 1;
    }

    return number * findFactorialRecursive(number - 1);
}
//O(n)

function findFactorialIterative(number) {
    let answer = 1;

    for(let i = 2; i <= number; i++) {
        answer *= i;
    }

    return answer;
}
//O(n)

console.log(findFactorialRecursive(5));
console.log(findFactorialIterative(5));