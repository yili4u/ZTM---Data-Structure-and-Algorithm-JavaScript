export const topic = {
  id: 'linked-list',
  name: 'Linked List',
  group: 'Data Structures',
  description: 'A linked list is a linear data structure where elements (nodes) are stored in non-contiguous memory and linked via pointers. Each node holds a value and a reference to the next node.',
  complexity: [
    { op: 'Access', best: 'O(1)', avg: 'O(n)', worst: 'O(n)' },
    { op: 'Search', best: 'O(1)', avg: 'O(n)', worst: 'O(n)' },
    { op: 'Insert (head)', best: 'O(1)', avg: 'O(1)', worst: 'O(1)' },
    { op: 'Insert (tail)', best: 'O(1)', avg: 'O(1)', worst: 'O(1)' },
    { op: 'Delete', best: 'O(1)', avg: 'O(n)', worst: 'O(n)' },
  ],
  examples: [
    {
      title: 'Singly Linked List Implementation',
      code: `class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(val) {
    const node = new Node(val);
    if (!this.head) { this.head = this.tail = node; }
    else { this.tail.next = node; this.tail = node; }
    this.length++;
  }

  prepend(val) {
    const node = new Node(val);
    node.next = this.head;
    this.head = node;
    if (!this.tail) this.tail = node;
    this.length++;
  }

  toArray() {
    const arr = [];
    let curr = this.head;
    while (curr) { arr.push(curr.val); curr = curr.next; }
    return arr;
  }

  remove(val) {
    if (!this.head) return;
    if (this.head.val === val) { this.head = this.head.next; this.length--; return; }
    let curr = this.head;
    while (curr.next && curr.next.val !== val) curr = curr.next;
    if (curr.next) { curr.next = curr.next.next; this.length--; }
  }
}

const list = new LinkedList();
list.append(1); list.append(2); list.append(3);
list.prepend(0);
console.log('List:', list.toArray());
list.remove(2);
console.log('After remove(2):', list.toArray());
console.log('Length:', list.length);`,
      fn: () => {
        class Node { constructor(val) { this.val = val; this.next = null; } }
        class LinkedList {
          constructor() { this.head = null; this.tail = null; this.length = 0; }
          append(val) {
            const node = new Node(val);
            if (!this.head) { this.head = this.tail = node; }
            else { this.tail.next = node; this.tail = node; }
            this.length++;
          }
          prepend(val) {
            const node = new Node(val); node.next = this.head; this.head = node;
            if (!this.tail) this.tail = node; this.length++;
          }
          toArray() { const arr = []; let c = this.head; while (c) { arr.push(c.val); c = c.next; } return arr; }
          remove(val) {
            if (!this.head) return;
            if (this.head.val === val) { this.head = this.head.next; this.length--; return; }
            let c = this.head;
            while (c.next && c.next.val !== val) c = c.next;
            if (c.next) { c.next = c.next.next; this.length--; }
          }
        }
        const list = new LinkedList();
        list.append(1); list.append(2); list.append(3); list.prepend(0);
        console.log('List:', list.toArray().join(' -> '));
        list.remove(2);
        console.log('After remove(2):', list.toArray().join(' -> '));
        console.log('Length:', list.length);
      }
    },
    {
      title: 'Reverse a Linked List',
      code: `// Iteratively reverse a singly linked list
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

// Helper: build list from array
function build(arr) {
  let head = null, tail = null;
  for (const v of arr) {
    const n = { val: v, next: null };
    if (!tail) head = tail = n;
    else { tail.next = n; tail = n; }
  }
  return head;
}

function toArr(head) {
  const r = []; let c = head;
  while (c) { r.push(c.val); c = c.next; }
  return r;
}

const head = build([1, 2, 3, 4, 5]);
console.log('Original:', toArr(head));
const reversed = reverseList(head);
console.log('Reversed:', toArr(reversed));`,
      fn: () => {
        function reverseList(head) {
          let prev = null, curr = head;
          while (curr) { const next = curr.next; curr.next = prev; prev = curr; curr = next; }
          return prev;
        }
        function build(arr) {
          let head = null, tail = null;
          for (const v of arr) { const n = {val:v,next:null}; if (!tail) head=tail=n; else {tail.next=n;tail=n;} }
          return head;
        }
        function toArr(head) { const r=[]; let c=head; while(c){r.push(c.val);c=c.next;} return r; }
        const head = build([1,2,3,4,5]);
        console.log('Original:', toArr(head).join(' -> '));
        const rev = reverseList(head);
        console.log('Reversed:', toArr(rev).join(' -> '));
      }
    }
  ]
};
