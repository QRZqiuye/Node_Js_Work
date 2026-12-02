// 내장 모듈 path를 불러옵니다.
const path = require('path');
// 현재 파일의 경로를 가져옵니다.
console.log("현재 파일의 경로: " + __filename);
// 여러 단어를 합쳐서 경로를 생성합니다.
const fullPath = path.join(__dirname, 'myModule.js');
console.log("생성된 경로: " + fullPath);
// 파일 이름만 추출합니다.
const fileName = path.basename(__filename);
console.log("파일 이름: " + fileName);