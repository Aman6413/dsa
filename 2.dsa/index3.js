// 2. Count MegaPrime Numbers in Range
/*
Problem:
Count how many numbers in a given range [L, R] are prime and have only prime digits (2, 3, 5, 7).

Example:
Input: L = 1, R = 100
Output: 8
*/

// function isPrime(n) {
//     if(n <= 1) {
//         return false;
//     }

//     for(let i = 2; i * i <= n; i++) {
//         if(n % i === 0) {
//             return false;
//         }
//     }

//     return true;
// }

function isDigitsPrime(n) {
    if(n < 10) {
        return true;
    }

    let str = String(n);
    let set  = new Set(['2', '3', '5', '7']);

    for(let ch of str) {
        if(!set.has(ch)) {
            return false;
        }
    }

    return true;
}

function countMega(l, r) {
    let isPrime = new Array(r + 1).fill(true);
    isPrime[0] = isPrime[1] = false;
    for(let i = 2; i <= r; i++) {
        for(let j = 2; j * j <= i; j++) {
            if(i % j === 0) {
                isPrime[i] = false;
                break;
            }
        }
    }

    let count = 0;

    for(let i = l; i <= r; i++) {
        if(isPrime[i] && isDigitsPrime(i)) {
            count++;
        }
    }

    return count;
}

console.log(countMega(1, 100));

/*
Balanced Prime/Non-Prime Subarrays

Circular Primes

Prime Digit Sums

Maximum Prime Gap

Twin Primes in Range
*/