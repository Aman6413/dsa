function binarySearch(arr, num) {
    let beg = 0;
    let end = arr.length - 1;
    let mid = (beg + end) / 2;

    while(beg <= end) {
        if(num ===  arr[mid]) {
            return `${num} found at index ${mid}`;
        }else if(num < arr[mid]) {
            end = mid - 1;
        }else {
            beg = mid + 1;
        }

        mid = (beg + end) / 2;
    }

    return `${num} not found`;
}

console.log(binarySearch([1, 3, 5, 7, 9, 22, 45], 9));