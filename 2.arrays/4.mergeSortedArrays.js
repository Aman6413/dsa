function mergeSortedArrays(arr1, arr2) {
    //check input
    if(arr1.length === 0) {
        return arr2;
    }

    if(arr2.length === 0) {
        return arr1;
    }

    for(let i = 0; i < arr2.length; i++) {
        arr1.push(arr2[i]);
    }

    return arr1.sort((a, b) => a - b);
}

function mergeSortedArrays2(arr1, arr2) {
    //check input
    if(arr1.length === 0) {
        return arr2;
    }

    if(arr2.length === 0) {
        return arr1;
    }

    let mergedArray = [];
    let arr1Item = arr1[0];
    let arr2Item = arr2[0];
    let i = j = 1;

    while(arr1Item || arr2Item) {
        if(!arr2Item || arr1Item < arr2Item) {
            mergedArray.push(arr1Item);
            arr1Item = arr1[i];
            i++;
        }else {
            mergedArray.push(arr2Item);
            arr2Item = arr2[j];
            j++;
        }
    }

    return mergedArray;
}

// console.log(mergeSortedArrays([0, 3, 4, 31], [4, 6, 30]));
console.log(mergeSortedArrays2([0, 3, 4, 31], [4, 6, 30]));