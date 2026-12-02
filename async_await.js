const myPromise = () => {
    return new Promise((resolve, reject) => {
        const success = true; // Change this to false to test rejection

        setTimeout(() => {
            if (success) {
                resolve('작업성공!');
            } else {
                reject('작업실패!');
            }
        }, 2000);
    });
}

async function runTask() {
    try {
        const result = await myPromise();
        console.log(result);
    } catch (error) {
        console.error(error);
    } finally {
        console.log('작업완료!');
    }
}

runTask();