export const topic = {
  id: 'dynamic-programming',
  name: 'Dynamic Programming',
  group: 'Algorithms',
  description: 'Dynamic Programming (DP) solves problems by breaking them into overlapping subproblems and storing results to avoid redundant computation. Key approaches: memoization (top-down) and tabulation (bottom-up).',
  complexity: [
    { op: 'Fibonacci (naive)', best: 'O(2^n)', avg: 'O(2^n)', worst: 'O(2^n)' },
    { op: 'Fibonacci (memo)', best: 'O(n)', avg: 'O(n)', worst: 'O(n)' },
    { op: 'Knapsack', best: 'O(n*W)', avg: 'O(n*W)', worst: 'O(n*W)' },
  ],
  examples: [
    {
      title: 'Fibonacci: Naive vs Memoized vs Tabulated',
      code: `// Naive: O(2^n)
function fibNaive(n) {
  if (n <= 1) return n;
  return fibNaive(n - 1) + fibNaive(n - 2);
}

// Memoization: O(n)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

// Tabulation: O(n)
function fibTab(n) {
  if (n <= 1) return n;
  const dp = [0, 1];
  for (let i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];
  return dp[n];
}

console.log('fib(10) naive:', fibNaive(10));
console.log('fib(10) memo:', fibMemo(10));
console.log('fib(10) tabulation:', fibTab(10));
console.log('fib(40) memo:', fibMemo(40));
console.log('fib(40) tabulation:', fibTab(40));`,
      fn: () => {
        function fibNaive(n) { if (n <= 1) return n; return fibNaive(n-1) + fibNaive(n-2); }
        function fibMemo(n, memo = {}) { if (n in memo) return memo[n]; if (n <= 1) return n; memo[n] = fibMemo(n-1, memo) + fibMemo(n-2, memo); return memo[n]; }
        function fibTab(n) { if (n <= 1) return n; const dp = [0, 1]; for (let i = 2; i <= n; i++) dp[i] = dp[i-1]+dp[i-2]; return dp[n]; }
        console.log('fib(10) naive:', fibNaive(10));
        console.log('fib(10) memo:', fibMemo(10));
        console.log('fib(10) tabulation:', fibTab(10));
        console.log('fib(40) memo:', fibMemo(40));
        console.log('fib(40) tabulation:', fibTab(40));
      }
    },
    {
      title: 'Longest Common Subsequence',
      code: `function lcs(s1, s2) {
  const m = s1.length, n = s2.length;
  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i-1] === s2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}

console.log('LCS("ABCBDAB", "BDCAB"):', lcs('ABCBDAB', 'BDCAB'));
console.log('LCS("AGGTAB", "GXTXAYB"):', lcs('AGGTAB', 'GXTXAYB'));`,
      fn: () => {
        function lcs(s1, s2) {
          const m = s1.length, n = s2.length;
          const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));
          for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
            if (s1[i-1] === s2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
            else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
          }
          return dp[m][n];
        }
        console.log('LCS("ABCBDAB", "BDCAB"):', lcs('ABCBDAB', 'BDCAB'));
        console.log('LCS("AGGTAB", "GXTXAYB"):', lcs('AGGTAB', 'GXTXAYB'));
      }
    }
  ]
};
