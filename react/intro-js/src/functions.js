function sayHello(names='Eder') {
    const greeeting = `Hello ${names}`;
    return greeeting;
}

const greeting = sayHello("Joel");
console.log(greeting);


const sayHello3 = (names = 'Eder') => {
    return `Hello ${names}`;
}

const sayHello2 = (names='Leandro') => `Hello ${names}`;

const greeting2= sayHello("Joel");
console.log(greeting2);

const greeting3 = sayHello2("Joel2");
console.log(greeting3);