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

  hasCycle(start){
    let seen = new Set();
    for(let node in this.list){
      if(!seen.has(node)){      
        if(this.dfsCycle(node,seen, null)){
          return true;
        }
      }
    }
    return false;
  }
  dfsCycle(current, seen, parent){
    if(!seen.has(current)){
      seen.add(current);
    }
    for(let neighbour of this.list[current]){
      if(!seen.has(neighbour)){
        if(this.dfsCycle(neighbour, seen, current)){
          return true;
        }
      }else if(parent !== neighbour){
        return true;
      }
    }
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
// console.log(newGraph.hasCycle());



////////////////////////////////////////////////////////////////


class Graph{
  constructor(){
    this.list = {};
  }
  addVertex(v){
    if(!this.list[v]){
      this.list[v] = [];
    }
  }
  addEdges(v1, v2){
    if(this.list[v1] && this.list[v2]){
      this.list[v1].push(v2);
      this.list[v2].push(v1);
    }
  }
  removeVertex(v){
    if(this.list[v]){
      for(let neighbour of this.list[v]){
        this.list[neighbour] = this.list[neighbour].filter((n)=> v !== n);
      }
      delete this.list[v];
    }
  }
  removeEdges(v1, v2){
    if(this.list[v1]){
      this.list[v1] = this.list[v1].filter((n) => n !== v2);
    }
    if(this.list[v2]){
      this.list[v2] = this.list[v2].filter((n) => n !== v1);
    }
  }
  dfs(start, seen = new Set(),result = []){
    if(seen.has(start)) return null;
    seen.add(start);
    result.push(start);
    for(let neighbour of this.list[start]){
      if(!seen.has(neighbour)){
        this.dfs(neighbour, seen, result);
      }
    }
    return result;
  }
  dfsLoop(start){
    let seen = new Set();
    let stack = [start];
    let result = [];
    while(stack.length > 0){
      let node = stack.pop();
      if(!seen.has(node)){
        seen.add(node);
        result.push(node);
        for(let i = this.list[node].length -1 ; i >=0 ; i--){
          let neighbour = this.list[node][i]
          if(!seen.has(neighbour)){
            stack.push(neighbour);
          }
        }
      }
    }
    return result;
  }
  bfs(start){
    let seen = new Set();
    let queue = [start];
    while(queue.length > 0){
      let node = queue.shift();
      console.log(node);
      for(let neighbour of this.list[node]){
        if(!seen.has(neighbour)){
          seen.add(neighbour);
          queue.push(neighbour);
        }
      }
    }
  }
  shortestPath(start, end){
    let seen = new Set();
    let queue = [[start]];
    seen.add(start);
    while(queue.length > 0){
      let path = queue.shift();
      let node = path[path.length-1];
      if(node === end){
        return path;
      }
      for(let neighbour of this.list[node]){
        if(!seen.has(neighbour)){
          seen.add(neighbour);
          queue.push([...path,neighbour]);
        }
      }
    }
  }
  hasCycle(start){
    let seen = new Set();
    for(let node in this.list){
      if(!seen.has(node)){      
        if(this.dfsCycle(node,seen, null)){
          return true;
        }
      }
    }
    return false;
  }
  dfsCycle(current, seen, parent){
    if(!seen.has(current)){
      seen.add(current);
    }
    for(let neighbour of this.list[current]){
      if(!seen.has(neighbour)){
        if(this.dfsCycle(neighbour, seen, current)){
          return true;
        }
      }else if(parent !== neighbour){
        return true;
      }
    }
    return false;
  }
}

const graph = new Graph();

graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");
graph.addVertex("D");

graph.addEdges("A","B");
graph.addEdges("B","C");
graph.addEdges("C","D");
graph.addEdges("D","A");   

console.log(graph);

console.log(graph.dfs("A"));
console.log(graph.dfsLoop("A"));