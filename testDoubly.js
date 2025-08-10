class Node{
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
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
            newNode.prev = this.tail;
            this.tail = newNode;
        }
    }
    pop(){
        if(!this.head) return undefined;
        if(this.head===this.tail){
            this.head = null;
            this.tail = null;
        }else{
            this.tail = this.tail.prev
            this.tail.prev = null;
            this.tail.next = null;
        }
    }
    unshift(value){
        let newNode = new Node(value);
        if(!this.tail){
            this.head = newNode;
            this.tail = newNode;
        }else{
            this.head.prev = newNode;
            newNode.next = this.head;
            this.head = newNode;
        }
    }
    shift(){
        if(!this.head) return undefined;
        if(this.head===this.tail){
            this.head = null;
            this.tail = null;
        }else{
            this.head = this.head.next;
            this.head.prev = null
        }
    }
    travelForward(){
        if(!this.head) return undefined
        let res = 'null <--> ';
        let current = this.head;
        while(current!==null){
            res += `${current.value} <--> `;
            current = current.next;
        }
        res+= `<--> null`
        console.log(res);
    }
    travelBack(){
        if(!this.head) return undefined
        let res = 'null <--> ';
        let current = this.tail;
        while(current!==null){
            res += `${current.value} <--> `;
            current = current.prev;
        }
        res+= `<--> null`
        console.log(res);
    }
    reverse() {
        if(!this.head) return undefined;
        if(this.head===this.tail) return;
        let current = this.head;
        while(current!==null){
            let temp = current.next;
            current.next = current.prev;
            current.prev = current;
            current = temp
        }
        let temp = this.head;
        this.head = this.tail;
        this.tail = temp;
    }
}

const myList = new LinkedList();

myList.push(12);
myList.push(11);
myList.push(13);
myList.push(14);


console.log(myList);
myList.reverse()
console.log(myList);

// myList.travelForward();
// myList.travelBack();