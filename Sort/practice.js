function bubbleSortStringsByLength(arr) {
    for(let i=0;i<arr.length-1;i++){
        let isSwaped = false;
        for(let j=0;j<arr.length-1;j++){
            if(arr[j].length>arr[j+1].length){
                [arr[j],arr[j+1]] = [arr[j+1],arr[j]];
                isSwaped = true;
            }
        }
        if(!isSwaped) return arr;
    }
    return arr;
}


const result  = bubbleSortStringsByLength(["apple", "banana", "cherry", "date"]);
console.log(result)

// Output: ["date", "apple", "banana", "cherry"]


function isSorted(arr) {
    for(let i=0;i<arr.length-1;i++){
        let isSorted = true;
        for(let j=0;j<arr.length-1;j++){
            if(arr[j]>arr[j+1]){
                isSorted = false;
            }
        }
        if(isSorted){
            return true;
        }else{
            return false;
        }
    }
}

console.log(isSorted([1, 2, 3, 4, 5])); // true
console.log(isSorted([5, 4, 3, 2, 1])); // false




function insertionSortByProperty(arr) {
    for(let i=1;i<arr.length;i++){
        let temp = arr[i];
        let j = i-1;
        while(j>=0&&arr[j].age>temp.age){
            arr[j+1] = arr[j];
            j--;
        }
        arr[j+1] = temp
    }
    return arr;
}


console.log(insertionSortByProperty([{ name: "John", age: 28 }, { name: "Jane", age: 22 }, { name: "Bob", age: 24 }]));
// Output: [{ name: "Jane", age: 22 }, { name: "Bob", age: 24 }, { name: "John", age: 28 }]




function insertionSortSteps(arr) {
    for(let i=1;i<arr.length;i++){
        let temp = arr[i];
        let j = i-1;
        while(j>=0&&arr[j]>temp){
            arr[j+1] = arr[j];
            j--;
            console.log(arr)
        }
        arr[j+1] = temp;
    }
}


console.log('Array before :-',[5, 3, 8, 4, 2])

insertionSortSteps([5, 3, 8, 4, 2]);
// Output: Print intermediate steps during sorting.


function findKthSmallest(arr, k) {
    for(let i=0;i<k;i++){
        let min = i;
        for(let j=i+1;j<arr.length;j++){
            if(arr[j]<arr[min]){
                min = j;
            }
        }
        if(min!==i){
            [arr[i],arr[min]] = [arr[min],arr[i]];
        }
    }
    return arr[k-1];    
}


console.log(findKthSmallest([5, 2, 8, 3, 9, 1], 3));
// Output: 3 (the 3rd smallest element)



function selectionSortMixed(arr) {
    for(let i=0;i<arr.length;i++){
        let minIndex = i;
        for(let j=i+1;j<arr.length;j++){
            if(arr[j]<arr[minIndex]){
                minIndex = j;
            }
        }
        if(i!==minIndex){
            [arr[i],arr[minIndex]] = [arr[minIndex],arr[i]];
        }
    }
    return arr;
}


console.log(selectionSortMixed([4, -1, -5, 6, 0]));
// Output: [-5, -1, 0, 4, 6]