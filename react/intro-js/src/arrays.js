const products = ['Table', 'Shair', 'Notebook', 'Keyboard'];

products.push('Monitor', 'Tv');

console.log(products);

products.forEach(p => console.log(p));

console.log("=======");
products.forEach(function(p){
    console.log(p);
});

console.log("============");
products.forEach(console.log);

console.log("=============");
for (const product of products){
    console.log(product);
}

console.log("=============");
for (let i = 0; i< products.length; i++){
    console.log(`Item: [${(i+1)}] ${products[i]}`)
}