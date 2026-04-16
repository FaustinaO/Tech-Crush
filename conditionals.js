// If-Else Statements
let userAge = 16;
if(userAge>=18){
    console.log("Welcome to club 9ja");
}else{
    console.log("Sorry, you are not allowed to enter");
}

let gender = "non-binary";
if (gender === "female"){
    console.log("Welcome to the Ladies Section");
}else if (gender === "male"){
    console.log("Welcome to the Male Section");
}else if (gender === "other"){
    console.log("Welcome to the Other Section");
}else{
    console.log("We don't know where you belong");
}

let username = "faustina";
let password = "password123";

if (username === "faustina" && password === "password123" ){
    console.log("Login Successful");
}else if (username === "esther" || password === "password123"){
    console.log("Username or Password is incorrect");
}else{
    console.log("Login Failed");
}

let electionAge = 18;
if (electionAge >= 18){
    console.log("You are eligible to vote!");
}else{
    console.log("You are ineligible to vote!");
}