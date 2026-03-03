export const topic = {
  id: 'stack-queue',
  name: 'Stack & Queue',
  group: 'Data Structures',
  description: 'A <strong>Stack</strong> is a LIFO (Last In, First Out) structure. A <strong>Queue</strong> is a FIFO (First In, First Out) structure. Both can be implemented using arrays or linked lists.',
  complexity: [
    { op: 'Stack Push', best: 'O(1)', avg: 'O(1)', worst: 'O(1)' },
    { op: 'Stack Pop', best: 'O(1)', avg: 'O(1)', worst: 'O(1)' },
    { op: 'Queue Enqueue', best: 'O(1)', avg: 'O(1)', worst: 'O(1)' },
    { op: 'Queue Dequeue', best: 'O(1)', avg: 'O(1)', worst: 'O(1)' },
  ],
  examples: [
    {
      title: 'Stack Implementation & Valid Parentheses',
      code: `class Stack {
  constructor() { this.items = []; }
  push(val) { this.items.push(val); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
  isEmpty() { return this.items.length === 0; }
  size() { return this.items.length; }
}

// Classic problem: Valid Parentheses
function isValid(s) {
  const stack = new Stack();
  const map = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (stack.isEmpty() || stack.pop() !== map[ch]) return false;
  }
  return stack.isEmpty();
}

console.log('isValid("()"):', isValid('()'));
console.log('isValid("()[]{}"):', isValid('()[]{}'));
console.log('isValid("(]"):', isValid('(]'));
console.log('isValid("{[]}"):', isValid('{[]}'));`,
      fn: () => {
        class Stack {
          constructor() { this.items = []; }
          push(val) { this.items.push(val); }
          pop() { return this.items.pop(); }
          peek() { return this.items[this.items.length - 1]; }
          isEmpty() { return this.items.length === 0; }
        }
        function isValid(s) {
          const stack = new Stack();
          const map = { ')': '(', ']': '[', '}': '{' };
          for (const ch of s) {
            if ('([{'.includes(ch)) stack.push(ch);
            else if (stack.isEmpty() || stack.pop() !== map[ch]) return false;
          }
          return stack.isEmpty();
        }
        console.log('isValid("()"):', isValid('()'));
        console.log('isValid("()[]{}"):', isValid('()[]{}'));
        console.log('isValid("(]"):', isValid('(]'));
        console.log('isValid("{[]}"):', isValid('{[]}'));
      }
    },
    {
      title: 'Queue Implementation',
      code: `class Queue {
  constructor() { this.items = []; }
  enqueue(val) { this.items.push(val); }
  dequeue() { return this.items.shift(); }
  front() { return this.items[0]; }
  isEmpty() { return this.items.length === 0; }
  size() { return this.items.length; }
}

const q = new Queue();
q.enqueue('a'); q.enqueue('b'); q.enqueue('c');
console.log('Front:', q.front());
console.log('Dequeue:', q.dequeue());
console.log('Dequeue:', q.dequeue());
console.log('Size:', q.size());
console.log('isEmpty:', q.isEmpty());`,
      fn: () => {
        class Queue {
          constructor() { this.items = []; }
          enqueue(val) { this.items.push(val); }
          dequeue() { return this.items.shift(); }
          front() { return this.items[0]; }
          isEmpty() { return this.items.length === 0; }
          size() { return this.items.length; }
        }
        const q = new Queue();
        q.enqueue('a'); q.enqueue('b'); q.enqueue('c');
        console.log('Front:', q.front());
        console.log('Dequeue:', q.dequeue());
        console.log('Dequeue:', q.dequeue());
        console.log('Size:', q.size());
        console.log('isEmpty:', q.isEmpty());
      }
    }
  ]
};
