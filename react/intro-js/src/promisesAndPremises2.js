import { findInvoiceById } from "./data/invoices";

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const result = findInvoiceById(4);
        if (result) 
            resolve(result);
        else
            reject({error: 'Error there was not found any object with id 4'})
    }, 2500);
});


promise.then((result) => {
        console.log("Doing a task with a delay");
        console.log(`The invoice is ${JSON.stringify(result, null, 2)}`);

}).catch((error) => {
    console.error(error);
});
