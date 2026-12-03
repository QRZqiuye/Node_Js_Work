const express = require('express');// Express 모듈을 불러옵니다.
const app = express(); // 서버 객체를 생성합니다.
const port = 3000; // 서버가 실행될 포트 번호를 지정합니다.

app.get('/', (req, res) => {
    res.send('나의 첫 번째 서버입니다.'); // 루트 경로에 대한 GET 요청에 응답합니다.
});

app.listen(port, () => {
    // 서버가 지정된 포트에서 실행되면 콘솔에 메시지를 출력합니다.
    console.log(`서버가 http://localhost:${port} 에서 실행되고 있습니다.`);
});