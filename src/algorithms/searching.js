export const topic = {
  id: 'searching',
  name: 'Searching',
  group: 'Algorithms',
  description: 'Searching algorithms find elements within a data structure. Linear search works on unsorted data; binary search requires sorted data and is significantly more efficient for large datasets.',
  complexity: [
    { op: 'Linear Search', best: 'O(1)', avg: 'O(n)', worst: 'O(n)' },
    { op: 'Binary Search', best: 'O(1)', avg: 'O(log n)', worst: 'O(log n)' },
  ],
  examples: [
    {
      title: 'Binary Search',
      code: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

const sorted = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log('Array:', sorted);
console.log('Search 7  -> index:', binarySearch(sorted, 7));
console.log('Search 1  -> index:', binarySearch(sorted, 1));
console.log('Search 19 -> index:', binarySearch(sorted, 19));
console.log('Search 6  -> index:', binarySearch(sorted, 6), '(not found)');`,
      fn: () => {
        function binarySearch(arr, target) {
          let left = 0, right = arr.length - 1;
          while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (arr[mid] === target) return mid;
            if (arr[mid] < target) left = mid + 1; else right = mid - 1;
          }
          return -1;
        }
        const sorted = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
        console.log('Array:', sorted.join(', '));
        console.log('Search 7  -> index:', binarySearch(sorted, 7));
        console.log('Search 1  -> index:', binarySearch(sorted, 1));
        console.log('Search 19 -> index:', binarySearch(sorted, 19));
        console.log('Search 6  -> index:', binarySearch(sorted, 6), '(not found: -1)');
      }
    }
  ]
};
