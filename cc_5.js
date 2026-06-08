// Coding Challenge 05

var STANDARD_HOURS = 40;
var OVERTIME_MULTIPLIER = 1.5;
var TAX_RATE = 0.15;

// Step 2: 
var employees = [
  { name: "Ava Thompson",   hourlyRate: 25, hoursWorked: 38 },
  { name: "Marcus Lee",     hourlyRate: 30, hoursWorked: 45 },
  { name: "Priya Patel",    hourlyRate: 22, hoursWorked: 40 },
  { name: "Diego Ramirez",  hourlyRate: 40, hoursWorked: 52 },
];

// Step 3:
function calculateBasePay(rate, hours) {
  var paidHours = Math.min(hours, STANDARD_HOURS);
  return rate * paidHours;
}

// Step 4:
function calculateOvertimePay(rate, hours) {
  var overtimeHours = Math.max(hours - STANDARD_HOURS, 0);
  return overtimeHours * rate * OVERTIME_MULTIPLIER;
}

// Step 5:
function calculateTaxes(grossPay) {
  return grossPay * TAX_RATE;
}

// Step 6:
function processPayroll(employee) {
  var basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
  var overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
  var grossPay = basePay + overtimePay;
  var netPay = grossPay - calculateTaxes(grossPay);

  return {
    name: employee.name,
    basePay: basePay,
    overtimePay: overtimePay,
    grossPay: grossPay,
    netPay: netPay,
  };
}
console.log(calculateBasePay(30, 45));
console.log(calculateOvertimePay(30, 45));
console.log(calculateTaxes(1425));

// Step 7:
employees.forEach(function (employee) {
  console.log(processPayroll(employee));
});
