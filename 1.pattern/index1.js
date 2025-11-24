let n = 5;

/* 1. 
   * * * * *
   * * * * *
   * * * * * 
   * * * * * 
   * * * * * 
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let column = 1; column <= n; column++) {
//         str += '* ';
//     }
//     console.log(str);
// }


/* 2. 
   10 10 10 10 10
   10 10 10 10 10
   10 10 10 10 10
   10 10 10 10 10
   10 10 10 10 10 
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let column = 1; column <= n; column++) {
//         str += '10 ';
//     }
//     console.log(str);
// }


/* 3. 
   1 1 1 1 1 
   2 2 2 2 2 
   3 3 3 3 3 
   4 4 4 4 4  
   5 5 5 5 5  
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let column = 1; column <= n; column++) {
//         str += row + ' ';
//     }
//     console.log(str);
// }


/* 4. 
   1 2 3 4 5
   1 2 3 4 5
   1 2 3 4 5
   1 2 3 4 5
   1 2 3 4 5 
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let column = 1; column <= n; column++) {
//         str += column + ' ';
//     }
//     console.log(str);
// }


/* 5. 
    1 4 9 16 25
    1 4 9 16 25
    1 4 9 16 25
    1 4 9 16 25
    1 4 9 16 25
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let column = 1; column <= n; column++) {
//         str += column ** 2 + ' ';
//     }
//     console.log(str);
// }


/* 6. 
    5 4 3 2 1
    5 4 3 2 1
    5 4 3 2 1
    5 4 3 2 1
    5 4 3 2 1
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let column = n; column >= 1; column--) {
//         str += column + ' ';
//     }
//     console.log(str);
// }


/* 7. 
    a a a a a
    b b b b b
    c c c c c
    d d d d d
    e e e e e
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     let char = String.fromCharCode(97 + row - 1);
//     for(let column = 1; column <= n; column++) {
//         str += char + ' ';
//     }
//     console.log(str);
// }


/* 8. 
    a b c d e
    a b c d e
    a b c d e
    a b c d e
    a b c d e
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let column = 1; column <= n; column++) {
//         let char = String.fromCharCode(97 + column - 1);
//         str += char + ' ';
//     }
//     console.log(str);
// }


/* 8. 
    1 2 3 4 5
    6 7 8 9 10
    11 12 13 14 15
    16 17 18 19 20
    21 22 23 24 25
*/


let count = 0;
for(let row = 1; row <= n; row++) {
    let str = '';
    for(let j = 1; j <= n; j++) {
        count++;
        str += count + ' ';
    }
    console.log(str);
}