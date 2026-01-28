const fs = require("fs");
const path = require("path");
const Employee = require("./employee");

//סעיף 2
const employees = [
  new Employee(1, "Dana", 12000),
  new Employee(2, "Avi", 9500),
  new Employee(3, "Noa", 11000),
];
//סעיף 3
const filePath = path.join(__dirname, "employees-data.txt");

fs.writeFileSync(filePath, JSON.stringify(employees, null, 2), "utf-8");
console.log("קובץ employees-data.json נוצר בהצלחה!");

//סעיף 4.1
function readEmployeesSync() {
  const data = fs.readFileSync("./employees-data.txt", "utf8");
  return JSON.parse(data);
}
console.log("\n--- קריאה סינכרונית ---");
console.log(readEmployeesSync());
//סעיף 4.2
function readEmployeesCallback(cb) {
  fs.readFile("./employees-data.txt", "utf-8", (err, data) => {
    if (err) return cb(err);
    cb(null, JSON.parse(data));
  });
}

console.log("\n--- קריאה עם callback ---");
readEmployeesCallback((err, data) => {
  if (err) console.error(err);
  else console.log(data);
});

//סעיף 4.3

function readEmployeesPromise() {
  return new Promise((resolve, reject) => {
    fs.readFile("./employees-data.txt", "utf-8", (err, data) => {
      if (err) reject(err);
      else resolve(JSON.parse(data));
    });
  });
}

console.log("\n--- קריאה עם Promise ---");
readEmployeesPromise()
  .then((data) => console.log(data))
  .catch((err) => console.error(err));

//סעיף 5
/*function findEmployeeById(id) {
  const data = readEmployeesSync(); // אפשר גם לעשות עם async
  return data.find((emp) => emp.id === id);
}

console.log("\n--- חיפוש עובד עם ID=2 ---");
console.log(findEmployeeById(2));*/

//סעיף6
function groupEmployees(numGroups) {
  const data = readEmployeesSync();
  if (data.length < numGroups) {
    console.log("אין מספיק עובדים ליצירת קבוצות");
    return;
  }

  const groups = [];
  for (let i = 0; i < numGroups; i++) {
    groups.push([]);
  }

  data.forEach((emp, idx) => {
    groups[idx % numGroups].push(emp);
  });

  return groups;
}

console.log("\n--- חלוקה ל-3 קבוצות ---");
console.log(groupEmployees(3));
