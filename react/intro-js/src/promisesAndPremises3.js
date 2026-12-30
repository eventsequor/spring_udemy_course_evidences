import { findInvoiceById } from "./data/invoices";


const findAnInvoiceByid = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const result = findInvoiceById(id);
            if (result)
                resolve(result);
            else
                reject({ error: `Error there was not found any object with id ${id}` })
        }, 2500);
    });
}

findAnInvoiceByid(4)
    .then(console.log)
    .catch(console.error);