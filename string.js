// STRING METHODS
// Length of a String: Note .Length is a property not a method!
// Because Length is a property, not a method, that is why it does not have parentheses in front
let stringText = "This is a class on String Methods";
let stringLength = stringText.length;
console.log(stringLength);

// .toUpperCase() and .toLowerCase() Now, this is a Method (Notice it has Parentheses ()
let capitalLetter = stringText.toUpperCase();
let smallLetter = stringText.toLowerCase();
console.log(capitalLetter);
console.log(smallLetter);

// .trim() .trimStart() .trimEnd() Generally, it is used for removing Whitespaces.
let string = " Hello World!";
let trimmedString = string.trim();
let frontTrimmedString = string.trimStart();
let endTrimmedString = string.trimEnd();

console.log(trimmedString);
console.log(frontTrimmedString);
console.log(endTrimmedString);

let signupName = " Esther";
let sign_in_name = "Esther";
if(signupName === sign_in_name){
    console.log("Welcome back, Esther");
}else{
    console.log("Invalid login information!");
}
if(signupName.trim() === sign_in_name){
    console.log("Hurray!!! Esther!");
}

// .indexOf() and .includes()
// .indexOf() This is used to search for a particular character in a string
// The Return Datatype is Number (For .indexOf())
// Note: the parentheses must have a character in it that it must search for.
// The counting for .indexOf() starts from 0 while for .length which is a property starts from 1.
let user_email = "Ogbuuzoma413@techcrush@gmail.com";
let user_index = user_email.indexOf("@");
console.log(user_index);

// .includes() the Return Datatype is a Boolean
let email_contains_at = user_email.includes("@");
console.log(email_contains_at);

// .startsWith() and .endsWith() The return Datatype for Both is Boolean
// And the parentheses must contain a character!
let userName = "Tech-crush Esher 6";
let starts = userName.startsWith("Tech-crush");
console.log(starts);

let ends = userName.endsWith("6");
console.log(ends);

// .slice() and .substring()
let testString = "My name is Faustina";
let slicedString = testString.slice(0, 10);
let substringString = testString.substring(0,10);
console.log(slicedString);
console.log(substringString);

let trialString = "Give me the book!"
let sliString = trialString.slice(-7, -4);
console.log(sliString);