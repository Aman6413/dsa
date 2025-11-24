class MyArray {
    constructor() {
        this.length = 0;
        this.data = {};
    }

    get(index) {
        return this.data[index];
    }

    push(item) {
        this.length++;
        this.data[this.length - 1] = item;
    }

    pop() {
        delete this.data[this.length - 1];
        this.length--;
    }

    insert(item, index) {
        this.length++;

        for(let i = this.length - 1; i > index; i--) {
            this.data[i] = this.data[i - 1];
        }

        this.data[index] = item;
    }

    delete(index) {
        for(let i = index; i < this.length - 1; i++) {
            this.data[i] = this.data[i + 1];
        }

        delete this.data[this.length - 1];
        this.length--;
    }
}

let arr = new MyArray();

arr.push('a');
arr.push('b');
arr.push('d');
arr.push('d');

arr.pop();

arr.insert('c', 2);

arr.delete(2);

console.log(arr);