const myPromise = new Promise((resolve, reject) => {
    const success = true; // Change this to false to test rejection

    setTimeout(() => {
        if (success) {
            resolve('작업성공!');
        } else {
            reject('작업실패!');
        }
    }, 2000);
});

myPromise
    .then((value) => console.log(value))
    .catch((error) => console.error(error))
    .finally(() => console.log('작업완료!'));