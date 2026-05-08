// Task1
console.log("Variables & Data Types:");
const name = "UMUBYEYI";
const age = 25;
const isStudent = true;
const hobbies = ["coding", "traveling", "cooking"];

console.log(name);
console.log(age);
console.log(isStudent);
console.log(hobbies);

// Task2
console.log("Check Data Types:");
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof hobbies);

// Task3
console.log("Operators & Math:");
const num1 = 10;
const num2 = 5;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Modulus:", num1 % num2);

// Task4
console.log("Age Checker");

const ages = 20;

if (ages >= 20) {
    console.log("Adult");
} else {
    console.log("Young");
}

// Task5
console.log("Conditionals");

const score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}

// Task6
console.log("Day of the Week");

const day = 1;

switch (day) {
    case 1:
        console.log("It's Monday!");
        break;

    case 2:
        console.log("It's Tuesday!");
        break;

    case 3:
        console.log("It's Wednesday!");
        break;

    case 4:
        console.log("It's Thursday!");
        break;

    case 5:
        console.log("It's Friday!");
        break;

    default:
        console.log("It's not a weekday!");
}

// Task7
console.log("Loops");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Task8
console.log("Even Numbers Only");

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Task9
console.log("Sum of numbers");

let totalSum = 0;

for (let i = 1; i <= 100; i++) {
    totalSum += i;
}

console.log("Sum:", totalSum);

// Task10
console.log("Greeting Function");

function greet(name) {
    console.log("Hello, " + name + "!");
}

greet("Alice");

// Task11
console.log("Is Even Function");

function isEven(num) {
    return num % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(5));

// Task12
console.log("Maximum of Two Numbers");

function findMax(a, b) {
    return a > b ? a : b;
}

console.log(findMax(10, 20));
console.log(findMax(30, 15));

// Task13
console.log("Celsius to Fahrenheit");

function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

console.log(celsiusToFahrenheit(0));
console.log(celsiusToFahrenheit(100));

// Task14
console.log("Create an Array and access array");

const fruits = ["apple", "banana", "orange"];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

// Task15
console.log("Add and Remove Elements from an Array");

const numberss = [1, 2, 3];

numberss.push(4);
console.log(numberss);

numberss.pop();
console.log(numberss);

// Task16
console.log("Loop through an Array");

const colors = ["red", "green", "blue"];

for (let i = 0; i < colors.length; i++) {
    console.log(colors[i]);
}

// Task17
console.log("Filter an Array");

const ages2 = [15, 22, 30, 18, 25];

const adults = ages2.filter(age => age >= 18);

console.log(adults);

// Task18
console.log("Map an Array");

const numbersi = [1, 2, 3, 4, 5];

// FIXED: numberi -> numbersi
const doubled = numbersi.map(n => n * 2);

console.log(doubled);

// Task19
console.log("Sum array elements");

const numbersa = [1, 2, 3, 4, 5];

// FIXED: sum variable renamed
const arraySum = numbersa.reduce((acc, n) => acc + n, 0);

console.log(arraySum);

// Task20
console.log("Create a person Object");

const person1 = {
    name: "Alice",
    age: 25,
    isStudent: true
};

console.log(person1);

// Task21
console.log("Object with Methods");


const person2 = {
    name: "Alice",
    age: 25,
    isStudent: true,

    greet: function () {
        console.log("Hello, my name is " + this.name);
    }
};

person2.greet();

// Task22
console.log("Array of Objects");

const people = [
    { name: "Alice", age: 25, isStudent: true },
    { name: "Bob", age: 30, isStudent: false },
    { name: "Charlie", age: 35, isStudent: true }
];

console.log(people);

// Task23
console.log("Change text content");

const element1 = document.getElementById("myElement");

if (element1) {
    element1.textContent = "Hello, World!";
}

// Task24
console.log("Change style");
const element2 = document.getElementById("myElement");

if (element2) {
    element2.style.color = "red";
    element2.style.fontSize = "20px";
}

// Task25
console.log("Add element to the DOM");

const newElement = document.createElement("p");

newElement.textContent = "This is a new paragraph.";

document.body.appendChild(newElement);

// Task26
console.log("Button click");

const button = document.getElementById("myButton");

if (button) {
    button.addEventListener("click", function () {
        console.log("Button clicked!");
    });
}

// Task27
console.log("Input value");

const input = document.getElementById("myInput");

if (input) {
    input.addEventListener("input", function () {
        console.log("Input value:", this.value);
    });
}

// Task28
console.log("Counter");

let count = 0;

const counterElement = document.getElementById("counter");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");

if (incrementButton && decrementButton && counterElement) {

    incrementButton.addEventListener("click", function () {
        count++;
        counterElement.textContent = count;
    });

    decrementButton.addEventListener("click", function () {
        count--;
        counterElement.textContent = count;
    });
}

// Task29
console.log("Keyboard event");

document.addEventListener("keydown", function (event) {
    console.log("Key pressed:", event.key);
});

// Task30
console.log("Save and load name");

const nameInput = document.getElementById("nameInput");
const saveButton = document.getElementById("saveButton");
const loadButton = document.getElementById("loadButton");

if (saveButton && loadButton && nameInput) {

    saveButton.addEventListener("click", function () {
        localStorage.setItem("savedName", nameInput.value);
    });

    loadButton.addEventListener("click", function () {
        nameInput.value = localStorage.getItem("savedName");
    });
}

// Task31
console.log("Save array to localStorage");

const myArray = [1, 2, 3, 4, 5];

localStorage.setItem("myArray", JSON.stringify(myArray));

const storedArray = JSON.parse(localStorage.getItem("myArray"));

console.log(storedArray);