//10 --> 5 --> 16

// let myLinkedList = {
//     head: {
//         value: 10,
//         next: {
//             value: 5,
//             next: {
//                 value: 16,
//                 next: null
//             }
//         }
//     }
// };

class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor(value) {
        this.head = {
            value,
            next: null
        };

        this.tail = this.head;
        this.length = 1;
    }

    append(value) {
        let newNode = new Node(value);

        this.tail.next = newNode;
        this.tail = newNode;
        this.length++;

        return this.printList();
    }

    prepend(value) {
        let newNode = new Node(value); 

        newNode.next = this.head;
        this.head = newNode;
        this.length++;

        return this.printList();
    }

    insert(index, value) {
        if(index === 0) {
            this.prepend(value);
            return;
        }

        if(index >= this.length) {
            this.append(value);
            return;
        }

        let newNode = new Node(value);

        let leader = this.traverseToIndex(index - 1);

        newNode.next = leader.next;
        leader.next = newNode;
        this.length++;

        return this.printList();
    }

    remove(index) {
        let leader = this.traverseToIndex(index - 1);
        let unwantedNode = leader.next;
        leader.next = unwantedNode.next;
        this.length--;

        return this.printList();
    }

    reverse() {
        if(!this.head.next) {
            return this;
        }

        let first = this.head;
        this.tail = this.head;
        let second = this.head.next;

        while(second) {
            let tmp = second.next;
            second.next = first;
            first = second;
            second = tmp;
        }
        this.head.next = null;
        this.head = first;

        return this.printList();
    }

    traverseToIndex(index) {
        let counter = 0;
        let currentNode = this.head;
        while(counter !== index) {
            currentNode = currentNode.next;
            counter++;
        }

        return currentNode;
    }

    printList() {
        let arr = [];

        let currentNode = this.head;
        while(currentNode !== null) {
            arr.push(currentNode.value);
            currentNode = currentNode.next;
        }

        console.log(arr);
    }
}

let myLinkedList = new LinkedList(10);

myLinkedList.append(5);
myLinkedList.append(16);

myLinkedList.prepend(1);

myLinkedList.insert(2, 99);

myLinkedList.remove(2);

myLinkedList.reverse();