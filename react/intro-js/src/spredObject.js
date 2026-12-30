let invoice = {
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

const invoice2 = { ...invoice }; // Here we create a object copy
 
console.log(`Are invoices iequlas? ${invoice === invoice2}`);