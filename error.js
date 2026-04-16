// Syntax error
//let add = (5 + 3
//console.log(add);

//Type error
//let age = 25;
//console.log(age.length());

try {
    // Code that might fail goes here
    let result = 10/0
    console.log(result);
    undefinedFunction(); //This will definitely cause an error

}catch(error){
    // This only runs if something goes wrong
    console.log("An error occurred: " + error.name, error.message);
}
console.log("The program continues here.");

loadUserData("BAD-1234");
//loadUserData(-1);
function loadUserData(userId){
    console.log("Starting to load data..");
    try{
        if(!userId.startsWith("BAD")) {
            throw new Error("User Id must start with BAD");
        }
        console.log("Data loaded for use: " + userId);
    }catch(error){
        console.log("Failed: " + error.message);
    }finally{
        console.log("Loading complete. Closing connection"); // Always runs
    }
}
