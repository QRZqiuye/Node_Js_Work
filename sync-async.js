// sync-async.js
// 내장 모듈 fs를 불러옵니다.
const fs = require('fs');
// 동기식 파일 읽기
console.log("1. 작업 시작");
const data = fs.readFileSync('./output.txt', 'utf8');
console.log("2. 파일 읽기 완료");
console.log("파일 내용: " + data);
console.log("3. 작업 종료");

// 비동기식 파일 읽기
console.log("1. 작업 시작");
fs.readFile('./output.txt', 'utf8', (err, data) => {
    if (err) {
        console.log("파일 읽기 중 오류 발생: " + err);
    } else {
        console.log("비동기 파일 내용: " + data);
    }
});
console.log("2. 파일 읽기 요청 완료");
console.log("3. 작업 종료");