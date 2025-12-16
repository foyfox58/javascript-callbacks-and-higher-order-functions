// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) {
  return previousSalary + 5000 ;
}

function forEach(array, operation) {
  let employeeSalaries = [];

  for (let i = 0; i < array.length; i++) {
    employeeSalaries.push(operation(array[i]));
  }

  return employeeSalaries;
}

let newEmployeeSalaries = forEach (employeeSalaries, addSalary5000);;

console.log(newEmployeeSalaries); // [25005, 45000, 37000, 19500, 349000]

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
  //addSalary5000 เป็น Callback ฟังก์ชันนี้ถูกส่งเข้าไปเป็นพารามิเตอร์ให้กับฟังก์ชัน forEach และถูกเรียกใช้งานภายในฟังก์ชันนั้น

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
  // forEach เป็น Higher Order Function ฟังก์ชันนี้รับฟังก์ชัน operation เป็นพารามิเตอร์และนำฟังก์ชันนั้นมาเรียกใช้กับข้อมูลใน Array
====================================
*/
