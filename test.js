let string = "Coding is fun";
//Extract the word " 'coding', 'fun', 'is' "
let slicedString = string.slice(0, 6);
console.log(slicedString);
console.log(string.slice(7,9));
console.log(string.substring(10));
console.log(string.slice(-3));

const colors = "red, green, blue, yellow";
const comma = colors.split(",");
console.log(comma);
const joined = comma.join(" - ");
console.log(joined);

const url = "/api/v1/users";
const splitURL = url.split("/");
console.log(splitURL);
const v1Index = splitURL[2];
console.log(v1Index);

// Extract only ESTHER
const matricNumber = "TECH-CRUSH-ESTHER-2026";
const splitMatric = matricNumber.split("-");
console.log(splitMatric);
const word = splitMatric[2];
console.log(word);
