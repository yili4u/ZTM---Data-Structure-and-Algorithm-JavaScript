export const topic = {
  id: 'recursion',
  name: 'Recursion',
  group: 'Algorithms',
  description: 'Recursion is a technique where a function calls itself to solve smaller instances of the same problem. Every recursive solution has a base case (termination) and a recursive case.',
  complexity: [
    { op: 'Factorial', best: 'O(n)', avg: 'O(n)', worst: 'O(n)' },
    { op: 'Power Set', best: 'O(2^n)', avg: 'O(2^n)', worst: 'O(2^n)' },
    { op: 'Permutations', best: 'O(n!)', avg: 'O(n!)', worst: 'O(n!)' },
  ],
  examples: [
    {
      title: 'Classic Recursive Problems',
      code: `// Factorial
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// Power (fast exponentiation)
function power(base, exp) {
  if (exp === 0) return 1;
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);
    return half * half;
  }
  return base * power(base, exp - 1);
}

// Flatten nested array
function flatten(arr) {
  return arr.reduce((acc, val) =>
    Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val), []);
}

console.log('5! =', factorial(5));
console.log('10! =', factorial(10));
console.log('2^10 =', power(2, 10));
console.log('flatten([1,[2,[3,[4]]],5]):', flatten([1,[2,[3,[4]]],5]));`,
      fn: () => {
        function factorial(n) { if (n <= 1) return 1; return n * factorial(n-1); }
        function power(base, exp) { if (exp === 0) return 1; if (exp%2===0){const h=power(base,exp/2);return h*h;} return base*power(base,exp-1); }
        function flatten(arr) { return arr.reduce((acc,val) => Array.isArray(val)?acc.concat(flatten(val)):acc.concat(val), []); }
        console.log('5! =', factorial(5));
        console.log('10! =', factorial(10));
        console.log('2^10 =', power(2, 10));
        console.log('flatten([1,[2,[3,[4]]],5]):', flatten([1,[2,[3,[4]]],5]).join(', '));
      }
    }
  ]
};
