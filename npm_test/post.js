const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.get('/',(req,res) => {
    res.send(`<form method="POST" action="/login">
        <input type="text" name="userId" placeholder="id">
        <input type="password" name="userPw" placeholder="pw">
        <button>로그인</button>
        </form>`);
});

app.post('/login',(req,res) => {
    const userId = req.body.userId;
    const userPw = req.body.userPw;
    console.log(`로그인 시도 - 아이디: ${userId}, 비밀번호: ${userPw}`);

    if( userId === 'admin' && userPw === '1234'){
        res.send(`<h1>관리자님 환영 합니다.</h1>`);
    }else{
        res.send(`<h1>아이디 또는 비밀번호가 틀렸습니다.</h1>`);
    }
});

app.listen(3000, () => {
    console.log(`서버 실행중: http://localhost:3000`);
});