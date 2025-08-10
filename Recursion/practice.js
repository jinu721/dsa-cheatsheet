// Q :-  Factorial of a number

function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(10));

// Q :-  Fibonacci of a number

function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Q :-  binary search of a number

function binarySearchRecursive(nums, target, left, right) {
  if (left <= right) return -1;
  let mid = Math.floor((left + right) / 2);
  if (nums[mid] === target) {
    return mid;
  } else if (nums[mid] < target) {
    return binarySearchRecursive(nums, target, mid + 1, right);
  } else {
    return binarySearchRecursive(nums, target, left, mid-1);
  }
}

console.log(factorial(10));
console.log(fibonacci(10));
console.log(binarySearch([1, 2, 3, 4, 5, 6, 7, 8], 3));
