let n = 5;

/*
            *
          * * *  
        * * * * *
      * * * * * * *    
    * * * * * * * * *
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= n - row; col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= 2 * row - 1; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }


/*
            1
          1 2 1  
        1 2 3 2 1
      1 2 3 4 3 2 2    
    1 2 3 4 5 4 3 2 1
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= n - row; col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += col + ' ';
//     }
//     for(let col = row - 1; col >= 1; col--) {
//         str += col + ' ';
//     }
//     console.log(str);
// }


/*
    * * * * * * * * *
      * * * * * * *
        * * * * *
          * * *
            *        
*/

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= row - 1; col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= 2 * (n - row) + 1; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }


/*
    * * * * * * * *
    * * *     * * *
    * *         * *
    *             *
    *             *
    * *         * *
    * * *     * * *
    * * * * * * * *
*/

n = 4;

// for(let row = n; row >= 1; row--) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     for(let col = 1; col <= 2 * (n - row); col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }

// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     for(let col = 1; col <= 2 * (n - row); col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }


/*
    *             *
    * *         * *
    * * *     * * *
    * * * * * * * *
    * * *     * * *
    * *         * *
    *             *
*/


// for(let row = 1; row <= n; row++) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     for(let col = 1; col <= 2 * (n - row); col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }

// for(let row = n - 1; row >= 1; row--) {
//     let str = '';
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     for(let col = 1; col <= 2 * (n - row); col++) {
//         str += '  ';
//     }
//     for(let col = 1; col <= row; col++) {
//         str += '* ';
//     }
//     console.log(str);
// }


/*
         *
       *   *
     *   *   *
   *   *   *   *
   *   *   *   *
     *   *   *
       *   *
         *
*/


for(let row = 1; row <= n; row++) {
    let str = '';
    for(let col = 1; col <= n - row; col++) {
        str += ' ';
    }
    for(let col = 1; col <= row; col++) {
        str += '* ';
    }
    console.log(str);
}

for(let row = n; row >= 1; row--) {
    let str = '';
    for(let col = 1; col <= n - row; col++) {
        str += ' ';
    }
    for(let col = 1; col <= row; col++) {
        str += '* ';
    }
    console.log(str);
}