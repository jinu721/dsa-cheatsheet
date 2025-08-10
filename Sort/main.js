let nums = [4, 5, 1, 3, 2, 7, 6];

function bubbleSort(arr, n) {
  for (let i = 0; i < n - 1; i++) {
    let isSwapped = false;
    for (let j = 0; j < n - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        isSwapped = true;
      }
    }
    if (!isSwapped) return arr;
  }
  return arr;
}

function selectionSort(arr,n) {
  for (let i = 0; i < n; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[min]) {
        min = j;
      }
    }
    if(min!==i){
      [arr[i],arr[min]] = [arr[min],arr[i]];
    }
  }
  return arr
}

// 2,4,5,5,3,6
// i = 3 j=2

function insertionSort(arr,n){
  for(let i=1;i<n;i++){
    let temp = arr[i];
    let j=i-1;
    while(j>=0&&arr[j]>temp){
      arr[j+1] = arr[j];
      j--;
    }
    arr[j+1] = temp;
  }
  return arr;
}


function quickSort(arr,low=0)

function quickSort(arr,low=0,high=arr.length-1){
  if(low<high){
    let pivotIndex = pivotHelper(arr,low,high);
    quickSort(arr,low,pivotIndex-1);
    quickSort(arr,pivotIndex+1,high);
  }
  return arr;
}

function pivotHelper(arr,low,high){
  let pivot = arr[high];
  let i = low-1;
  for(let j=low;j<high;j++){
    if(arr[j]<pivot){
      i++;
      [arr[i],arr[j]] = [arr[j],arr[i]];
    }
  }
  [arr[i+1],arr[high]] = [arr[high],arr[i+1]];
  return i+1;
}


function mergerSort(arr){
  if(arr.length<=1) return arr;
  let mid = Math.floor(arr.length/2);
  let left = arr.slice(0,mid);
  let right = arr.slice(mid);
  return mergeHelper(mergerSort(left),mergerSort(right));
}

function mergeHelper(left,right){
  let result = [];
  let leftIndex = 0;
  let rightIndex = 0;
  while(leftIndex<left.length&&rightIndex<right.length){
    if(left[leftIndex]<right[rightIndex]){
      result.push(left[leftIndex]);
      leftIndex++;
    }else{
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }
  return result.concat(left.slice(leftIndex),right.slice(rightIndex));
}

console.log(mergerSort(nums));
