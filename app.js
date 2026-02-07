const name = "Jeremy" ;
const anything = 'Markiplier';

function logger() {
 console.log(name) ;
 console.log('Work');
 console.log('eat');
 console.log('sleep');
 console.log('eat');
 console.log('Work');

}

logger();

function adder (num1, num2) {
    console.log(num1 + num2);
}

adder(5,10);

function toUpper(text) {
    const upperCased = text.toUpperCase();
    console.log(upperCased);
}

toUpper(name);
toUpper(anything)   
// everything above is from the video lesson, might also require required features in this assignment 

//Below is my own practice using the video, the reading and some things I looked up to try myself 

function addNumbers(num1, num2) { // Function
    return num1 + num2;
}

let result = addNumbers(5, 7);
console.log("total of addNumbers:", result); //function being invoked


let person = {
    name: "Jerm",
    age: 20,
    job: "Student",    // object with multiple properties and a method
    
    
    greet: function () {
        return `Hello, my name is ${this.name} and I am ${this.age}.`;  // The following method
    }
};


console.log(person.greet());  // object method , idk if this works but its an attempt; at least its practice. UPDATE it does work :) 
// Idk how to move the button though atm I just gotta turn this in
let button = document.createElement("button"); //Interactive event
button.textContent = "Click Me";
document.body.appendChild(button);

button.addEventListener("click", function () {   // Event with invoking function again
    let sum = addNumbers(10, 20); 
    console.log("Button clicked!");
    console.log("Sum from event:", sum);
    console.log(person.greet());
});
