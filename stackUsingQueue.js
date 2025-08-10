class StackUsingQueue {
  constructor() {
    this.q1 = [];
    this.q2 = [];
  }
  push(x) {
    this.q1.push(x);
  }
  pop() {
    if (this.isEmpty()) {
      console.log("Stack is empty");
      return undefined;
    }
    while (this.q1.length > 1) {
      this.q2.push(this.q1.shift());
    }
    let temp = this.q1.shift();
    [this.q1, this.q2] = [this.q2, this.q1];
    return temp;
  }
  top() {
    if (this.isEmpty()) {
      console.log("Stack is empty");
      return undefined;
    }
    return this.q1[this.q1.length - 1];
  }
  isEmpty() {
    return this.q1.length === 0;
  }
}

class QueueUsingStack {
  constructor() {
    this.s1 = [];
    this.s2 = [];
  }
  enqueue(x) {
    this.s1.push(x);
  }
  dequeue() {
    if (this.isEmpty()) {
      console.log("Queue is empty");
      return undefined;
    }
    while (this.s1.length > 1) {
      this.s2.unshift(this.s1.pop());
    }
    let temp = this.s1.pop();
    [this.s1, this.s2] = [this.s2, this.s1];

    return temp;
  }
  front() {
    if (this.s1.length === 0) {
      console.log("Queue is empty");
      return undefined;
    }
    while (this.s1.length > 0) {
      this.s2.unshift(this.s1.pop());
    }
    return this.s2[this.s2.length - 1];
  }
}
