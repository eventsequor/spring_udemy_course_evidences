import { findInvoiceById } from "./data/invoices";

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Doing a task with a delay");
        const result = findInvoiceById(1);
        console.log(`The invoice is ${JSON.stringify(result, null, 2)}`);
    }, 2500);
});

