export const topic = {
  id: 'hash-table',
  name: 'Hash Table',
  group: 'Data Structures',
  description: 'A hash table maps keys to values using a hash function. It provides O(1) average-case lookup, insert, and delete. Collisions are handled via chaining or open addressing.',
  complexity: [
    { op: 'Access', best: 'O(1)', avg: 'O(1)', worst: 'O(n)' },
    { op: 'Search', best: 'O(1)', avg: 'O(1)', worst: 'O(n)' },
    { op: 'Insert', best: 'O(1)', avg: 'O(1)', worst: 'O(n)' },
    { op: 'Delete', best: 'O(1)', avg: 'O(1)', worst: 'O(n)' },
  ],
  examples: [
    {
      title: 'Hash Table Implementation (Chaining)',
      code: `class HashTable {
  constructor(size = 53) {
    this.table = new Array(size);
    this.size = size;
  }

  _hash(key) {
    let hash = 0;
    for (let i = 0; i < Math.min(key.length, 100); i++) {
      hash = (hash + key.charCodeAt(i) * (i + 1)) % this.size;
    }
    return hash;
  }

  set(key, value) {
    const idx = this._hash(key);
    if (!this.table[idx]) this.table[idx] = [];
    const existing = this.table[idx].find(([k]) => k === key);
    if (existing) existing[1] = value;
    else this.table[idx].push([key, value]);
  }

  get(key) {
    const idx = this._hash(key);
    return this.table[idx]?.find(([k]) => k === key)?.[1];
  }

  keys() {
    return this.table.flatMap(bucket => bucket ? bucket.map(([k]) => k) : []);
  }
}

const ht = new HashTable();
ht.set('name', 'Alice');
ht.set('age', 30);
ht.set('city', 'NYC');

console.log('name:', ht.get('name'));
console.log('age:', ht.get('age'));
console.log('missing:', ht.get('missing'));
console.log('keys:', ht.keys());`,
      fn: () => {
        class HashTable {
          constructor(size = 53) { this.table = new Array(size); this.size = size; }
          _hash(key) {
            let hash = 0;
            for (let i = 0; i < Math.min(key.length, 100); i++) hash = (hash + key.charCodeAt(i) * (i + 1)) % this.size;
            return hash;
          }
          set(key, value) {
            const idx = this._hash(key);
            if (!this.table[idx]) this.table[idx] = [];
            const ex = this.table[idx].find(([k]) => k === key);
            if (ex) ex[1] = value; else this.table[idx].push([key, value]);
          }
          get(key) { const idx = this._hash(key); return this.table[idx]?.find(([k]) => k === key)?.[1]; }
          keys() { return this.table.flatMap(b => b ? b.map(([k]) => k) : []); }
        }
        const ht = new HashTable();
        ht.set('name', 'Alice'); ht.set('age', 30); ht.set('city', 'NYC');
        console.log('name:', ht.get('name'));
        console.log('age:', ht.get('age'));
        console.log('missing:', ht.get('missing'));
        console.log('keys:', ht.keys().join(', '));
      }
    }
  ]
};
