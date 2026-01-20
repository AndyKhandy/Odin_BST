class Node {
  value = null;
  left = null;
  right = null;

  constructor(value) {
    this.value = value;
  }
}

class Tree {
  tree = null;

  constructor(arr) {
    this.tree = buildTree(arr);
  }

  insert(value, root = this.tree) {
    if (root == null || root.value == null) {
      return new Node(value);
    }

    if (root.value > value) {
      root.left = this.insert(value, root.left);
    } else {
      root.right = this.insert(value, root.right);
    }

    return root;
  }

  getSuccessor(node) {
    if (!node || !node.right) return null;

    let curr = node.right;
    while (curr.left) {
      curr = curr.left;
    }
    return curr;
  }

  delete(value, root = this.tree) {
    if (root === null) {
      return root;
    }

    if (root.value > value) {
      root.left = this.delete(value, root.left);
    } else if (root.value < value) {
      root.right = this.delete(value, root.right);
    } else {
      if (root.left === null) {
        return root.right;
      }
      if (root.right === null) {
        return root.left;
      }

      const succ = this.getSuccessor(root);
      root.value = succ.value;
      root.right = this.delete(succ.value, root.right);
    }

    return root;
  }

  find(value) {
    let current = this.tree;

    while (current != null) {
      if (current.value == value) {
        return current;
      }

      if (current.value > value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return null;
  }

  levelOrderForEach(callback) {
    if (this.tree == null) return;
    if (typeof callback !== "function" || !callback) {
      throw new Error("A Callback is required!");
    }

    let queue = [];
    queue.push(this.tree);

    while (queue.length > 0) {
      let current = queue.shift();
      console.log(current.value);
      callback(current);
      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }
  }

  inOrderForEach(callback, root = this.tree) {
    if (root == null) return;
    if(typeof callback !== "function" || callback == null) return;
    this.inOrderForEach(callback, root.left);
    console.log(root.value);
    callback(root);
    this.inOrderForEach(callback, root.right);
  }

  inOrderValues(root = this.tree, arr = []) {
    if (root == null) return arr;
    this.inOrderValues(root.left, arr);
    arr.push(root.value);
    this.inOrderValues(root.right, arr);
    return arr;
  }

  preOrderForEach(callback, root = this.tree) {
    if (root == null) return;
    if(typeof callback !== "function" || callback == null) return;
    console.log(root.value);
    callback(root);
    this.preOrderForEach(callback, root.left);
    this.preOrderForEach(callback, root.right);
  }

  postOrderForEach(callback, root = this.tree) {
    if (root == null) return;
    if(typeof callback !== "function" || callback == null) return;
    this.postOrderForEach(callback, root.left);
    this.postOrderForEach(callback, root.right);
    console.log(root.value);
    callback(root);
  }

  depth(value) {
    let current = this.tree;
    let depth = 0;

    while (current !== null) {
      if (current.value === value) {
        return depth;
      }

      if (current.value > value) {
        current = current.left;
      } else {
        current = current.right;
      }

      depth++;
    }

    return -1;
  }

  height(value) {
    let node = this.find(value);
    if (node == null) return null;
    return this.findHeight(node);
  }

  findHeight(node) {
    if (node === null) return -1;
    return (
      1 + Math.max(this.findHeight(node.left), this.findHeight(node.right))
    );
  }

  isBalanced(root = this.tree) {
    if (root == null) {
      return true;
    }
    const leftHeight = this.findHeight(root.left);
    const rightHeight = this.findHeight(root.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return this.isBalanced(root.left) && this.isBalanced(root.right);
  }

  rebalance() {
    let array = this.inOrderValues();
    this.tree = buildTree(array);
  }
}

function buildTree(array) {
  let sortedArray = [...new Set(array)].sort((a, b) => a - b);
  return createBalanceTree(sortedArray, 0, sortedArray.length - 1);
}

function createBalanceTree(arr, start, end) {
  if (start > end) return null;

  let mid = Math.floor((start + end) / 2);
  let root = new Node(arr[mid]);

  root.left = createBalanceTree(arr, start, mid - 1);
  root.right = createBalanceTree(arr, mid + 1, end);

  return root;
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};

let arr = [
  1, 2, 34, 51, 4, 13, 4, 2, 34, 24, 12, 65, 82, 4, 7, 86, 32, 35, 7, 10,
  93, 47, 2, 7, 96, 35,
];
let tree = new Tree(arr);
prettyPrint(tree.tree);
console.log(tree.isBalanced());

tree.levelOrderForEach(()=>{});
console.log("\n");
tree.preOrderForEach(()=>{});
console.log("\n");
tree.inOrderForEach(() => {});
console.log("\n");
tree.postOrderForEach(()=>{});
console.log("\n");


tree.insert(130);
tree.insert(340);
tree.insert(234);
tree.insert(150);
tree.insert(160);
tree.insert(170);

prettyPrint(tree.tree);
console.log(tree.isBalanced());
tree.rebalance();
prettyPrint(tree.tree);
console.log(tree.isBalanced());

tree.levelOrderForEach(()=>{});
console.log("\n");
tree.preOrderForEach(()=>{});
console.log("\n");
tree.inOrderForEach(() => {});
console.log("\n");
tree.postOrderForEach(()=>{});
console.log("\n");