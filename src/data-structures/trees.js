export const topic = {
  id: 'trees',
  name: 'Trees (BST)',
  group: 'Data Structures',
  description: 'A Binary Search Tree (BST) stores nodes where left children are smaller and right children are larger than the parent. Enables efficient search, insert, and delete operations.',
  complexity: [
    { op: 'Search', best: 'O(log n)', avg: 'O(log n)', worst: 'O(n)' },
    { op: 'Insert', best: 'O(log n)', avg: 'O(log n)', worst: 'O(n)' },
    { op: 'Delete', best: 'O(log n)', avg: 'O(log n)', worst: 'O(n)' },
  ],
  examples: [
    {
      title: 'Binary Search Tree Implementation',
      code: `class BSTNode {
  constructor(val) { this.val = val; this.left = this.right = null; }
}

class BST {
  constructor() { this.root = null; }

  insert(val) {
    const node = new BSTNode(val);
    if (!this.root) { this.root = node; return; }
    let curr = this.root;
    while (true) {
      if (val < curr.val) {
        if (!curr.left) { curr.left = node; return; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = node; return; }
        curr = curr.right;
      }
    }
  }

  contains(val) {
    let curr = this.root;
    while (curr) {
      if (val === curr.val) return true;
      curr = val < curr.val ? curr.left : curr.right;
    }
    return false;
  }

  inorder() {
    const result = [];
    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      result.push(node.val);
      traverse(node.right);
    }
    traverse(this.root);
    return result;
  }
}

const bst = new BST();
[5, 3, 7, 1, 4, 6, 8].forEach(v => bst.insert(v));
console.log('Inorder (sorted):', bst.inorder());
console.log('Contains 4:', bst.contains(4));
console.log('Contains 9:', bst.contains(9));`,
      fn: () => {
        class BSTNode { constructor(val) { this.val = val; this.left = this.right = null; } }
        class BST {
          constructor() { this.root = null; }
          insert(val) {
            const node = new BSTNode(val);
            if (!this.root) { this.root = node; return; }
            let curr = this.root;
            while (true) {
              if (val < curr.val) { if (!curr.left) { curr.left = node; return; } curr = curr.left; }
              else { if (!curr.right) { curr.right = node; return; } curr = curr.right; }
            }
          }
          contains(val) { let c = this.root; while(c){ if(val===c.val)return true; c=val<c.val?c.left:c.right; } return false; }
          inorder() { const r=[]; function t(n){if(!n)return;t(n.left);r.push(n.val);t(n.right);} t(this.root); return r; }
        }
        const bst = new BST();
        [5,3,7,1,4,6,8].forEach(v => bst.insert(v));
        console.log('Inorder (sorted):', bst.inorder().join(', '));
        console.log('Contains 4:', bst.contains(4));
        console.log('Contains 9:', bst.contains(9));
      }
    },
    {
      title: 'BFS & DFS Traversals',
      code: `// Breadth-First Search (level order)
function bfs(root) {
  if (!root) return [];
  const result = [], queue = [root];
  while (queue.length) {
    const node = queue.shift();
    result.push(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return result;
}

// Depth-First Search variants
function dfsPreorder(node, result = []) {
  if (!node) return result;
  result.push(node.val);
  dfsPreorder(node.left, result);
  dfsPreorder(node.right, result);
  return result;
}

// Build: 5->3->7->1->4->6->8
// (reusing BST from above)
class Node { constructor(v,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
const root = new Node(5,
  new Node(3, new Node(1), new Node(4)),
  new Node(7, new Node(6), new Node(8))
);

console.log('BFS:', bfs(root));
console.log('DFS Preorder:', dfsPreorder(root));`,
      fn: () => {
        function bfs(root) {
          if (!root) return [];
          const result = [], queue = [root];
          while (queue.length) { const n = queue.shift(); result.push(n.val); if(n.left)queue.push(n.left); if(n.right)queue.push(n.right); }
          return result;
        }
        function dfsPreorder(node, result = []) {
          if (!node) return result;
          result.push(node.val); dfsPreorder(node.left, result); dfsPreorder(node.right, result); return result;
        }
        class Node { constructor(v,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
        const root = new Node(5, new Node(3,new Node(1),new Node(4)), new Node(7,new Node(6),new Node(8)));
        console.log('BFS (level order):', bfs(root).join(', '));
        console.log('DFS Preorder:', dfsPreorder(root).join(', '));
      }
    }
  ]
};
