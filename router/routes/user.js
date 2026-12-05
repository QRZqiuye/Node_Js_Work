const express = require('express');
const router = express.Router();

router.get('/', (req,res) => {
    res.send('사용자 목록을 불러 옵니다. ');
});

router.get('/profile', (req,res) => {
    res.send('사용자 프로필 목록을 불러 옵니다. ');
});

module.exports = router;