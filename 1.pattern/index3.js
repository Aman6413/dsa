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
//     for(let col = 1; col <= n - row; col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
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
//     for(let col = 1; col <= n - row; col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += row + ' ';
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
//     for(let col = 1; col <= n - row; col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += col + ' ';
//     }
//     console.log(str);
// }


/*
          A
        A B
      A B C
    A B C D
  A B C D E
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= n - row; col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         let name = String.fromCharCode(65 + col - 1);
//         str += name + ' ';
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
//     for(let col = 1; col <= n - row; col++) {
//         str += '  ';
//     }
//     for(let col = row; col >= 1; col--) {
//         str += col + ' ';
//     }
//     console.log(str);
// }

/*
  1
  3 2
  4 5 6
  10 9 8 7
  11 12 13 14 15
*/

let num = 1
for(let row = 1; row <= n; row++) {
  let str = '';
  if(row % 2 === 1) {
    for(col = 1; col <= row; col++) {
      str += num + ' ';
      num++;
    }
  }else {
    let start = num + row - 1
    for(col = 1; col <= row; col++) {
      str += start + ' ';
      start--;
    }
    num += row
  }
  console.log(str);
}