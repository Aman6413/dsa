const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

function mergeSort (array) {
  if (array.length === 1) {
    return array
  }
  
  let mid = array.length / 2;
  let left = array.slice(0, mid);
  let right = array.slice(mid);

  return merge(
    mergeSort(left),
    mergeSort(right)
  )
}

function merge(left, right){
    let mergedArray = [];
    let leftItem = left[0];
    let rightItem = right[0];
    let i = 1;
    let j = 1;

    while(leftItem !== undefined || rightItem !== undefined) {
        if(rightItem === undefined || (leftItem !== undefined && leftItem < rightItem)) {
            mergedArray.push(leftItem);
            leftItem = left[i];
            i++;
        } else {
            mergedArray.push(rightItem);
            rightItem = right[j];
            j++;
        }
    }

    return mergedArray;
}
//O(nlogn)

const answer = mergeSort(numbers);
console.log(answer);