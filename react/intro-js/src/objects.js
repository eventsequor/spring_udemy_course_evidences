let invoice = {
    id: 10,
    name: 'Office purchases',
    date: new Date(),
    client: 'John Doe',
    total: 1000
};

console.log(invoice);
console.log(invoice.date);

invoice.client = 'Pepe Roe';

console.log(invoice.client)

// Other class

invoice = {
    id: 10,
    name: 'Office purchases',
    date: new Date(),
    client: {
        id: 2,
        name: 'John',
        lastname: 'Doe',
        age: 20
    },
    total: 1000
};

console.log(invoice);

// Function into objects
invoice = {
    id: 10,
    name: 'Office purchases',
    date: new Date(),
    client: {
        id: 2,
        name: 'John',
        lastname: 'Doe',
        age: 20
    },
    total: 1000,
    greeting: function() {
        return `Hi ${this.client.name}`;
    }
};

console.log("function with function")

const greeting = invoice.greeting();
console.log(greeting);

// list of items

invoice = {
    id: 10,
    name: 'Office purchases',
    date: new Date(),
    client: {
        id: 2,
        name: 'John',
        lastname: 'Doe',
        age: 20
    },
    items:[
        {
            product: 'keyboard',
            price: 399,
            quantity: 2
        },
        {
            product: 'mouse',
            price: 200,
            quantity: 1
        },
        {
            product: 'paper',
            price: 100,
            quantity: 10
        }
    ],
    total: function () {
        let total = 0;
        this.items.forEach(item => {
            total = total + item.price * item.quantity;
        });
        return total;
    },
    greeting: function() {
        return `Hi ${this.client.name}`;
    }
};

console.log(`Total ${invoice.total()}`);

