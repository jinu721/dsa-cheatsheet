class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  push(value) {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    return newNode;
  }
  pop() {
    let removedNode = this.head;
    if (!this.head) return undefined;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      let current = this.head;
      let temp;
      while (current.next !== null) {
        temp = current;
        current = current.next;
      }
      temp.next = null;
      this.tail = temp;
    }
    return removedNode;
  }
  unshift(value) {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    return newNode;
  }
  shift() {
    if (!this.head) return undefined;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      let temp = this.head.next;
      this.head = temp;
    }
  }
  arrayToList(arr) {
    for (let i = 0; i < arr.length; i++) {
      let newNode = new Node(arr[i]);
      if (!this.head) {
        this.head = this.tail = newNode;
      } else {
        this.tail.next = newNode;
        this.tail = newNode;
      }
    }
  }
  toArray() {
    let newArr = [];
    let current = this.head;
    while (current !== null) {
      newArr.push(current.value);
      current = current.next;
    }
    return newArr;
  }
  deleteNodeWithX(x) {
    if(!this.head) return undefined;
    if(this.head.value===x){
      this.head = this.head.next;
    }else{
      let current = this.head;
      while(current.next!==null){
        if(current.next.value===x){
          current.next = current.next.next;
        }else{
          current = current.next;
        }
      }
    }
  }
  findCycle() {
    if (!this.head) return undefined;
    let slow = this.head;
    let fast = this.head;
    while (fast !== null && fast.next !== null) {
      slow = slow.next;
      fast = fast.next.next;
      if (slow === fast) {
        return true;
      }
    }
    return false;
  }
  removeDup(){
    if(!this.head) return undefined;
    let current = this.head;
    while(current!==null&&current.next!==null){
        if(current.value===current.next.value){
            current.next = current.next.next;
        }else{
            current = current.next;
        }
    }
  }
  reverse(){
    if(!this.head) return undefined;
    if(this.head===this.tail) return;
    let current = this.head;
    let prev = null;
    this.tail = this.head;
    while(current!==null){
        let temp = current.next;
        current.next = prev;
        prev = current;
        current = temp;
    }
    this.head = prev;
  }
  palidrome(){
    if(!this.head) return false;
    if(this.head===this.tail) return true;
    let temp = [];
    let current = this.head;
    while(current!==null){
        temp.push(current.value)
        current = current.next
    }
    for(let i=0;i<temp.length/2;i++){
        if(temp[i]!==temp[temp.length-1-i]){
            return false;
        }
    }
    return true;
  }
  findMiddle(){
    if(!this.head) return undefined;
    if(this.head===this.tail) return this.head.value;
    let slow = this.head;
    let fast = this.head;
    while(fast!==null&&fast.next!==null){
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow.value;
  }
  findmiddleAndDelete(){
    if(!this.head) return undefined;
    if(this.head===this.tail){
        this.head = null;
        this.tail = null;
    }
    let slow = this.head;
    let fast = this.head;
    let prev = null;
    while(fast!==null&&fast.next!==null){
        prev = slow;
        slow = slow.next;
        fast = fast.next.next;
    }
    prev.next = prev.next.next
  }
  findNthFromEnd(n){
    if(!this.head) return undefined
    let length = 0;
    let current = this.head;
    while(current!==null){
        current = current.next;
        length++;
    }
    let index = length-n;
    if(index===0) return this.head.value;
    let  i=0;
    current = this.head;
    while(i<index){
      current = current.next;
      i++;
    }
    if(current===null) return "Invalidy index"
    return current.value
  }
  display(){
    let current = this.head;
    let res = '';
    while(current!==null){
      res += `${current.value} -> `;
      current = current.next;
    }
    res+="null"
    console.log(res);
  }
  deleteNthFromEnd(n){
    if(!this.head) return undefined
    let current = this.head;
    let length = 0;
    while(current!==null){
      length++;
      current = current.next;
    }
    let index = length-n;
    if(index===0){
      this.head = this.head.next;
    }else{
      let i = 1;
      current = this.head;
      while(i<index){
        current = current.next;
        i++;
      }
      if(current===null) return "Invalid index"
      if(current.next==this.tail){
        this.tail = current
      }
      current.next = current.next.next;
    }
  }
  sort(){
    if(!this.head) return undefined;
    if(this.head===this.tail) return;
    let current = this.head;
    while(current!==null){
      let next = current.next;
      while(next!==null){
        if(current.value<next.value){
          let temp = current.value
          current.value = next.value;
          next.value = temp;
        }
        next = next.next;
      }
      current = current.next;
    }
  }
  mergList(l1,l2){
    let newList = new Node(-1);
    let dummy = newList;
    while(l1&&l2){
      if(l1.value<=l2.value){
        dummy.next = l1;
        l1 = l1.next;
      }else{
        dummy.next = l2;
        l2 = l2.next;
      }
      dummy = dummy.next;
    }
    dummy.next = l1||l2;
    return newList.next
  }
  deleteDup(){
    let current = this.head;
    let tempSet = new Set();
    tempSet.add(current.value)
    while(current.next!==null){
      if(tempSet.has(current.next.value)){
        current.next = current.next.next;
      }else{
        tempSet.add(current.next.value)
        current = current.next;
      }
    }
  }
  insertValueAfterX(x,newVal){
    let newNode = new Node(newVal);
    let current = this.head;
    while(current!==null){
      if(current.value===x){
        newNode.next = current.next;
        current.next = newNode;
        return
      }else{
        current = current.next;
      }
    }
  }
  insertValueBeforeX(x,newVal){
    let newNode = new Node(newVal);
    if(this.head.value===x){
      newNode.next = this.head;
      this.head = newNode;
    }else{
      let current = this.head;
      let prev = null;
      while(current.next!==null){
        if(current.next.value===x){
          newNode.next = current.next;
          current.next = newNode;
          return
        }else{
          current = current.next;
        }
      }
    }
  }

  
}
const myList = new LinkedList();

myList.push(1);
myList.push(2);
myList.push(3);





console.log(myList)
console.log(myList)

myList.display();
// myList.insertValueAfterX(2,10)
myList.insertValueBeforeX(2,99)
myList.display();
