const mypromise = new Promise((resolve, reject) => {
    const username = "kavin"; 

    if (username && username.length >= 4) {
        resolve(`Promise resolved: Welcome ${username}!`);
    } else {
        reject("Promise rejected: Invalid username");
    }
});

mypromise
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.error(error);
    });
