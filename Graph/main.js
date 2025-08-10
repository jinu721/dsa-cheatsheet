class Graph {
  constructor() {
    this.adjacencyList = {};
  }
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }
  addEdge(vertex1, vertex2) {
    if (this.adjacencyList[vertex1]) {
      this.adjacencyList[vertex1].push(vertex2);
    }
    if (this.adjacencyList[vertex2]) {
      this.adjacencyList[vertex2].push(vertex1);
    }
  }
  removeEdge(vertex1, vertex2) {
    if (this.adjacencyList[vertex1]) {
      this.adjacencyList[vertex1] = this.adjacencyList[vertex1].filter(
        (v) => v !== vertex2
      );
    }
    if (this.adjacencyList[vertex2]) {
      this.adjacencyList[vertex2] = this.adjacencyList[vertex2].filter(
        (v) => v !== vertex1
      );
    }
  }
  removeVertex(vertex) {
    if (this.adjacencyList[vertex]) {
      for (let neighbor of this.adjacencyList) {
        this.adjacencyList[neighbor] = this.adjacencyList[neighbor].filter(
          (v) => v !== vertex
        );
      }
      delete this.adjacencyList[vertex];
    }
  }

  // A: [ 'B', 'C', 'D' ],
  // B: [ 'A', 'C', 'F' ],
  // C: [ 'A', 'B' ],
  // D: [ 'F', 'A' ],
  // E: [ 'F' ],
  // F: [ 'B', 'E', 'D' ]

  // PHASE = A~~~~
  // SET : A
  // LOG : A
  // PHASE = B~~~~
  // SET : A,B
  // LOG : A,B
  // PHASE = C~~~~
  // SET : A,B,C
  // LOG : A,B,C
  // PHASE = F~~~~
  // SET : A,B,C,F
  // LOG : A,B,C,F
  // PHASE = E~~~~
  // SET : A,B,C,F,E
  // LOG : A,B,C,F,E
  // PHASE = D~~~~
  // SET : A,B,C,F,E,D
  // LOG : A,B,C,F,E,D
  DFS(start, visited = new Set()) {
    if (visited.has(start)) return null;
    visited.add(start);
    console.log(start);
    for (let neighbor of this.adjacencyList[start]) {
      if (!visited.has(neighbor)) {
        this.DFS(neighbor, visited);
      }
    }
  }
  // A,B,C
  // ST =  C;
  // SET
  BFS(start) {
    let visited = new Set();
    visited.add(start);
    const queue = [start];
    while (queue.length > 0) {
      const node = queue.shift(); // B
      console.log(node);
      for (let neighbor of this.adjacencyList[node]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }

  // A: [ 'B', 'C', 'D' ],
  // B: [ 'A', 'C', 'F' ],
  // C: [ 'A', 'B' ],
  // D: [ 'F', 'A' ],
  // E: [ 'F' ],
  // F: [ 'B', 'E', 'D' ]

  // START = A & END = F
  // VISITED = [A,B,C,D,F]
  // QUEUE = [[A,B,F]]

  findShortestPath(start, end) {
    const visited = new Set();
    const queue = [[start]];
    visited.add(start);
    while (queue.length > 0) {
      const path = queue.shift(); // [A,B,F]
      const node = path[path.length - 1]; // F
      if (node === end) {
        return path;
      }
      for (let neighbor of this.adjacencyList[node]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...path, neighbor]);
        }
      }
    }
  }
  // A: [ 'B', 'C', 'D' ],
  // B: [ 'A', 'C', 'F' ],
  // C: [ 'A', 'B' ],
  // D: [ 'F', 'A' ],
  // E: [ 'F' ],
  // F: [ 'B', 'E', 'D' ]

  // START = A , END = F
  // PATH :
  // RESULT : [[A,B,F],[A,D,F],[A,C,B,F]]
  // QUEUE : '[[A,C,B,F,D]]

  findAllPath(start, end) {
    const queue = [[start]];
    const result = [];
    while (queue.length > 0) {
      const path = queue.shift(); // [A,C,B,F,D]
      const node = path[path.length - 1]; // D
      if (node === end) {
        result.push(path);
      }
      for (let neighbor of this.adjacencyList[node]) {
        if (!path.includes(neighbor)) {
          queue.push([...path, neighbor]);
        }
      }
    }
    return result;
  }

  findCycle(start, visited = new Set(), stack = new Set()) {
    if (stack.has(start)) return true;
    if (visited.has(start)) return false;
    stack.add(start);
    visited.add(start);
    for (let neighbor of this.adjacencyList[start]) {
      if (this.findCycle(neighbor, visited, stack)) {
        return true;
      }
    }
    stack.delete(start);
    return false;
  }
}

const newGraph = new Graph();

newGraph.addVertex("A");
newGraph.addVertex("B");
newGraph.addVertex("C");
newGraph.addVertex("D");
newGraph.addVertex("E");
newGraph.addVertex("F");

newGraph.addEdge("A", "B");
newGraph.addEdge("C", "A");
newGraph.addEdge("C", "B");
newGraph.addEdge("B", "F");
newGraph.addEdge("E", "F");
newGraph.addEdge("F", "D");
newGraph.addEdge("A", "D");

console.log(newGraph);
// newGraph.DFS('A');
// newGraph.BFS('D');

console.log("~~~~~~~~~~");
// console.log(newGraph.findShortestPath("A", "F"));
// newGraph.findShortestPath("A", "F")
console.log(newGraph.findAllPath("A", "F"));
// console.log(newGraph.findCycle('A'));
