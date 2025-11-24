class Stack {
    constructor() {
        this.data  = [];
    }

    push(value) {
        this.data.push(value);
    }

    pop() {
        this.data.pop();
    }

    peek() {
        return this.data[this.data.length - 1];
    }

    isEmpty() {
        return this.data.length === 0;
    }
}

let myStack = new Stack();
myStack.push('google');
myStack.push('udemy');
myStack.push('discord');

console.log(myStack.peek());

myStack.pop();

console.log(myStack.peek());

console.log(myStack.isEmpty());

console.log(myStack);