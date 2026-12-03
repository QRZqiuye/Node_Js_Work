const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/profile',(req,res) => {
    const user = {
        name: "철수",
        level: 10,
        message: "Node.js 정복 중!"
    };
    res.render('profile', {data: user});
});

app.listen(3000, () => console.log(`3000포트 http://localhost:3000 로 오픈`));