// For Loops
// The basic structure of the For Loops is for(start; update; condition){code to repeat}
for(let i=0; i<=5; i++){
    console.log(i);
}

let arrayOfNames = ["Esther", "Adina", "John", "Jane", "Doe"];
// The .length is to tell you the number of items or characters I have
console.log(arrayOfNames.length);

for(let i = 0; i < arrayOfNames.length; i++){
    console.log(arrayOfNames[i]);
}
//OR
for(let names=0; names < arrayOfNames.length; names++){
    console.log(arrayOfNames[names]);
}

for(let greetings = 0; greetings < 3; greetings++){
    console.log("Hello World!");
}

for(let x = 2; x <=26; x *= 2){
    console.log(x)
}

