const express = require('express');
const app = express();

const logger = (req, res, next) => {
    if (req.url == '/history') {
        return next();
    };
    console.log(`[${new Date().toISOString()}] 누군가 ${req.url} 페이지에 접속함!`);
    next();
};

app.use(logger);

app.get('/',(req,res) => {
    res.send('홈 페이지 입니다.');
});

app.get('/about',(req,res) => {
    res.send('about 홈 페이지 입니다.');
});

app.get('/history',(req,res) => {
    res.send('history 홈 페이지 입니다.');
});

app.listen(3000, () => {
    console.log('서버 실행중: http://localhost:3000');
});