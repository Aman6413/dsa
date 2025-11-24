//Create a function that reverses a string:
//'Hi my name is Aman' should be:
//'namA si eman ym iH'

function reverseStr(str) {
    //check input
    if(!str || typeof str !== 'string') {
        return 'not good';
    }

    return str.split('').reverse().join('');// or [...str].reverse().join('');
}

function reverseStr2(str) {
    //check input
    if(!str || typeof str !== 'string') {
        return 'not good';
    }

    let s = '';

    for(let i = str.length - 1; i >= 0; i--) {
        s += str[i];
    }

    return s;
}

// console.log(reverseStr('Hi my name is Aman'));
console.log(reverseStr2('Hi my name is Aman'));