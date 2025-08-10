class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class Queue{
    constructor(){
        this.front = null;
        this.near = null;
    }
    enqueue(value){
        let newNode = new Node(value);
        if(this.isEmpty()){
            this.front = this.near = newNode;
        }else{
            this.near.next = newNode;
            this.near = newNode;
        }
        return newNode.value;
    }
    dequeue(){
        if(this.isEmpty()) return undefined;
        let removedQueue = this.front;
        if(this.front===this.near){
            this.front = this.near = null;
        }else{
            this.front = this.front.next;
        }
        return removedQueue.value;
    }
    peek(){
        return this.front.value;
    }
    isEmpty(){
        return this.front === null;
    }
}

const myQueue = new Queue();

myQueue.enqueue(10)
myQueue.enqueue(20)
myQueue.enqueue(30)

myQueue.dequeue()

console.log(myQueue);





class Queue{
    constructor(){
        this.queue = [];
    }
    enquque(value,priority){
        const node = {value,priority};
        let added = false;
        for(let i=0;i<this.queue.length;i++){
            if(priority<this.queue[i].priority){
                this.queue.splice(i,0,node);
                added = true;
                break;
            }
        }
        if(!added){
            this.queue.push(node);
        }
    }
    dequeue(){
        return this.queue.shift()
    }
}


const newQueue = new Queue();

newQueue.enquque("task 1",4);
newQueue.enquque("task 2",1);

newQueue.dequeue()

console.log(newQueue);







