class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }
  printTree(node = this.root, prefix = "", isLeft = true) {
    if (node.right) {
      this.printTree(node.right, prefix + (isLeft ? "│   " : "    "), false);
    }

    console.log(prefix + (isLeft ? "└── " : "┌── ") + node.value);

    if (node.left) {
      this.printTree(node.left, prefix + (isLeft ? "    " : "│   "), true);
    }
  }
  insert(value) {
    let newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
    } else {
      let current = this.root;
      while (true) {
        if (value < current.value) {
          if (!current.left) {
            current.left = newNode;
            return;
          } else {
            current = current.left;
          }
        } else if (value > current.value) {
          if (!current.right) {
            current.right = newNode;
            return;
          } else {
            current = current.right;
          }
        }
      }
    }
  }
  remove(node, value) {
    if (!node) return null;
    if (value < node.value) {
      node.left = this.remove(node.left, value);
    } else if (value > node.value) {
      node.right = this.remove(node.right, value);
    } else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const minSuccessor = this.finMin(node.right);
      node.value = minSuccessor.value;
      node.right = this.remove(node.right, minSuccessor.value);
    }
    return node;
  }
  finMin(node) {
    while (node.left) node = node.left;
    return node;
  }
  finMax(node) {
    while (node.right) node = node.right;
    return node;
  }
  inOrderTraversal(node = this.root) {
    if (node) {
      this.inOrderTraversal(node.left);
      console.log(node.value);
      this.inOrderTraversal(node.right);
    }
  }
  preOrderTraversal(node = this.root) {
    if (node) {
      console.log(node.value);
      this.preOrderTraversal(node.left);
      this.preOrderTraversal(node.right);
    }
  }
  postOrderTraversal(node = this.root) {
    if (node) {
      this.postOrderTraversal(node.left);
      this.postOrderTraversal(node.right);
      console.log(node.value);
    }
  }
  validBST(node = this.root, min = -Infinity, max = Infinity) {
    if (!node) return true;
    if (node.value <= min || node.value >= max) return false;
    return (
      this.validBST(node.left, min, node.value) &&
      this.validBST(node.right, node.value, max)
    );
  }
  countNodes(node = this.root) {
    if (!node) return 0;
    return 1 + this.countNodes(node.left) + this.countNodes(node.right);
  }
  findHeight(node = this.root, count = 0) {
    if (!node) return count;
    return Math.max(
      this.findHeight(node.left, count + 1),
      this.findHeight(node.right, count + 1)
    );
  }
  findDepth(target, node = this.root, count = 0) {
    if (!node) return -1;
    if (target === node.value) return count;
    const leftCall = this.findDepth(target, node.left, count + 1);
    if (leftCall !== -1) return leftCall;
    return this.findDepth(target, node.right, count + 1);
  }
  sameTree(tree1, tree2) {
    if (!tree1 && !tree2) return true;
    if (!tree1 || !tree2) return false;
    if (tree1.value !== tree2.value) return false;
    return (
      this.sameTree(tree1.left, tree2.left) &&
      this.sameTree(tree1.right, tree2.right)
    );
  }
  closestValue(target, node = this.root, closest = node.value) {
    if (!node) return closest;
    if (Math.abs(target - closest) > Math.abs(target - node.value)) {
      closest = node.value;
    }
    if (target < node.value) {
      return this.closestValue(target, node.left, closest);
    } else if (target > node.value) {
      return this.closestValue(target, node.right, closest);
    }
  }
  isBalanced(node = this.root) {
    const helper = (node) => {
      if (!node) return 0;
      let left = helper(node.left);
      if (left === -1) return -1;
      let right = helper(node.right);
      if (right === -1) return -1;
      if (Math.abs(left - right) > 1) return -1;
      return Math.max(left, right) + 1;
    };
    return helper(node) !== -1;
  }
  findMax(node = this.root) {
    if (!node) return -Infinity;
    let left = this.findMax(node.left);
    let right = this.findMax(node.right);
    return Math.max(node.value, left, right);
  }
  countLeaf(node = this.root) {
    if (!node) return 0;
    if (!node.left && !node.right) return 1;
    return this.countLeaf(node.left) + this.countLeaf(node.right);
  }
  findSum() {
    const secMin = (node) => {
      let parent = null;
      let current = node;
      while (current.left) {
        parent = current;
        current = current.left;
      }
      if (current.right) {
        while (current.right) current = current.right;
        return current.value;
      }
      return parent.value;
    };
    const secMax = (node) => {
      let parent = null;
      let current = node;
      while (current.right) {
        parent = current;
        current = current.right;
      }
      if (current.left) {
        while (current.left) current = current.left;
        return current.value;
      }
      return parent.value;
    };
    return secMin(this.root) + secMax(this.root);
  }
  findSumRec() {
    let values = [];
    const inOrder = (node) => {
      if (node) {
        inOrder(node.left);
        values.push(node.value);
        inOrder(node.right);
      }
    };
    inOrder(this.root);
    return values[1] + values[values.length - 2];
  }
}

const newBST = new BST();

newBST.insert(10);
newBST.insert(8);
newBST.insert(13);
newBST.insert(11);
newBST.insert(6);

// const newBST2 = new BST();

// newBST2.insert(10);
// newBST2.insert(8);
// newBST2.insert(13);
// newBST2.insert(11);
// newBST2.insert(6);

newBST.printTree();
console.log(newBST.closestValue(10.3));
