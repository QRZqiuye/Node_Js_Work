// 기존의 함수
function add(a, b) {
    return a + b;
}
// 화살표 함수로 변환
const addArrow = (a, b) => {
    return a + b;
};

// 더 간단하게 표현
const addArrowSimple = (a, b) => a + b;

console.log(add(2, 3)); // 5
console.log(addArrow(2, 3)); // 5
console.log(addArrowSimple(2, 3)); // 5

// 인수가 하나일 때
const square = x => x * x;
console.log(square(4)); // 16

const greet = name => `Hello, ${name}!`;
console.log(greet('Alice')); // Hello, Alice!