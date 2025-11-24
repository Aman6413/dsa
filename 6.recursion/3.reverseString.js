function reverseString(str) {
    if (!str || typeof str !== 'string') {
        return 'not good';
    }

    let res = '';

    for (let i = str.length - 1; i >= 0; i--) {
        res += str[i];
    }

    return res;
}

console.log(reverseString("yoyo master"));

function reverseStringRecursive(str) {
    if (str.length <= 1) {
        return str;
    }

    return reverseStringRecursive(str.slice(1)) + str[0];
}

console.log(reverseStringRecursive("yoyo master"));