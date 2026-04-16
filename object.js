let object = {
    name : "Faustina",
    age : 25,
    profession : "Developer",
};

let student = {
    name: "Faustina Johnson",
    age: 25,
    department: "Computer Science",
    isEnrolled: true,
};
console.log(student.name);
console.log(student["age"]);
console.log(object.profession);

let employee = {
    name: "Tunde Balogun",
    role: "Frontend Developer",
    salary: 450000,
    city: "Lagos"
};
// This is a long way of Destructuring
let newName = employee.name;
let newRole = employee.role;
console.log(newName);
console.log(newRole);

// Preferable or Efficient way to Destructure
let {name, role} = employee;
console.log(name);
console.log(role);

// Renaming
let courses = {
    CSC401: "Data Structures",
    CSC402: "Algorithms",
    CSC403: "Operating Systems",
    CSC404: "Database Systems"
};
let {CSC401: CSC400} = courses;
console.log(CSC400);

let person = {
    name: "Amina",
    opay: true,
};
console.log(person);
let {opay: palmpay , name: myName} = person;
console.log(palmpay);
console.log(myName);

// Spread Operator ... which is used to copy and add new properties
let profile = { name : "Ada", age : 22};
let updatedProfile = {
    ...profile,
    city : "Abuja"
};
console.log(updatedProfile);

// Rest Operator
//const { nombre, ...rest } = {
    //nombre: "Emeka",
    //age: 25,
    //city: "Lagos"
//};
//console.log(nombre); // "Emeka"
//console.log(rest); // { age: 25, city: "Lagos" }

const user = {
    name: "Esther",
    password: "12345",
    isFemale: true,
    city: "Lagos",
    age: 25
};
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));

// for in
for (let key in user){
    console.log("these are the keys : " + key);
    console.log("these are the values : " + user[key]);
}