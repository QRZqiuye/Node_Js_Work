const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    // 루트 경로에 대한 GET 요청에 응답합니다.
    res.send('<홈 페이지에 오신 것을 환영합니다!>');
});

app.get('/about', (req, res) => {
    // /about 경로에 대한 GET 요청에 응답합니다.
    res.send('<h2>저는 Node.js 개발자입니다.</h2>');
});

app.get('/contact', (req, res) => {
    // /contact 경로에 대한 GET 요청에 응답합니다.
    res.send('<h3>이메일:kk@hotmail.com</h3>');
});

app.use((req, res) => {
    // 정의되지 않은 경로에 대한 요청에 응답합니다.
    res.status(404).send('<h1>404 페이지를 찾을 수 없습니다.</h1>');
});

app.listen(port, () => {
    // 서버가 지정된 포트에서 실행 중임을 콘솔에 출력합니다.
    console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});