const fs = require("fs");

const data = fs.readFileSync("./employees.JSON", "utf-8");

const employee = JSON.parse(data);

const experiencedEmployees = employee.filter((emp) => {
  return emp.experience >= 3;
}); // this will filter the array based on experience.

const sortedEmployees = [...experiencedEmployees].sort((a, b) => {
  return b.salary - a.salary;
}); // this will sort the employee array.

const summaryList = sortedEmployees.map((emp) => {
  return {
    name: emp.name,
    department: emp.department,
    annual_performance_bonus: emp.salary * 0.1 * emp.experience,
  };
});

const totalSalaryExpenditure = experiencedEmployees.reduce((acc, curr) => {
  acc = acc + curr.salary;
  return acc;
}, 0);

console.log("the sorted list of all employees: ", sortedEmployees);
console.log("the summary list -> ", summaryList);
console.log("total salary expenditure", totalSalaryExpenditure);


