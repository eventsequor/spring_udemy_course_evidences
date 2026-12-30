const users = ['Ana', 'Maria', 'Juan', 'Sebastian', 'John']

const [variable, variable2, ,variable4] = users;

console.log(`${variable} - ${variable2} - ${variable4}`);

const [,,element2, ...restElements] = users;

console.log(restElements);