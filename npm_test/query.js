// localhost:3000/search?name=철수&age=20
const express = require('express');
const app = express();

app.get('/search',(req,res) => {
    const name = req.query.name;
    const age = req.query.age;

    if (name && age) {
        res.send(`<h1>${name}님의 나이는 ${age}살 입니다.</h1>`);
    }else{
        res.send(`<h1>이름과 나이를 주소창에 입력해 주세요.</h1>`);
    }
});

app.get('/products',(req,res) => {
    const category = req.query.category || '전체';
    res.send(`<h1>현재 선택된 카테고리: ${category}</h1>`);
});

app.listen(3000, () => {
    console.log(`서버 실행중: http://localhost:3000/`);
}); 