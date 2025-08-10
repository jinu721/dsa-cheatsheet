


class MinHeap{
    constructor() {
        this.heap = [];
    }
    parentIndex(index){
        return Math.floor((index-1)/2);
    }
    leftIndex(index){
        return 2*index+1
    }
    rightIndex(index){
        return 2*index+2
    }
    insert(value){
        this.heap.push(value);
        this.heapifyUp(this.heap.length-1)
    }
    heapifyUp(index){
        let parentIndex = this.parentIndex(index);
        while(parentIndex>=0&&this.heap[index]>this.heap[parentIndex]){
            [this.heap[index],this.heap[parentIndex]] = [this.heap[parentIndex],this.heap[index]];
            index = parentIndex;
            parentIndex = this.parentIndex(index);
        }
    }
    remove(){
        if(this.heap.length === 0) return null;
        const root = this.heap[0];
        this.heap[0] = this.heap[this.heap.length-1];
        this.heap.pop();
        this.heapifyDown(0);
        return root;
    }
    heapifyDown(index){
        let smallest = index;
        let leftIndex = this.leftIndex(index);
        let rightIndex = this.rightIndex(index);
        let size = this.heap.length;
        if(leftIndex<size&&this.heap[leftIndex]<this.heap[smallest]){
            smallest= leftIndex;
        }
        if(rightIndex<size&&this.heap[rightIndex]<this.heap[smallest]){
            smallest = rightIndex;
        }
        if(index!==smallest){
            [this.heap[index],this.heap[smallest]] = [this.heap[smallest],this.heap[index]];
            this.heapifyDown(smallest);
        }
    }
    peek(){
        return this.heap.length?this.heap[0]:null;
    }
    buildUp(arr){
        this.heap = arr;
        for(let i=Math.floor(this.heap.length/2);i>=0;i--){
            this.heapifyDown(i);
        }
    }
}


function heapSort(arr){
    const newHeap = new MinHeap();
    newHeap.buildUp(arr);
    let result = [];
    while(newHeap.heap.length>0){
        result.push(newHeap.remove())
    }
    return result;
}

const newHeap = new MinHeap();

newHeap.insert(10)
newHeap.insert(8)
newHeap.insert(3)

newHeap.remove(3)

console.log(newHeap);
console.log(heapSort([4,1,3,2,6,5]));