const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 4, 0];

function quickSort(array) {
  if (array.length <= 1) {
    return array; // Base case
  }

  const pivot = array[array.length - 1]; // Take last element as pivot
  const left = [];
  const right = [];

  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] < pivot) {
      left.push(array[i]);
    } else {
      right.push(array[i]);
    }
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}

function quickSort2(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];

  const left = arr.filter((el) => el < pivot);
  const right = arr.filter((el) => el > pivot);
  const pivots = arr.filter((el) => el === pivot); // handles duplicates

  return [...quickSort(left), ...pivots, ...quickSort(right)];
}
//O(nlogn) -> average case
//O(n^2) -> worst case

const sorted = quickSort(numbers);
const sorted2 = quickSort2(numbers);

console.log(sorted);
console.log(sorted2);