# ZTM - Data Structures & Algorithms in JavaScript

## Project Overview
An interactive web application for exploring Data Structures and Algorithms in JavaScript, based on the Zero To Mastery (ZTM) course.

## Architecture
- **Type**: Static frontend (Vite + Vanilla JS)
- **Port**: 5000
- **Build Tool**: Vite 7

## Project Structure
```
/
├── index.html              # App shell
├── vite.config.js          # Vite config (host: 0.0.0.0, port: 5000, allowedHosts: all)
├── package.json
└── src/
    ├── main.js             # App entry — renders topics, handles navigation & code execution
    ├── style.css           # Dark theme styles
    ├── data-structures/
    │   ├── arrays.js
    │   ├── linked-list.js
    │   ├── hash-table.js
    │   ├── stack-queue.js
    │   └── trees.js
    └── algorithms/
        ├── sorting.js
        ├── searching.js
        ├── dynamic-programming.js
        └── recursion.js
```

## Topics Covered
### Data Structures
- Arrays (two sum, rotate)
- Linked List (singly, reversal)
- Hash Table (chaining implementation)
- Stack & Queue (valid parentheses)
- Trees / BST (BFS, DFS)

### Algorithms
- Sorting (Merge Sort, Quick Sort)
- Searching (Binary Search)
- Dynamic Programming (Fibonacci, LCS)
- Recursion (factorial, flatten, power)

## Running the App
- **Dev**: `npm run dev` — starts Vite on port 5000
- **Build**: `npm run build` — outputs to `dist/`

## Deployment
- Target: Static site (Vite build -> `dist/`)
- Build: `npm run build`
- Public dir: `dist`

## Workflow
- **Start application**: `npm run dev` on port 5000 (webview)
