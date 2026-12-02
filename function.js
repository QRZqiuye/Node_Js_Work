// 함수 function

function sayHello() {
    console.log("안녕하세요!");
}

sayHello();

function sum(a, b) {
    console.log("두 수의 합은 " + (a + b) + "입니다.(sum 사용)");
};

sum(3, 5);

function sum2(a, b) {
    return a + b;
};

let result = sum2(4, 5);
console.log("두 수의 합은 " + result + "입니다.(sum2 사용)");