// 배열 array
let fruits = ['사과', '바나나', '체리', '포도', '딸기'];

console.log("첫번째 과일:" + fruits[0]); // 사과
console.log("두번째 과일:" + fruits[1]); // 바나나
console.log("세번째 과일:" + fruits[2]); // 체리
console.log("네번째 과일:" + fruits[3]); // 포도
console.log("다섯번째 과일:" + fruits[4]); // 딸기

console.log("배열의 길이:" + fruits.length); // 5

fruits.push('오렌지'); // 배열 끝에 '오렌지' 추가
console.log("배열에 추가한 과일:" + fruits[5]); // 오렌지
console.log("전체 과일:" + fruits); // ['사과', '바나나', '체리', '포도', '딸기', '오렌지']

fruits[2] = '키위'; // 세번째 과일을 '키위'로 변경
console.log("변경된 세번째 과일:" + fruits[2]); // 키위