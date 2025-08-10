

class Node{
  constructor(value){
    this.value = value;  
    this.next = null;
  }
}

class LinkedList{
  constructor(){
    this.head = null;
    this.tail = null;
  }
  push(value){
    let newNode = new Node(value);
    if(!this.head){
      this.head = newNode;
      this.tail = newNode;
    }else{
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }
  pop(){
    if(!this.head) return undefined;
    // let removedNode = this.tail;
    if(this.head===this.tail){
      this.head = null;
      this.tail = null;
    }else{
      let current = this.head;
      let prev ;
      while(current.next!==null){
        prev = current;
        current = current.next;
      }
      prev.next = null;
      this.tail = prev;
    }
    return removedNode;
  }
  unshift(value){
    let newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode
  }
  shift(){
    if(!this.head) return undefined;
    let removedNode = this.head;
    if(this.head===this.tail){
      this.head = null;
      this.tail = null;
    }else{
      this.head = this.head.next;
    }
    return removedNode;
  }
  finMiddle(){
    let slow = this.head; // a
    let fast = this.head; // b
    while(fast!==null&&fast.next!==null){
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow.value;
  }
  findCycle(){
    let slow = this.head;
    let fast = this.head;
    while(fast!==null&&fast.next!==null){
      slow = slow.next;
      fast = fast.next.next;
      if(slow===fast) return true;
    }
    return false;
  }
  deleteMid(){
    let slow = this.head;
    let fast = this.head;
    let prev;
    while(fast!==null&&fast.next!==null){
      prev = slow;
      slow = slow.next;
      fast = fast.next.next;
    }
    prev.next = prev.next.next;
  }
}

const newList = new LinkedList();


newList.push(1);
newList.push(2)
newList.push(3)
newList.push(4)
newList.push(5)

// console.log(newList);
console.log(JSON.stringify(newList));



  // head 1 -> 2 -> 3 -> 4-> null
  // tail 5->null