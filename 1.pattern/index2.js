let n = 5;

/*
    *
    * *
    * * *
    * * * *
    * * * * *
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }


/*
    1
    1 2
    1 2 3
    1 2 3 4
    1 2 3 4 5
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += col + ' ';
//     }
//     console.log(str);
// }


/*
    1
    2 2
    3 3 3
    4 4 4 4
    5 5 5 5 5
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += row + ' ';
//     }
//     console.log(str);
// }


/*
    1
    2 1
    3 2 1
    4 3 2 1
    5 4 3 2 1
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = row; col >= 1; col--) {
//         str += col + ' ';
//     }
//     console.log(str);
// }


/*
    a
    b b
    c c c
    d d d d
    e e e e e
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     let char = String.fromCharCode(97 + row - 1);
//     for(let col = 1; col <= row; col++) {
//         str += char + ' ';
//     }
//     console.log(str);
// }


/*
    * * * * *
    * * * *
    * * *
    * *
    * 
*/


// for(let row = n; row >= 1; row--) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }


/*
    1 2 3 4 5
    1 2 3 4
    1 2 3
    1 2
    1
*/


// for(let row = n; row >= 1; row--) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += col + ' ';
//     }
//     console.log(str);
// }


/*
    1
    1 2
    1 2 3
    1 2 3 4
    1 2 3 4 5
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += col + ' ';
//     }
//     console.log(str);
// }


/*
    5
    5 4
    5 4 3
    5 4 3 2
    5 4 3 2 1
*/


for(let row = 1; row <= n; row++) {
    let str = '';
    for(let col = n; col >= n - (row - 1); col--) {
        str += col + ' ';
    }
    console.log(str);
}