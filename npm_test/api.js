const express = require('express');
const app = express();

const posts = [
    {id: 1, title: 'First Post', content: 'This is the first post.'},
    {id: 2, title: 'Second Post', content: 'This is the second post.'}
];

app.get('/api/posts', (req,res) => {
    res.json(posts);
});

app.get('/api/posts/:id', (req,res) => {
    const id = req.params.id;
    const post = posts.find(p => p.id == parseInt(id));
    if(post){
        res.json(post);
    } else {
        res.status(404).json({ message: '글을 찾을 수 없습니다.' });
    }
});

app.listen(3000, () => console.log(`API서버를 3000포트 http://localhost:3000 로 오픈`));