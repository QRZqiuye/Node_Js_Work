const express = require('express');
const router = express.Router();

router.get('/', (req,res) => {
    res.send('전체 상품 리스트 입니다. ');
});

router.get('/detail', (req,res) => {
    res.send('상품 상세 정보 페이지 입니다.');
});

module.exports = router;