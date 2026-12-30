const invoices = [
    {
        id: 1,
        name: 'Office purchases',
        date: new Date(),
        client: {
            id: 2,
            name: 'John',
            lastname: 'Doe',
            age: 20
        },
        items: [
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
        ]
    },
    {
        id: 2,
        name: 'Rooms purchases',
        date: new Date(),
        client: {
            id: 2,
            name: 'John',
            lastname: 'Doe',
            age: 20
        },
        items: [
            {
                product: 'Whiteboard marker',
                price: 21,
                quantity: 20
            },
            {
                product: 'Erase',
                price: 65,
                quantity: 5
            },
            {
                product: 'Liter of alcohol',
                price: 120,
                quantity: 2
            }
        ]
    },
    {
        id: 3,
        name: 'Restrooms purchases',
        date: new Date(),
        client: {
            id: 2,
            name: 'John',
            lastname: 'Doe',
            age: 20
        },
        items: [
            {
                product: 'Toilet paper',
                price: 20,
                quantity: 30
            },
            {
                product: 'Soap',
                price: 99,
                quantity: 5
            },
            {
                product: 'Mop',
                price: 150,
                quantity: 3
            }
        ]
    }
];

const findInvoiceById = (id) => {
    return invoices.find(i=> i.id == id);
}

const findInvoiceByClientName = (clientName) => invoices.find(i => i.client.name === clientName);

export {
    invoices,
    findInvoiceById,
    findInvoiceByClientName
}