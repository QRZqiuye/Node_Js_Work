const fs = require('fs');

// 파일 쓰기
try {
    fs.writeFileSync('./output.txt', 'Hello, World!');
    console.log("파일이 성공적으로 작성되었습니다.");
} catch (err) {
    console.log("파일 쓰기 중 오류 발생: " + err);
};

// 파일 읽기
try {
    const data = fs.readFileSync('./output.txt', 'utf8');
    console.log("파일 내용: " + data);
}catch (err) {
    console.log("파일 읽기 중 오류 발생: " + err);
}