// 내장 모듈 os를 불러옵니다.
const os =  require('os');

// 운영체제 정보
console.log("운영체제 정보: " + os.type());
// 운영체제 버전
console.log("운영체제 버전: " + os.release());
// 컴퓨터 이름
console.log("컴퓨터 이름: " + os.hostname());
// 전체 메모리
console.log("전체 메모리: " + os.totalmem());