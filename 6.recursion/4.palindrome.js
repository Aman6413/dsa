function palindromIterative(str) {
    let tmp = str.length - 1;
    for(let i = 0; i < str.length / 2; i++) {
        if(str[i] !== str[tmp]) {
            return false;
        }
        tmp--;
    }
    return true;
}

function palindromRecursion(str, left = 0, right = str.length - 1) {
    if(left >= right) {
        return true;
    }

    if(str[left] !== str[right]) {
        return false;
    }

    return palindromRecursion(str, left + 1, right - 1);
}

console.log(palindromIterative('naman'));
console.log(palindromRecursion('naman'));