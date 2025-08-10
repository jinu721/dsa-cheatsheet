
class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class Stack{
    constructor(){
        this.top = null;
    }
    push(value){
        let newNode = new Node(value);
        newNode.next =  this.top;
        this.top = newNode;
    }
    pop(){
        if(this.isEmpty()) return undefined;
        let removedNode = this.top;
        this.top = this.top.next;
        return removedNode.value;
    }
    peek(){
        return this.top.value
    }
    isEmpty(){
        return this.top === null;
    }
}

 const myStack = new Stack();

 myStack.push(10)
 myStack.push(20)
 myStack.push(30)
 myStack.push(40)

 function reverseStr(str){
    let newStack = [];
    for(let char of str){
        newStack.push(char);
    }
    let reversed = "";
    while(newStack.length>0){
        reversed += newStack.pop();
    }
    return reversed
 }
 // {([])} // {()}


 function parentheses(expression){
    let newStack = new Stack();
    for(let exp of expression){
        if(exp==='{'||exp==='['||exp==='('){
            newStack.push(exp);
        }else{
            if(newStack.isEmpty()){
                return false;
            }else{
                let temp = newStack.pop();
                if(
                    exp==='}'&&temp!=='{'||
                    exp===']'&&temp!=='['||
                    exp===')'&&temp!=='('
                ){
                    return false;
                }
            }
        }
    }
    return true;
 }

 console.log(parentheses('([{}])'));