let user = {
    name: "홍길동",
    age: 30,
    email: "hong@example.com"
};
console.log("사용자 이름:" + user.name); // 홍길동
console.log("사용자 나이:" + user.age); // 30
console.log("사용자 이메일:" + user.email); // hong@example.com

user.age = 31; // 나이 변경
console.log("변경된 사용자 나이:" + user.age); // 31