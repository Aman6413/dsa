class Node {
    constructor(value) {
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}

class LinkedList {
    constructor(value) {
        this.head = {
            value,
            prev: null,
            next: null
        };

        this.tail = this.head;
        this.length = 1;
    }

    append(value) {
        let newNode = new Node(value);

        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
        this.length++;

        return this.printList();
    }

    prepend(value) {
        let newNode = new Node(value); 

        newNode.next = this.head;
        this.head.prev = newNode;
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
        let follower = leader.next;

        newNode.next = follower;
        newNode.prev = leader;
        leader.next = newNode;
        follower.prev = newNode;
        this.length++;

        return this.printList();
    }

    remove(index) {
        let leader = this.traverseToIndex(index - 1);
        let unwantedNode = leader.next;
        leader.next = unwantedNode.next;
        unwantedNode.next.prev = leader;
        this.length--;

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