export const topic = {
  id: 'sorting',
  name: 'Sorting',
  group: 'Algorithms',
  description: 'Sorting algorithms arrange elements in a defined order. Different algorithms have different time/space trade-offs. Understanding them is fundamental to computer science.',
  complexity: [
    { op: 'Bubble Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)' },
    { op: 'Selection Sort', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)' },
    { op: 'Insertion Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)' },
    { op: 'Merge Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)' },
    { op: 'Quick Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)' },
  ],
  examples: [
    {
      title: 'Merge Sort',
      code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}

const arr = [38, 27, 43, 3, 9, 82, 10];
console.log('Input: ', arr);
console.log('Sorted:', mergeSort(arr));`,
      fn: () => {
        function merge(left, right) {
          const result = []; let i = 0, j = 0;
          while (i < left.length && j < right.length) { if (left[i] <= right[j]) result.push(left[i++]); else result.push(right[j++]); }
          return result.concat(left.slice(i)).concat(right.slice(j));
        }
        function mergeSort(arr) { if (arr.length <= 1) return arr; const mid = Math.floor(arr.length / 2); return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid))); }
        const arr = [38, 27, 43, 3, 9, 82, 10];
        console.log('Input: ', arr.join(', '));
        console.log('Sorted:', mergeSort(arr).join(', '));
      }
    },
    {
      title: 'Quick Sort',
      code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

const arr = [10, 7, 8, 9, 1, 5];
console.log('Input: ', arr);
console.log('Sorted:', quickSort([...arr]));`,
      fn: () => {
        function partition(arr, low, high) {
          const pivot = arr[high]; let i = low - 1;
          for (let j = low; j < high; j++) { if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; } }
          [arr[i+1], arr[high]] = [arr[high], arr[i+1]]; return i + 1;
        }
        function quickSort(arr, low = 0, high = arr.length - 1) {
          if (low < high) { const pi = partition(arr, low, high); quickSort(arr, low, pi-1); quickSort(arr, pi+1, high); }
          return arr;
        }
        const arr = [10, 7, 8, 9, 1, 5];
        console.log('Input: ', arr.join(', '));
        console.log('Sorted:', quickSort([...arr]).join(', '));
      }
    }
  ]
};
