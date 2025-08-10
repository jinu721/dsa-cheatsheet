// ~~~~~~~~~~~~~~~ single linked list ~~~~~~~~~~~~~~~~~~

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  push(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    }
    this.tail.next = newNode;
    newNode.prev = this.tail;
    this.tail = newNode;
    this.length++;
    return this;
  }
  pop(){
    if(!this.head) return undefined;
    const removedNode = this.tail;
    if(this.head===this.tail){
        this.head = null;
        this.tail = null;
    }else{
        this.tail = removedNode.prev;
        this.tail.next = null;
    }
    this.length--;
    return removedNode;
  }
  unshift(value){
    const newNode = new Node(value);
    if(!this.head){
        this.head = newNode;
        this.tail = newNode;
    }else{
        this.head.prev = newNode;
        newNode.next = this.head;
        this.head = newNode;
    }
    this.length++;
    return newNode;
  }
  shift(){
    if(!this.head) return undefined;
    const removedNode = this.head;
    if(this.head===this.tail){
      this.head=null;
      this.tail=null;
    }else{
      this.head = this.head.next;
      this.head.prev = null;
    }
    this.length--;
    return removedNode;
  }

  
}

const myDoublyLinkedList = new DoublyLinkedList();

myDoublyLinkedList.push(10);
myDoublyLinkedList.push(20);
myDoublyLinkedList.push(30);

// myDoublyLinkedList.pop()
myDoublyLinkedList.unshift(100);

myDoublyLinkedList.shift()
myDoublyLinkedList.shift()

console.log(myDoublyLinkedList);
