const products = ['Table', 'Shair', 'Notebook', 'Keyboard'];

// use the same list instance to append
products.push('Monitor', 'Tv');

const fruits = ['Pears', 'Apples', 'Watermelon', 'blackberries'];


const gloseryShopping = [... fruits, ...products];

console.log(gloseryShopping);
// concat returns a new instance
let newProduct = products.concat('Mouse', 'Whiteboard');

console.log(newProduct);


