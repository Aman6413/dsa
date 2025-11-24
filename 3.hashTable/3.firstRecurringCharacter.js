//Google Question

//[2, 5, 1, 2, 3, 5, 1, 4, 2]
//return 2

//[2, 1, 1, 2, 3, 5, 1,2, 4]
//return 1

//[2, 3, 4, 5]
//return undefined

function firstRecurringCharacter(arr) {
    let map = {};

    for(let char of arr) {
        if(map[char]) {
            return char;
        }else {
            map[char] = true;
        }
    }

    return undefined;
}

function firstRecurringCharacter2(arr) {
    let minIndex = arr.length;

    for(let i = 0; i < arr.length - 1; i++) {
        for(let j = i + 1; j < arr.length; j++) {
            if(arr[i] === arr[j]) {
                if(j < minIndex) {
                    minIndex = j;
                }

                break;
            }
        }
    }

    if(minIndex === arr.length) {
        return undefined;
    }else {
        return arr[minIndex];
    }
}

// console.log(firstRecurringCharacter([2, 3, 4, 5]));
console.log(firstRecurringCharacter2([2, 3, 3, 2, 4, 5]));