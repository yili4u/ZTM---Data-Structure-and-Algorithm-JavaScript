export const topic = {
  id: 'arrays',
  name: 'Arrays',
  group: 'Data Structures',
  description: 'Arrays are the most basic data structure &mdash; an ordered collection of elements stored at contiguous memory locations. JavaScript arrays are dynamic and can hold any type.',
  complexity: [
    { op: 'Access', best: 'O(1)', avg: 'O(1)', worst: 'O(1)' },
    { op: 'Search', best: 'O(1)', avg: 'O(n)', worst: 'O(n)' },
    { op: 'Insert (end)', best: 'O(1)', avg: 'O(1)', worst: 'O(n)' },
    { op: 'Insert (middle)', best: 'O(n)', avg: 'O(n)', worst: 'O(n)' },
    { op: 'Delete', best: 'O(1)', avg: 'O(n)', worst: 'O(n)' },
  ],
  examples: [
    {
      title: 'Basic Array Operations',
      code: `// Creating and manipulating arrays
const arr = [1, 2, 3, 4, 5];

// Access O(1)
console.log('Access index 2:', arr[2]);

// Push / Pop O(1) amortized
arr.push(6);
console.log('After push:', arr);

const popped = arr.pop();
console.log('Popped:', popped, '| Array:', arr);

// Shift / Unshift O(n)
arr.unshift(0);
console.log('After unshift(0):', arr);

arr.shift();
console.log('After shift:', arr);

// Splice O(n)
arr.splice(2, 1, 99);
console.log('After splice at 2:', arr);`,
      fn: () => {
        const arr = [1, 2, 3, 4, 5];
        console.log('Access index 2:', arr[2]);
        arr.push(6);
        console.log('After push:', arr.toString());
        const popped = arr.pop();
        console.log('Popped:', popped, '| Array:', arr.toString());
        arr.unshift(0);
        console.log('After unshift(0):', arr.toString());
        arr.shift();
        console.log('After shift:', arr.toString());
        arr.splice(2, 1, 99);
        console.log('After splice at 2:', arr.toString());
      }
    },
    {
      title: 'Common Array Algorithms',
      code: `// Two Sum - find indices of two numbers that add to target
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

console.log('twoSum([2,7,11,15], 9):', twoSum([2,7,11,15], 9));
console.log('twoSum([3,2,4], 6):', twoSum([3,2,4], 6));

// Rotate array by k steps
function rotate(nums, k) {
  k = k % nums.length;
  nums.reverse();
  reverse(nums, 0, k - 1);
  reverse(nums, k, nums.length - 1);
  return nums;
}

function reverse(arr, start, end) {
  while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]];
    start++; end--;
  }
}

console.log('rotate([1,2,3,4,5,6,7], 3):', rotate([1,2,3,4,5,6,7], 3));`,
      fn: () => {
        function twoSum(nums, target) {
          const map = new Map();
          for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];
            if (map.has(complement)) return [map.get(complement), i];
            map.set(nums[i], i);
          }
          return [];
        }
        console.log('twoSum([2,7,11,15], 9):', JSON.stringify(twoSum([2,7,11,15], 9)));
        console.log('twoSum([3,2,4], 6):', JSON.stringify(twoSum([3,2,4], 6)));

        function reverse(arr, start, end) {
          while (start < end) { [arr[start], arr[end]] = [arr[end], arr[start]]; start++; end--; }
        }
        function rotate(nums, k) {
          k = k % nums.length;
          nums.reverse();
          reverse(nums, 0, k - 1);
          reverse(nums, k, nums.length - 1);
          return nums;
        }
        console.log('rotate([1,2,3,4,5,6,7], 3):', JSON.stringify(rotate([1,2,3,4,5,6,7], 3)));
      }
    }
  ]
};
