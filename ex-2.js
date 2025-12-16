//Exercise #2: At Least Five Function
const studentScoresRoom1 = [12, 40, 67, 80, 100, 15, 40, 78, 75, 80];
const studentScoresRoom2 = [78, 98, 23, 15, 40, 12, 40, 67, 80, 100];
const studentScoresRoom3 = [67, 80, 100, 15, 12, 40, 67, 80, 100, 67];

function checkGradeOver70(score) {
    if (score > 70) {
      return true;
    } else {
      return false;
    }
  }


function atLeastFive(array, operation) {
  let countPassedStudent = 0;

  for (let i = 0; i < array.length; i++) {
    if (operation(array[i])) {
      countPassedStudent++;
    }
  }

  return countPassedStudent >= 5;
}


// Using `atLeastFive` function here
let scoreRoom1Result = atLeastFive(studentScoresRoom1, checkGradeOver70);
let scoreRoom2Result = atLeastFive(studentScoresRoom2, checkGradeOver70);
let scoreRoom3Result = atLeastFive(studentScoresRoom3, checkGradeOver70);

console.log(scoreRoom1Result); //true
console.log(scoreRoom2Result); //false
console.log(scoreRoom3Result); //false

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
    checkGradeOver70 เป็น Callback Function  ฟังก์ชันนี้ถูกส่งเข้าไปเป็น operation ในฟังก์ชัน atLeastFive ฟังก์ชันนี้ไม่ถูกเรียกใช้เองโดยตรง แต่ถูกเรียกใช้จาก atLeastFive
2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
    atLeastFive เป็น Higher Order Function  รับฟังก์ชัน operation และเรียกใช้งานฟังก์ชันนั้นภายในฟังก์ชันของตัวเอง
====================================
*/
