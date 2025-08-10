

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
        const newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        }
        this.tail.next = newNode;
        this.tail = newNode;
        return newNode;
    }
    deleteByValue(value){
        if(!this.head) return undefined;
        if(this.head.value === value){
            this.head = this.head.next;
            return;
        }
        let current = this.head;
        while(current!==null){
            if(current.value===value){
                current = current.next;
                return
            }
        }
        return undefined;
    }
}


const myList = new LinkedList();

myList.push(10)
myList.push(20)
myList.push(30)
myList.push(40)

myList.deleteByValue(20);

console.log(222222222)

console.log(myList);





