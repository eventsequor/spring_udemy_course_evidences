const httpClient = fetch("https://jsonplaceholder.typicode.com/users");

httpClient.then(console.log)
    .catch(console.log);

// httpClient
//     .then(response => {
//         response.json().then(data => {
//             console.log(data);
//         });
//     }).catch(console.log);


httpClient
    .then(response => response.json())
    .then(data => console.log(data));

