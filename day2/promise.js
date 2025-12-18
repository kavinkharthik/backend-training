const mypromise = new Promise((resolve, reject) => {
    const condition = true; // You can change this to false to test rejection
    if (condition) {
        resolve("Promise resolved successfully!");
    } else {
        reject("Promise rejected!");
    }
});

mypromise
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.error(error);
    }); 