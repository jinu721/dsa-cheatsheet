// Yes, you can solve it using three variables: prev, temp, and current. Here's how you can approach the problem:

// Initial Setup:

// prev: Initially, set it to null because the last node will point to null.
// temp: This will be used to temporarily store the current.next to not lose track of the next node while reversing the pointer.
// current: This starts at head and is used to traverse the list.
// The Process:

// The idea is to reverse the next pointer of each node one by one as you traverse the list, and shift the prev, current, and temp accordingly.
// Code Implementation:
// javascript
// Copy code

// 1 -> 2 -> 3 -> 4 -> null

function reverseLinkedList(head) {
  let prev = null; // Initially, prev is null because the last node should point to null
  let current = head; // Start with the head of the list
  let temp = null; // Temporary variable to hold the next node

  while (current !== null) {
    // Save the next node
    temp = current.next; // null

    // Reverse the current node's pointer
    current.next = prev; //4->3->2->1 -> null

    // Move prev and current one step forward
    prev = current; //4->3->2->1 -> null
    current = temp; //null
  }

  // After the loop, prev will be at the new head of the reversed list
  return prev;
}

// after first loop :
// prev = 1-> null
// current = 2 -> 3 -> 4 -> null

// after second loop :
// prev = 2 -> 1 -> null
// current = 3 -> 4 -> null

// after third loop :
// prev = 3-> 2 -> 1 -> null
// current =  4 -> null

// after last loop :
// prev = 4->3-> 2 -> 1 -> null
// current =   null




// 1 -> 2 -> 3 -> 4 -> 5 -> null  target = 4;

function deleteByValue(value) {
  if (!this.head) return undefined; // if linked list empty
  if (this.head.value === value) {
    this.head = this.head.next; // if the target is first item mean this.head , we can directly change the pointer with next;
    return;
  }
  // other cases
  let current = this.head; // initally set current :- 1 -> 2 -> 3 -> 4 -> 5 -> null
  while (current.next !== null) { // if current.next === null then loop ends
    if (current.next.value === value) { 
      if (current.next === this.tail) {
        this.tail = current;
      }
      current.next = current.next.next;
      return;
    }
    current = current.next;
  }
  return undefined;
}



// after first loop :
// current.next.value = 2 its not equals to 4 so 
// current =  current.next ,  mean current move forward to next point , to the (2) 

// after second loop :
// current.next.value = 3 its not equals to 4 so 
// current =  current.next,  mean current move forward to next point , to the (3) 

// after third loop :
// current.next.value = 4 is equals to 4 so 
// current.next =  current.next.next, mean the current pointer changed to next pointer , so we successfully deleted the specific value 