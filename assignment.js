//let customerName = "James John";
//let customerAge = 40;
//let bookTitle = "Life in a Mirror";
//const pricePerBook = 10_000;
//const bookQuantity = 3;

//console.log(customerName);
//console.log(customerAge);
//console.log(bookTitle);
//console.log(`The price is #${pricePerBook.toLocaleString()}`);
//console.log(bookQuantity);

//const totalPrice = pricePerBook * bookQuantity;
//console.log(`The total cost of the books is #${totalPrice.toLocaleString()}`);

//let isAdult = customerAge >= 18;
//let isBulkOrder = bookQuantity > 3;
//let isStandardPrice = pricePerBook === 5000;

//console.log(isAdult);
//console.log(isBulkOrder);
//console.log(isStandardPrice);

//const customerOrder = {
    //customerName: "James John",
   // bookTitle: "Life in a Mirror",
   // bookQuantity: 3,
   // totalPrice: pricePerBook * bookQuantity
//};
//console.log(customerOrder);



//ASSIGNMENT 2!
              // Question 1
const numbers = [2, 4, 6, 8, 10];
numbers.forEach((number) => {
    const result = number * 2;
    console.log(result);
});

               // Question 2
const names = ["Esther", "John", "Ada", "Mike"];
names.forEach(function(name){
    console.log("Hello " + name + "!");
});

               // Question 3
const digits = [1, 2, 3, 4, 5];
const squaredDigits = digits.map(function(digit){
    return digit * digit
});
console.log(squaredDigits);

               // Question 4
const prices = [100, 200, 300];
const discountedPrices = prices.map((price) => {
    return price - 10 / 100 * price
});
console.log(discountedPrices);

                // Question 5
const figures = [5, 12, 8, 20, 3];
const newFigures = figures.filter((figure) => {
    return figure > 10
});
console.log(newFigures);

              // Question 6
const ages = [15, 22, 17, 30, 18];
const adultAges = ages.filter((age) => {
    return age >= 18
});
console.log(adultAges);

              // Question 7
const integers = [10, 15, 20, 25, 30];
const newIntegers = integers.filter((integer) => {
    return integer > 20
});
console.log(newIntegers);
const doubleIntegers = newIntegers.map((value) => {
    return value * 2
});
console.log(doubleIntegers);




