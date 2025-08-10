

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ Single linked list ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class SingleLinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
    }
    push(value){
        let newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        }
        this.tail.next = newNode;
        this.tail = newNode;
    }
    // ~~~~~~~~~~~~~~~ Create a Singly Linked List and display all its elements.
    display(){
        let current = this.head;
        let res = "";
        while(current!==null){
            res+=`${current.value} -> `
            current = current.next;
        }
        res+="null";
        console.log(res);
    }
    // ~~~~~~~~~~~~~~~ Reverse a Singly Linked List.
    reverse(){
        if(!this.head) return undefined;
        if(this.head===this.tail) return;
        let prev = null;
        let current = this.head;
        this.tail = this.head;
        while(current!==null){
            let temp = current.next;
            current.next = prev;
            prev = current;
            current = temp;
        }
        this.head = prev;
        return prev;
    }
    sort(){
        let current = this.head;
        while(current){
            let nextNode = current.next;
            while(nextNode){
                if(current.value>nextNode.value){
                    [current.value,nextNode.value] = [nextNode.value,current.value];
                }
                nextNode = nextNode.next;
            }
            current = current.next;
        }
    }
    
    // ~~~~~~~~~~~~~~~ Find the middle element of a Singly Linked List.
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
    findNthFromEnd(n){
        if(!this.head) return undefined;
        if(this.head===this.tail) return this.head.value;
        let length = 0;
        let current = this.head;
        while(current!==null){
            current = current.next;
            length++;
        }
        let elemToFind = length-n;
        if(elemToFind===0) return this.head.value;
        current = this.head;
        let i = 0;
        while(i<elemToFind){
            current = current.next
            i++;
        }
        if(current === null) return 'out of boudry';
        return current.value;
    }
    deleteNthFromEnd(n){
        let current = this.head;
        let length = 0;
        while(current!==null){
            length++;
            current = current.next;
        }
        let deletePos = length-n;
        if(deletePos===0){
            this.head = this.head.next;
            return;
        }
    }
    findCycle(){
        if(!this.head) return false;
        let slow = this.head;
        let fast = this.head;
        while(fast!==null&&fast.next!==null){
            slow = slow.next;
            fast = fast.next.next;
            if(slow===fast) return true;
        }
        return false;
    }
      mergeTwoSortedList(l1,l2){
        let dummy = new Node(-1);
        let current = dummy;
        while(l1&&l2){
            if(l1.value<=l2.value){
                current.next = l1;
                l1 = l1.next;
            }else{
                current.next = l2;
                l2 = l2.next;
            }
            current = current.next;
        }
        current.next = l1 || l2;
        return dummy.next;
      }
      removeDup(){
        if(!this.head) return undefined;
        let current = this.head;
        while(current!==null&&current.next!==null){
            if(current.value===current.next.value){
                current.next = current.next.next;
            }
            current = current.next;
        }
      }
      palidrome(){
        let temp = [];
        let current = this.head;
        while(current!==null){
            temp.push(current.value);
            current = current.next;
        }
        for(let i=0;i<temp.length/2;i++){
            if(temp[i]!==temp[temp.length-i-1]){
                return false
            }
        }
        return true;
      }
      toLinkedList(){
        
      }
}

const myNewList = new SingleLinkedList();

myNewList.push(2);
myNewList.push(1);
myNewList.push(4);
myNewList.push(3)

myNewList.sort()

myNewList.display()


//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ Doubly linked list ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~


// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null;
//         this.prev = null;
//     }
// }

// // null <- 1 ->  <- 2 ->  null 



// class DoublyLinkedList{
//     constructor(){
//         this.head = null;
//         this.tail = null;
//     }
//     push(value){
//         let newNode = new Node(value);
//         if(!this.head){
//             this.head = newNode;
//             this.tail = newNode;
//         }else{
//             newNode.prev = this.tail;
//             this.tail.next = newNode;
//             this.tail = newNode;
//         }
//         return newNode;
//     }
//     pop(){
//         if(!this.head) return undefined;
//         let removedNode = this.tail;
//         if(this.head===this.tail){
//             this.head = null;
//             this.tail = null;
//         }else{
//             this.tail = this.tail.prev;
//             this.tail.next = null;
//             removedNode.prev = null;
//         }
//         return removedNode;
//     }
//     unshift(value){
//         let newNode = new Node(value);
//         if(!this.head){
//             this.head =newNode;
//             this.tail =newNode;
//         }else{
//             newNode.next = this.head;
//             this.head.prev = newNode;
//             this.head = newNode;
//         }
//         return newNode;
//     }
//     shift(){
//         if(!this.head) return undefined;
//         let removedNode = this.head;
//         if(this.head===this.tail){
//             this.head = null;
//             this.tail = null;
//         }else{
//             this.head = this.head.next;
//             this.head.prev = null;
//         }
//         return removedNode;
//     }
//     reverse(){
//         // if(!this.head) return undefined;
//         // if(this.head===this.tail) return;
//         // let current = this.head;
//         // while(current!==null){
//         //     let temp = 
//         // }
//     }
// }

// const myNewList = new DoublyLinkedList();

// myNewList.push(1);
// myNewList.push(2);
// myNewList.push(3);
// myNewList.push(4);

// myNewList.pop()
// myNewList.unshift(10)
// myNewList.shift()

// console.log(myNewList);