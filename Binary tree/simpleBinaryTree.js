

class Tree{
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

function insert(node,value){
    if(!node) return;
    const queue = [node];
    let newNode = new Tree(value);
    while(queue.length>0){
        const current = queue.shift();
        if(!current.left){
            current.left = newNode;
            return;
        }else{
            queue.push(current.left);
        }
        if(!current.right){
            current.right = newNode;
            return;
        }else{
            queue.push(current.right);
        }
    }
}

function countNodes(node){
    if(!node) return null;
    return 1 + countNodes(node.left) + countNodes(node.right);
}

function findHeight(root){
    if(!root) return 0;
    return Math.max(findHeight(root.left),findHeight(root.right))+1
}

function findDepth(root,target,count=0){
    if(!root) return -1;
    if(root.value===target) return count;
    let leftCount = findDepth(root.left,target,count+1);
    if(leftCount!==-1) return leftCount;
    return findDepth(root.right,target,count+1);
}


function sameTree(t1,t2){
    if(!t1&&!t2) return true;
    if(!t1||!t2) return false;
    if(t1.value!==t2.value) return false;
    return sameTree(t1.left,t2.left)&&sameTree(t1.right,t2.right);
}

// const newTree = new Tree(10);
// insert(newTree,12);
// insert(newTree,15);
// insert(newTree,8);

// console.log(newTree);
// console.log(countNodes(newTree));
// console.log(findHeight(newTree));
// console.log(findDepth(newTree,8));   `


const newT1 = new Tree();
insert(newT1,10);
insert(newT1,13);
insert(newT1,7);
insert(newT1,8);
const newT2 = new Tree();
insert(newT2,10);
insert(newT2,13);
insert(newT2,7);
insert(newT2,8);

console.log(sameTree(newT1,newT2));