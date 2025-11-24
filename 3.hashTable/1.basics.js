let obj = {
    name: 'Aman',
    age: 20,
    gender: 'Male',
    greetings: function() {
        console.log(`Hi, I am ${this.name}`);
    }
};

obj.name;// O(1)
obj.greetings();// O(1)

obj.phone = '8950067431';

// console.log(obj);

let map = new Map();

let set = new Set();