// 모듈
function myModule(a, b) {
    return a + b;
}

function myModule2(a, b) {
    return a - b;
}

module.exports = {
    myModule: myModule,
    myModule2: myModule2
}