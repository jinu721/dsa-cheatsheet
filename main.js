
class TreeNode{
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}


function insert(node,value){
    let newNode = new TreeNode(value);
    let queue = [node];
    while(queue.length>0){
        let current = queue.shift();
        if(!current.left){
            current.left=newNode;
            return;
        }else{
            queue.push(current.left);
        }
        if(!current.right){
            current.right=newNode;
            return;
        }else{
            queue.push(current.right);
        }
    }
}


const newTree1 = new TreeNode(10);

insert(newTree1,11)
insert(newTree1,3)

const newTree2 = new TreeNode(10);

insert(newTree2,11)
insert(newTree2,3)



function sameTree(t1,t2){
    if(!t1&&!t2) return true;
    if(!t1||!t2) return false;
    if(t1.value!==t2.value) return false;
    return sameTree(t1.left,t2.left)&&sameTree(t1.right,t2.right);
}



class Node{
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BST{
    constructor() {
        this.root = null;
    }
    insert(value){
        let newNode = new Node(value);
        if(!this.root){
            this.root = newNode;
        }else{
            let current = this.root;
            while(true){
                if(value<current.value){
                    if(!current.left){
                        current.left = newNode;
                        return;
                    }else{
                        current = current.left;
                    }
                }else if(value>current.value){
                    if(!current.right){
                        current.right = newNode;
                        return;
                    }else{
                        current = current.right;
                    }
                }
            }
        }
    }
}

const newBST = new BST();

newBST.insert(10)
newBST.insert(21)
newBST.insert(8)

function validBST(node,min=-Infinity,max=Infinity){
    if(!node) return true
    if(node.value<=min||node.value>=max) return false;
    return validBST(node.left,min,node.value)&&validBST(node.right,node.value,max);
}


function findHeight(tree,count=0){
    if(!tree) return 0;
    // if(tree) count++;
    return Math.max(findHeight(tree.left,count+1),findHeight(tree.right,count+1))+1
}

console.log(sameTree(newTree1,newTree2))
console.log(validBST(newBST))
console.log(findHeight(newBST))



const obj = {
    get(){
        console.log(this)
    }
}

{}
obj.get()