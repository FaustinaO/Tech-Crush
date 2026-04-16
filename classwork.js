const msg = " Hello WORLD!  ";
const trimmedMsg = msg.trim();
console.log(trimmedMsg);

const startWith = trimmedMsg.startsWith("Hello");
console.log(startWith);

const endWith = trimmedMsg.endsWith("WORLD!");
console.log(endWith);

const lowerCase = trimmedMsg.toLowerCase();
console.log(lowerCase);

const worldPosition = trimmedMsg.indexOf("WORLD");
console.log(worldPosition);

const worldReplaced = trimmedMsg.replace("WORLD", "Nigeria");
console.log(worldReplaced);

const lReplaced = trimmedMsg.replaceAll("L", "1",);
console.log(lReplaced);

const getCharacters = trimmedMsg.slice(3, 8);
console.log(getCharacters);