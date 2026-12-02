function calculate(operation, num1, num2) {
    let result = 0;

    switch (operation) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            result = num1 / num2;
            break;
        default:
            console.log("계산할수 없습니다.");
            break;
    }
    return result;
};

console.log("10 + 5 = " + calculate('+', 10, 5)); // 10 + 5 = 15
console.log("10 - 5 = " + calculate('-', 10, 5)); // 10 - 5 = 5
console.log("10 * 5 = " + calculate('*', 10, 5)); // 10 * 5 = 50
console.log("10 / 5 = " + calculate('/', 10, 5)); // 10 / 5 = 2
console.log("10 % 5 = " + calculate('%', 10, 5)); // 계산할수 없습니다.