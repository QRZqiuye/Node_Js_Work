const express = require('express');
const app = express();
const port = 3000;

const userRouter = require('./routes/user');
const productRouter = require('./routes/product');

app.use('/user', userRouter);
app.use('/product', productRouter);

app.get('/', (req, res) => {
    res.send('<h1>메인 페이지 입니다.</h1><p>/user 또는 /product 경로로 접속해 보세요.</p>');
});

app.listen(port, () => {
    console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});